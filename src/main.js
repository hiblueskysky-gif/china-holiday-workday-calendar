import { readFile, writeFile } from 'node:fs/promises';
import { runMode } from './calendar.js';

// Runs on Apify (SDK present) or locally (node src/main.js examples/check-dates.json).
let Actor = null;
try {
    ({ Actor } = await import('apify'));
} catch {
    Actor = null;
}

if (Actor && process.env.APIFY_IS_AT_HOME) {
    await Actor.init();
    const input = (await Actor.getInput()) || {};
    const { rows, eventName } = runMode(input);
    for (const row of rows) {
        // Only charge for successful rows; errors are free.
        if (eventName && row.status === 'ok') {
            await Actor.pushData(row, eventName);
        } else {
            await Actor.pushData(row);
        }
    }
    await Actor.exit();
} else {
    const inputPath = process.argv[2] || 'examples/check-dates.json';
    const input = JSON.parse(await readFile(inputPath, 'utf8'));
    const { rows, eventName } = runMode(input);
    console.log(JSON.stringify({ eventName, rows }, null, 2));
    await writeFile('output.local.json', JSON.stringify(rows, null, 2));
}
