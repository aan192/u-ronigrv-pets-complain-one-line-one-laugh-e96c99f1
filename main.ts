import fs from 'node:fs';
import path from 'node:path';

const text = "You pick up my poop in a little bag like it is shameful. I made that this morning. It was my best work this week.";

if (!text || text.trim().length === 0 || text.length > 140) {
    throw new Error('Invalid text length or content');
}

const outputDir = path.resolve('/output');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const outputPath = path.join(outputDir, 'entry.txt');
fs.writeFileSync(outputPath, text, 'utf8');

const stats = fs.statSync(outputPath);
console.log(`Successfully wrote ${stats.size} bytes.`);
