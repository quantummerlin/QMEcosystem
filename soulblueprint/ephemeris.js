/* Shared geocentric tropical ephemeris. Astronomy Engine v2.1.19 required. */
(function(root){
'use strict';
const bodies=['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
const signs=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
function instant(date,time,zone){
 const desired=date+'T'+time+':00'; const naive=Date.parse(desired+'Z');
 if(!Number.isFinite(naive))throw Error('Invalid civil date or time');
 const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
 const label=t=>{const p=Object.fromEntries(fmt.formatToParts(new Date(t)).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute+':'+p.second};
 const offsets=new Set();for(const delta of [-172800000,-86400000,0,86400000,172800000]){const t=naive+delta;offsets.add(Date.parse(label(t)+'Z')-t)}
 const matches=[...offsets].map(o=>naive-o).filter(t=>label(t)===desired);
 if(matches.length!==1)throw Error('Local time is ambiguous or nonexistent in this timezone. Choose a different time.');
 return new Date(matches[0]);
}
function chart(date){
 const A=root.Astronomy;if(!A)throw Error('Local ephemeris unavailable');
 return bodies.map(body=>{const longitude=((A.Ecliptic(A.GeoVector(body,date,true)).elon%360)+360)%360;return {body,longitude,sign:signs[Math.floor(longitude/30)],degree:longitude%30}});
}

const zoneGroups = {
    'Asia/Dubai': 'abu dhabi|dubai|sharjah',
    'Asia/Muscat': 'muscat',
    'Asia/Qatar': 'doha',
    'Asia/Riyadh': 'riyadh|jeddah',
    'Asia/Kuwait': 'kuwait city',
    'Asia/Bahrain': 'manama',
    'Asia/Tehran': 'tehran',
    'Asia/Beirut': 'beirut',
    'Asia/Amman': 'amman',
    'Asia/Jerusalem': 'jerusalem|tel aviv',
    'Africa/Cairo': 'cairo',
    'Europe/Istanbul': 'istanbul',
    'America/New_York': 'new york|new york city|nyc|brooklyn|manhattan|philadelphia|jacksonville|washington|washington dc|boston|atlanta|miami|orlando|detroit',
    'America/Los_Angeles': 'los angeles|la|san diego|san jose|san francisco|seattle|las vegas|portland',
    'America/Chicago': 'chicago|houston|san antonio|dallas|austin|minneapolis',
    'America/Phoenix': 'phoenix',
    'America/Denver': 'denver',
    'Europe/London': 'london|birmingham|manchester|glasgow|edinburgh|liverpool',
    'Europe/Dublin': 'dublin',
    'Europe/Paris': 'paris',
    'Europe/Berlin': 'berlin|munich|frankfurt',
    'Europe/Amsterdam': 'amsterdam',
    'Europe/Brussels': 'brussels',
    'Europe/Vienna': 'vienna',
    'Europe/Zurich': 'zurich|geneva',
    'Europe/Rome': 'rome|milan',
    'Europe/Madrid': 'madrid|barcelona',
    'Europe/Lisbon': 'lisbon',
    'Europe/Athens': 'athens',
    'Europe/Prague': 'prague',
    'Europe/Warsaw': 'warsaw',
    'Europe/Budapest': 'budapest',
    'Europe/Copenhagen': 'copenhagen',
    'Europe/Stockholm': 'stockholm',
    'Europe/Oslo': 'oslo',
    'Europe/Helsinki': 'helsinki',
    'Europe/Moscow': 'moscow',
    'Asia/Tokyo': 'tokyo|osaka',
    'Asia/Shanghai': 'beijing|shanghai',
    'Asia/Hong_Kong': 'hong kong',
    'Asia/Singapore': 'singapore',
    'Asia/Seoul': 'seoul',
    'Asia/Bangkok': 'bangkok',
    'Asia/Kuala_Lumpur': 'kuala lumpur',
    'Asia/Jakarta': 'jakarta',
    'Asia/Manila': 'manila',
    'Asia/Kolkata': 'mumbai|delhi|new delhi|bangalore|chennai|kolkata',
    'Asia/Karachi': 'karachi|lahore',
    'Asia/Dhaka': 'dhaka',
    'Australia/Sydney': 'sydney',
    'Australia/Melbourne': 'melbourne',
    'Australia/Brisbane': 'brisbane',
    'Australia/Perth': 'perth',
    'Pacific/Auckland': 'auckland|wellington',
    'America/Sao_Paulo': 'sao paulo|rio de janeiro',
    'America/Argentina/Buenos_Aires': 'buenos aires',
    'America/Santiago': 'santiago',
    'America/Lima': 'lima',
    'America/Bogota': 'bogota',
    'America/Mexico_City': 'mexico city',
    'America/Puerto_Rico': 'san juan',
    'Africa/Johannesburg': 'johannesburg|cape town',
    'Africa/Lagos': 'lagos',
    'Africa/Nairobi': 'nairobi',
    'Africa/Casablanca': 'casablanca',
    'America/Toronto': 'toronto|montreal|ottawa',
    'America/Vancouver': 'vancouver',
    'America/Edmonton': 'calgary',
};
const cityZones = Object.fromEntries(Object.entries(zoneGroups).flatMap(([zone, cities]) => cities.split('|').map(city => [city, zone])));
const normalizePlace = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

function birthLocation(place, locations = root.LOCATIONS || {}) {
    const value = normalizePlace(place || '');
    if (!value || value === 'default') return null;
    if (Object.prototype.hasOwnProperty.call(locations, value)) return locations[value];
    const [city, area] = value.split(',').map(part => part.trim());
    if (city === 'melbourne' && ['vic', 'victoria', 'vic, australia', 'victoria, australia'].includes(value.slice(city.length + 1).trim())) {
        return locations.melbourne || null;
    }
    if (city === 'san juan' && area === 'puerto rico') return { name: 'San Juan, Puerto Rico', lat: 18.4655, lon: -66.1057 };
    return Object.entries(locations).find(([key, entry]) => key !== 'default' && normalizePlace(entry.name) === value)?.[1] || null;
}

function birthZoneFor(profile) {
    const explicit = (profile.birthZone || profile.birthTimezone || '').trim();
    if (explicit) return explicit;
    const value = normalizePlace(profile.birthPlace || '');
    const location = birthLocation(value);
    const city = location || !value.includes(',') ? value.split(',')[0].trim() : '';
    return Object.prototype.hasOwnProperty.call(cityZones, city) ? cityZones[city] : null;
}

function lunarPhase(at) {
    const angle = root.Astronomy.MoonPhase(at);
    const names = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];
    return { phase: names[Math.round(angle / 45) % 8], phaseAngle: angle };
}

function natal(profile, { allowApproximate = false } = {}) {
    const zone = birthZoneFor(profile);
    const hasTime = Boolean(profile.birthTime && zone);
    if (!hasTime && !allowApproximate) return null;
    const exact = hasTime;
    const at = instant(profile.birthDate, exact ? profile.birthTime : '12:00', zone || 'UTC');
    return {
        timestamp: at.toISOString(),
        zone: zone || 'UTC',
        exact,
        offsetHours: exact ? (Date.parse(profile.birthDate + 'T' + profile.birthTime + ':00Z') - at.getTime()) / 3600000 : null,
        current: chart(at),
        ...lunarPhase(at)
    };
}


function birthInputIssue(profile) {
    const zone = birthZoneFor(profile);
    if (!zone) return null;
    try {
        new Intl.DateTimeFormat('en', { timeZone: zone });
    } catch {
        return { field: 'birthZoneInput', message: 'Enter a time zone such as Australia/Melbourne or America/New_York.' };
    }
    if (!profile.birthTime) return null;
    try {
        instant(profile.birthDate, profile.birthTime, zone);
    } catch (error) {
        return { field: 'birthTimeInput', message: error.message };
    }
    return null;
}

function readingNatal(profile, zodiac, moonPhases) {
    const issue = birthInputIssue(profile);
    const usable = issue ? {
        ...profile, birthTime: null, birthZone: issue.field === 'birthZoneInput' ? '' : profile.birthZone,
        birthTimezone: issue.field === 'birthZoneInput' ? '' : profile.birthTimezone
    } : profile;
    const data = natal(usable, { allowApproximate: true });
    const placements = Object.fromEntries(data.current.map(({ body, sign, longitude, degree }) => [
        body.toLowerCase(),
        { ...zodiac.find(entry => entry.name === sign), longitude, degree }
    ]));
    const moonPhase = {
        ...moonPhases.find(entry => entry.name === data.phase),
        name: data.phase,
        dayInCycle: (data.phaseAngle / 360 * 29.53058867).toFixed(1)
    };
    return { ...data, placements, moonPhase, location: birthLocation(profile.birthPlace) };
}

function transits(natal,current){
 const aspects=[['conjunction',0],['sextile',60],['square',90],['trine',120],['opposition',180]];
 return current.flatMap(t=>natal.flatMap(n=>{const distance=Math.abs(((t.longitude-n.longitude+540)%360)-180);return aspects.flatMap(([aspect,angle])=>{const orb=Math.abs(distance-angle);return orb<=2?[{transiting:t.body,natal:n.body,aspect,orb}]:[]})})).sort((a,b)=>a.orb-b.orb);
}
function sky(profile, date, zone) {
    const at = instant(date, '12:00', zone);
    const current = chart(at);
    const birth = natal(profile);
    return {
        timestamp: at.toISOString(), current, natal: birth?.current || null, ...lunarPhase(at),
        transits: birth ? transits(birth.current, current) : [],
        limitations: birth ? [] : ['Natal transits omitted: birth time and birth timezone required.']
    };
}
root.QMEphemeris = { instant, chart, transits, sky, natal, birthZoneFor, birthLocation, readingNatal, birthInputIssue };
})(globalThis);
