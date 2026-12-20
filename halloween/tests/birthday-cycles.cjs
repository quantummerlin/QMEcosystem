const assert = require('node:assert/strict');
const { calculateTemporalCycles } = require('../calculations.js');

const birthDate = '1981-05-03';
const options = { convention: 'birthday', timeZone: 'Australia/Melbourne' };
const cases = [
    ['2026-05-02', 8],
    ['2026-05-03', 9],
    ['2026-12-09', 9, 3, 3],
    ['2026-12-10', 9, 3, 4],
    ['2026-12-11', 9, 3, 5],
    ['2026-12-12', 9, 3, 6],
    ['2027-05-02', 9],
    ['2027-05-03', 1]
];

for (const [date, ...expected] of cases) {
    const { personalYear, personalMonth, personalDay } = calculateTemporalCycles(birthDate, date, options);
    const actual = [personalYear, personalMonth, personalDay];
    assert.deepEqual(actual.slice(0, expected.length), expected, date);
}

console.log('Birthday-based cycles passed for all ' + cases.length + ' regression dates.');
