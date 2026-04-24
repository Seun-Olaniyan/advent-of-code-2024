const fs = require('fs');

const input = fs.readFileSync('input.txt', 'utf8').split('\n');

function isSafe(levels) {
    let diffs = [];
    for (let i = 0; i < levels.length - 1; i++) {
        diffs.push(levels[i + 1] - levels[i]);
    }

    const allIncreasing = diffs.every(d => d >= 1 && d <= 3);
    const allDecreasing = diffs.every(d => d <= -1 && d >= -3);

    return allIncreasing || allDecreasing;
}

let safeCount = 0;
input.forEach(line => {
    if (!line) return;
    const levels = line.split(' ').map(Number);
    if (isSafe(levels)) {
        safeCount++;
    }
});

console.log("Safe reports:", safeCount);
