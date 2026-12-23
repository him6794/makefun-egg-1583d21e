import { writeFileSync, mkdirSync } from 'node:fs';

// One egg, one seriously upgraded breakfast. The gate asks for at most 199 characters
// (the brief asks for at most 180); round 1 ranked 3974/4248, so this version goes
// bolder: poached, into ramen broth, with chili oil.
const LINE =
  'Poach one egg, crack it into hot ramen broth, top with chili oil, scallions and a runny yolk — one egg just turned breakfast into a noodle-shop special.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
