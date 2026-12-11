import '../soulblueprint/connections/engine.js';
import '../soulblueprint/connections/codes.js';

const { kind, styles } = globalThis.QMConnections;
const { randomText, format } = globalThis.QMCodes;

function reply(data, status = 200) {
    return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}

function validSignals(values) {
    return Array.isArray(values) && values.length === 3 &&
        values.every((value, i) => (i === 0 && value === null) ||
            (typeof value === 'string' && Object.hasOwn(styles, value)));
}

// One object per invitation. Serialise redemption and revocation across regions.
export class Invite {
    constructor(state) {
        this.state = state;
    }

    async fetch(request) {
        const { action, signals, secret, hours } = await request.json();
        const storage = this.state.storage;
        return this.state.blockConcurrencyWhile(async () => {
            const entry = await storage.get('invite');
            if (action === 'create') {
                if (entry) return reply({}, 409);
                const expires = Date.now() + hours * 3600000;
                const revoke = randomText(32);
                await storage.setAlarm(expires);
                await storage.put('invite', { signals, revoke, expires });
                return reply({ revoke, expires });
            }
            if (!entry || Date.now() >= entry.expires) return reply({}, 410);
            if (action === 'revoke' && secret !== entry.revoke) return reply({}, 403);
            await storage.delete('invite');
            return reply(action === 'revoke' ? { revoked: true } : {
                results: signals.map((value, i) => kind(value, entry.signals[i]))
            });
        });
    }

    async alarm() {
        await this.state.storage.deleteAll();
    }
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        if (url.pathname === '/api/qm-connect/status' && request.method === 'GET') return reply({ version: 1 });
        if (request.method !== 'POST' || request.headers.get('origin') !== url.origin ||
            request.headers.get('content-type') !== 'application/json') return reply({}, 403);
        const limit = await env.LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
        if (!limit.success) return reply({}, 429);
        const action = url.pathname.split('/').pop();
        if (!['create', 'compare', 'revoke'].includes(action)) return reply({}, 404);
        const body = await request.json().catch(() => null);
        if (!body || (action !== 'revoke' && !validSignals(body.signals))) return reply({}, 400);
        if (action === 'create' && ![1, 24, 168].includes(body.hours)) return reply({}, 400);
        const code = action === 'create' ? 'QC' + randomText(16) : body.code;
        if (typeof code !== 'string' || !/^QC[2-9A-HJ-NP-Z]{16}$/.test(code)) return reply({}, 400);
        const invite = env.INVITES.get(env.INVITES.idFromName(code));
        const result = await invite.fetch('https://invite.local/', {
            method: 'POST',
            body: JSON.stringify({ action, signals: body.signals, hours: body.hours, secret: body.secret })
        });
        if (action !== 'create' || !result.ok) return result;
        return reply({ code: format('QC', code.slice(2)), ...await result.json() });
    }
};
