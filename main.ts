import fs from 'node:fs';
import path from 'node:path';

function readEntry(readmePath: string): string {
  const readmeContent = fs.readFileSync(readmePath, 'utf8');
  const lines = readmeContent.split(/\r?\n/);
  
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith('# ')) {
      for (let j = i + 1; j < lines.length; j++) {
        const line = lines[j].trim();
        if (line && !line.startsWith('#') && !line.startsWith('[![') && !line.startsWith('Made on')) {
          return line;
        }
      }
      break;
    }
  }
  return '';
}

function main() {
  const readmePath = path.resolve('README.md');
  const entryLine = readEntry(readmePath);

  console.log(entryLine);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    fs.mkdirSync(outputDir, { recursive: true });
    fs.copyFileSync(readmePath, path.join(outputDir, 'README.md'));
    const licensePath = path.resolve('LICENSE');
    if (fs.existsSync(licensePath)) {
      fs.copyFileSync(licensePath, path.join(outputDir, 'LICENSE'));
    }
    const dossierPath = path.join(outputDir, 'dossier.json');
    fs.writeFileSync(dossierPath, JSON.stringify({ entry: entryLine }, null, 2), 'utf8');
  }
}

main();
