import { writeFileSync, mkdirSync } from 'node:fs';

// One line in the printer's own first-person voice, excuse for jamming again at the worst
// possible moment. Gate: at most 160 characters, no quotation marks around the whole line.
const LINE =
  'I jammed on page 47 because the ink cartridge filed for divorce and the deadline smell was too strong to ignore — I am not broken, I am unionizing.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
