// Stable bit positions for the reusable, unordered set of themes.
(() => {
    const themes = ['start', 'ground', 'explore', 'connect', 'reflect', 'build'];
    const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

    function randomText(length) {
        return Array.from(crypto.getRandomValues(new Uint8Array(length)), byte => alphabet[byte & 31]).join('');
    }

    function format(prefix, text) {
        return prefix + '-' + text.match(/.{4}/g).join('-');
    }

    function normalise(input) {
        return input.toUpperCase().replace(/[\s-]/g, '');
    }

    // Detect transcription mistakes. This checksum does not authenticate the sender.
    function checksum(text) {
        let value = 0;
        for (const char of text) value = (value * 33 + alphabet.indexOf(char)) % 1024;
        return alphabet[value >> 5] + alphabet[value & 31];
    }

    function createBlend(signals) {
        const mask = themes.reduce((bits, theme, index) =>
            signals.includes(theme) ? bits | (1 << index) : bits, 0);
        const payload = randomText(4) + alphabet[mask >> 5] + alphabet[mask & 31];
        return format('QB', payload + checksum(payload));
    }

    function readBlend(input) {
        const code = normalise(input);
        const payload = code.slice(2, 8);
        if (!/^QB[2-9A-HJ-NP-Z]{8}$/.test(code) || code.slice(8) !== checksum(payload)) return null;
        const mask = alphabet.indexOf(payload[4]) * 32 + alphabet.indexOf(payload[5]);
        const selected = themes.filter((theme, index) => mask & (1 << index));
        return mask < 64 && selected.length && selected.length <= 3 ? selected : null;
    }

    globalThis.QMCodes = { createBlend, readBlend, format, normalise, randomText };
})();
