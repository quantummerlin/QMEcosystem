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
    const city = location ? normalizePlace(location.name).split(',')[0].trim() : !value.includes(',') ? value : '';
    return Object.prototype.hasOwnProperty.call(cityZones, city) ? cityZones[city] : null;
}

function populateBirthplaces(list) {
    const locations = Object.entries(root.LOCATIONS || {}).filter(([key]) => key !== 'default');
    const options = new Set(locations.filter(([key, entry]) => birthZoneFor({ birthPlace: entry.name })).map(([, entry]) => entry.name));
    options.add('San Juan, Puerto Rico');
    list.replaceChildren(...[...options].sort((a, b) => a.localeCompare(b)).map(value => {
        const option = document.createElement('option');
        option.value = value;
        return option;
    }));
}

function phaseName(degrees) {
    const a=normalize(degrees),q=Math.round(a/90);
    return Math.abs(90*q-a)<=1 ? ['New Moon','First Quarter','Full Moon','Last Quarter'][q%4]
      : ['Waxing Crescent','Waxing Gibbous','Waning Gibbous','Waning Crescent'][Math.floor(a/90)];
}
function lunarPhase(at) {
    const A=root.Astronomy, phaseAngle=A.MoonPhase(at);
    return {phase:phaseName(phaseAngle),phaseAngle,lit:100*A.Illumination('Moon',at).phase_fraction};
}
// At local noon compare elongations. Search from before the start of the
// civil day so a morning return is still shown in the afternoon.
function resonance(profile,date,zone){
    const A=root.Astronomy, birth=natal(profile), noon=instant(date,'12:00',zone);
    const current=lunarPhase(noon);
    if(!birth)return {current};
    const gap=Math.abs(normalize(current.phaseAngle-birth.phaseAngle+180)-180);
    const match=current.phase===birth.phase?'same':phaseName(birth.phaseAngle+180)===current.phase?'opposite':'different';
    const fmt=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'});
    const civil=d=>{const p=Object.fromEntries(fmt.formatToParts(d).map(v=>[v.type,v.value]));return p.year+'-'+p.month+'-'+p.day};
    const result={birth,current,match,gap};
    try{
        let search=new Date(+noon-36*3600000);
        for(let i=0;i<2;i++){
            const hit=A.SearchMoonPhase(birth.phaseAngle,search,34)?.date;
            if(!hit)break;
            const day=civil(hit);
            if(day>=date){
                if(Math.abs(normalize(A.MoonPhase(hit)-birth.phaseAngle+180)-180)<0.001){
                    result.returnAt=hit.toISOString();
                    result.days=(Date.parse(day)-Date.parse(date))/86400000;
                }
                break;
            }
            search=new Date(+hit+86400000);
        }
    }catch{/* A comparison remains useful without a solved return. */}
    return result;
}
// Model-specific interpolation of geocentric apogee longitudes. Unwrap
// about the lower bracket before interpolating four events across Aries.
function interpolatedApogee(at){
    const A=root.Astronomy,points=[];
    let apsis=A.SearchLunarApsis(new Date(+at-68*86400000));
    for(let k=0;k<12;k++){
        if(apsis.kind===A.ApsisKind.Apocenter){
            const x=apsis.time.date;
            points.push({x:+x,y:A.Ecliptic(A.GeoMoon(apsis.time)).elon});
            if(points.length>=4&&points[points.length-2].x>+at)break;
        }
        apsis=A.NextLunarApsis(apsis);
    }
    const j=points.findIndex(p=>p.x>+at);
    if(j<2||j+1>=points.length)return null;
    const batch=points.slice(j-2,j+2),base=batch[1].y;
    return normalize(base+batch.reduce((sum,p)=>sum+(normalize(p.y-base+180)-180)*
        batch.reduce((w,q)=>p===q?w:w*(+at-q.x)/(p.x-q.x),1),0));
}
function blackMoon(at,positions,ascendant){
    const A=root.Astronomy;
    const rows=[];
    const add=(label,lon)=>{
        if(!Number.isFinite(lon))return;
        const index=Math.floor(lon/30),links=[];
        for(const b of positions){
            const sep=Math.abs(normalize(lon-b.longitude+180)-180);
            for(const [angle,name] of [[0,'conjunction'],[60,'sextile'],[90,'square'],[120,'trine'],[180,'opposition']]){
                const orb=Math.abs(sep-angle);
                if(orb<=2)links.push({body:b.body,orb,name});
            }
        }
        const house=Number.isFinite(ascendant)?1+(index-Math.floor(ascendant/30)+12)%12:null;
        rows.push({label,longitude:lon,sign:signs[index],degree:lon%30,house,links:links.sort((a,b)=>a.orb-b.orb)});
    };
    add('Mean',lunarPoints(at).meanApogee);
    try{
        // Eccentricity vector e = (v cross h)/mu - r/|r|. Apogee lies opposite e.
        const state=A.RotateState(A.Rotation_EQJ_ECT(at),A.GeoMoonState(at));
        const r=[state.x,state.y,state.z],v=[state.vx,state.vy,state.vz];
        const mu=A.MassProduct('Earth')+A.MassProduct('Moon');
        const e=cross(v,cross(r,v)).map((x,i)=>x/mu-r[i]/Math.hypot(...r));
        if(Math.hypot(...e)>1e-8)add('True (osculating)',degreesOf(-e[1],-e[0]));
    }catch{}
    try{add('Interpolated',interpolatedApogee(at))}catch{}
    return rows;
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
        name: data.phase, phaseAngle:data.phaseAngle, illumination:data.lit.toFixed(2)+"%",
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

const radians = Math.PI / 180;
const normalize = degrees => ((degrees % 360) + 360) % 360;
const degreesOf = (y, x) => normalize(Math.atan2(y, x) / radians);
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const dot = (a,b) => a.reduce((sum,value,index) => sum + value*b[index], 0);

function chartAngles(at, location, sun, moon) {
    const A = root.Astronomy;
    const rotation = A.Rotation_EQD_ECT(at);
    const reference = A.RotateVector(rotation, new A.Vector(0, 0, 1, A.MakeTime(at)));
    const sinObliquity = reference.y;
    const cosObliquity = reference.z;
    const meridian = (A.SiderealTime(at) * 15 + location.lon) * radians;
    const latitude = location.lat * radians;
    const east = [-Math.sin(meridian), Math.cos(meridian), 0];
    const up = [Math.cos(latitude)*Math.cos(meridian), Math.cos(latitude)*Math.sin(meridian), Math.sin(latitude)];
    const north = cross(up, east);
    const eclipticPole = [0, -sinObliquity, cosObliquity];
    function intersectionLongitude(planeNormal, direction) {
        const vector = cross(planeNormal, eclipticPole);
        const y = vector[1]*cosObliquity + vector[2]*sinObliquity;
        if (Math.hypot(vector[0], y) < 1e-10 || Math.abs(dot(vector, direction)) < 1e-10) return null;
        return dot(vector, direction) > 0 ? degreesOf(y, vector[0]) : degreesOf(-y, -vector[0]);
    }

    const ascendant = intersectionLongitude(up, east);
    const midheaven = degreesOf(Math.sin(meridian), Math.cos(meridian)*cosObliquity);
    const vertex = intersectionLongitude(north, east.map(value => -value));
    const solarLongitude = sun * radians;
    const sunVector = [Math.cos(solarLongitude), Math.sin(solarLongitude)*cosObliquity, Math.sin(solarLongitude)*sinObliquity];
    const sunAboveHorizon = dot(up, sunVector) >= 0;
    const partOfFortune = ascendant === null ? null : normalize(ascendant + (sunAboveHorizon ? moon - sun : sun - moon));
    return { ascendant, midheaven, vertex, partOfFortune, sunAboveHorizon };
}

function lunarPoints(at) {
    const A = root.Astronomy;
    const state = A.RotateState(A.Rotation_EQJ_ECT(at), A.GeoMoonState(at));
    const pole = cross([state.x,state.y,state.z], [state.vx,state.vy,state.vz]);
    const northNode = degreesOf(pole[0], -pole[1]);
    const t = A.MakeTime(at).tt / 36525;
    // Mean lunar perigee, Meeus Astronomical Algorithms ch. 47, plus 180°.
    const longitude = normalize(263.3532465 + t*(4069.0137287 + t*(-0.01032 + t*(-1/80053 + t/18999000))));
    // Project the mean lunar orbit to the ecliptic of date.
    const node=normalize(125.0445479+t*(-1934.1362891+t*(0.0020754+t*(1/467441-t/60616000))));
    const u=(longitude-node)*radians;
    const meanApogee=normalize(node+degreesOf(Math.sin(u)*Math.cos(5.145396*radians),Math.cos(u)));
    return { northNode, southNode: normalize(northNode + 180), meanApogee };
}

root.QMEphemeris = { resonance, phaseName, blackMoon, instant, chart, transits, sky, natal, birthZoneFor, birthLocation, populateBirthplaces, readingNatal, birthInputIssue, chartAngles, lunarPoints };
})(globalThis);

