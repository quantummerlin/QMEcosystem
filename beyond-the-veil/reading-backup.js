/* Portable backups for the local Soul Blueprint reading library. */
(() => {
    'use strict';

    const format = 'quantum-merlin.soul-blueprint';
    const version = 1;
    const preferenceValues = {
        'beyond-the-veil-sb-display-mode': ['light', 'dark'],
        'beyond-the-veil-qm-today-focus': ['', 'work', 'money', 'relationships', 'family', 'creativity', 'wellbeing', 'growth']
    };
    const recordId = /^(?!constructor$|prototype$|__proto__$)[\w-]{1,100}$/;
    const isRecord = value => value && typeof value === 'object' && !Array.isArray(value);
    const isText = (value, max) => typeof value === 'string' && value.length <= max && !/[<>\u0000-\u001f]/.test(value);

    function readFlags(flags, keyPattern) {
        if (flags == null) return {};
        if (!isRecord(flags)) throw new Error('Invalid progress data.');
        return Object.fromEntries(Object.entries(flags).filter(([key, value]) =>
            keyPattern.test(key) && typeof value === 'boolean'));
    }

    function readReading(item) {
        if (!isRecord(item) || typeof item.id !== 'string' || !recordId.test(item.id) || !isRecord(item.userData)) {
            throw new Error('Invalid reading in the backup.');
        }
        const { name, birthDate, birthTime, birthPlace, birthZone } = item.userData;
        if (!isText(name, 250) || !name.trim() || typeof birthDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate) ||
            (birthTime && !/^([01]\d|2[0-3]):[0-5]\d$/.test(birthTime)) ||
            (birthPlace != null && !isText(birthPlace, 500)) ||
            (birthZone != null && !isText(birthZone, 100))) {
            throw new Error('Invalid birth details in the backup.');
        }
        parseBirthDate(birthDate);
        if (birthDate > readingCivilDate()) throw new Error('Birth date is in the future.');
        if (birthZone) new Intl.DateTimeFormat('en-AU', { timeZone: birthZone });
        const timestamp = value => Number.isFinite(value) && value > 0 && value <= 8.64e15 ? value : Date.now();
        return {
            id: item.id,
            userData: { name, birthDate, birthTime: birthTime || '', birthPlace: birthPlace || '', ...(birthZone ? { birthZone } : {}) },
            createdAt: timestamp(item.createdAt),
            updatedAt: timestamp(item.updatedAt),
            progress: readFlags(item.progress, /^(section-\d+|[a-z][a-z0-9-]{0,80})$/),
            sectionCollapseState: readFlags(item.sectionCollapseState, /^[a-z][a-z0-9-]{0,80}$/),
            scrollPosition: Number.isFinite(item.scrollPosition) ? Math.max(0, item.scrollPosition) : 0,
            totalSectionCount: Number.isSafeInteger(item.totalSectionCount) && item.totalSectionCount > 0 ? item.totalSectionCount : 0
        };
    }

    function getPreferences(storage) {
        return Object.fromEntries(Object.entries(preferenceValues)
            .map(([key]) => [key, storage.getItem(key)])
            .filter(([key, value]) => preferenceValues[key].includes(value)));
    }

    function makeBackup(readings, activeId, storage) {
        return JSON.stringify({ format, version, activeId, readings: Object.values(readings), preferences: getPreferences(storage) }, null, 2);
    }

    function parseBackup(text) {
        const data = JSON.parse(text);
        if (data?.format !== format || data.version !== version || !Array.isArray(data.readings) || !data.readings.length) {
            throw new Error('Choose a Soul Blueprint backup file.');
        }
        const readings = data.readings.map(readReading);
        if (new Set(readings.map(reading => reading.id)).size !== readings.length) {
            throw new Error('This backup contains duplicate reading IDs.');
        }
        const preferences = Object.fromEntries(Object.entries(preferenceValues)
            .filter(([key, values]) => values.includes(data.preferences?.[key]))
            .map(([key]) => [key, data.preferences[key]]));
        return { readings, activeId: data.activeId, preferences };
    }

    window.QMReadingBackup = { makeBackup, parseBackup };
})();
