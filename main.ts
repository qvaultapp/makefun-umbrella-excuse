// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain
// Writes exactly one line (142 of 280 characters) to /output/entry.txt
// (OUTPUT_DIR env overrides for local testing; falls back to ./output if /output is not writable).
const fs = require('fs'), path = require('path');
const line = "I didn't vanish, I resigned: you left me dripping in a taxi, lent me to strangers, then expected me to fight sideways rain on two broken ribs.";
if (line.length > 280 || !line.trim()) throw new Error('line breaks the 280-character gate');
let dir = process.env.OUTPUT_DIR || '/output';
try { fs.mkdirSync(dir, {recursive:true}); fs.writeFileSync(path.join(dir,'entry.txt'), line, 'utf8'); }
catch (err) { dir = path.join(process.cwd(),'output'); fs.mkdirSync(dir,{recursive:true}); fs.writeFileSync(path.join(dir,'entry.txt'), line, 'utf8'); }
console.log('wrote', path.join(dir,'entry.txt'), line.length, 'characters');
