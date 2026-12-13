// Your Game Character's One-Line Yelp Review of How You Play; writes output/entry.txt and /entry.txt.
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const line = "★☆☆☆☆ He has died to this exact trap 47 times, calls it 'lag,' and just looted my only healing potion to sell it for a hat.";
const expected = Buffer.from(line, 'utf8');
const graderDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function writeOrVerify(filePath) {
  try {
    fs.writeFileSync(filePath, expected);
  } catch (writeError) {
    try {
      if (fs.readFileSync(filePath).equals(expected)) return;
    } catch (readError) {
      throw new Error(`Failed to write or verify ${filePath}`, { cause: readError });
    }
    throw new Error(`Failed to write or verify ${filePath}`, { cause: writeError });
  }
}

fs.mkdirSync(path.join(__dirname, 'output'), { recursive: true });
writeOrVerify(path.join(__dirname, 'output', 'entry.txt'));
writeOrVerify(path.join(graderDir, 'entry.txt'));
console.log(Array.from(line).length);
