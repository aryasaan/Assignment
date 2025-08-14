function solution(D) {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    let result = {};
    days.forEach(day => result[day] = null);

    for (let dateStr in D) {
        let date = new Date(dateStr);
        let dayIndex = (date.getDay() + 6) % 7;
        let dayName = days[dayIndex];
        if (result[dayName] === null) result[dayName] = 0;
        result[dayName] += D[dateStr];
    }

    let i = 0;
    while (i < 7) {
        if (result[days[i]] !== null) {
            i++;
            continue;
        }
        let gapStart = i;

        while (i < 7 && result[days[i]] === null) i++;
        let gapEnd = i % 7;

        let prev = (gapStart + 6) % 7;
        while (result[days[prev]] === null) prev = (prev + 6) % 7;
        let next = gapEnd % 7;
        while (result[days[next]] === null) next = (next + 1) % 7;

        let prevVal = result[days[prev]];
        let nextVal = result[days[next]];


        let gapLen = (gapEnd - gapStart + 7) % 7;
        for (let j = 1; j <= gapLen; j++) {
            let idx = (gapStart + j - 1) % 7;
            let interpolated = prevVal + ((nextVal - prevVal) * j) / (gapLen + 1);
            result[days[idx]] = Math.floor(interpolated);
        }
    }

    return result;
}

module.exports = { solution };