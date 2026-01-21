import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ddsReactPath = path.join(__dirname, '../public/dds-react');
const outputPath = path.join(__dirname, '../src/dds-files.json');

function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach((file) => {
    const filePath = path.join(dirPath, file);
    if (fs.statSync(filePath).isDirectory()) {
      arrayOfFiles = getAllFiles(filePath, arrayOfFiles);
    } else {
      arrayOfFiles.push(filePath);
    }
  });

  return arrayOfFiles;
}

function generateDDSFiles() {
  const files = getAllFiles(ddsReactPath);
  const ddsFiles = {};

  files.forEach((filePath) => {
    const relativePath = path.relative(ddsReactPath, filePath);
    const sandpackPath = `/node_modules/@dds/react/${relativePath}`;
    
    // Ler o conteúdo do arquivo
    const content = fs.readFileSync(filePath, 'utf-8');
    
    ddsFiles[sandpackPath] = {
      code: content,
      hidden: true
    };
  });

  // Salvar em JSON
  fs.writeFileSync(outputPath, JSON.stringify(ddsFiles, null, 2));
  console.log(`✓ Generated ${Object.keys(ddsFiles).length} files`);
  console.log(`✓ Output: ${outputPath}`);
}

generateDDSFiles();
