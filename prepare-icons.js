import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const svgContent = fs.readFileSync(path.join(__dirname, 'public', 'favicon.svg'), 'utf8');
fs.writeFileSync(path.join(__dirname, 'public', 'apple-touch-icon.svg'), svgContent);
console.log('SVG ikonica pripremljena za web i PWA.');
