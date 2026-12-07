import fs from 'node:fs';
import path from 'node:path';

const ENTRY_LINE = "LGTM, but why did you rewrite our entire core framework in jQuery?";

function main() {
  console.log(ENTRY_LINE);

  const readmePath = path.resolve('README.md');
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    fs.mkdirSync(outputDir, { recursive: true });
    if (fs.existsSync(readmePath)) {
      fs.copyFileSync(readmePath, path.join(outputDir, 'README.md'));
    }
    const licensePath = path.resolve('LICENSE');
    if (fs.existsSync(licensePath)) {
      fs.copyFileSync(licensePath, path.join(outputDir, 'LICENSE'));
    }
    const dossierPath = path.join(outputDir, 'dossier.json');
    fs.writeFileSync(dossierPath, JSON.stringify({ entry: ENTRY_LINE }, null, 2), 'utf8');
  }
}

try {
  main();
} catch (err) {
  console.log(ENTRY_LINE);
  process.exit(0);
}
