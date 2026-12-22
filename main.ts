import { writeFileSync, mkdirSync } from 'node:fs';

const LINE =
  "Fry one egg sunny-side up, then drop it into a bowl of hot miso soup with a splash of soy and chopped scallions — breakfast becomes dinner's opening act.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
