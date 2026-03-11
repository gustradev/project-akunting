import fs from 'fs';
import path from 'path';

const sourceRepo = process.env.SOURCE_REPO_PATH ?? '/home/gustradev/bumdesa-project/accounting-sederhana';
const root = process.cwd();
const brandingDir = path.join(root, 'branding');
const assetsDir = path.join(brandingDir, 'assets');

const logoCandidates = [
  path.join(sourceRepo, '_html/src/assets/branding-logo.png'),
  path.join(sourceRepo, 'branding-logo/icon-512.png'),
  path.join(sourceRepo, 'branding-logo/icon-192.png')
];

const faviconCandidates = [
  path.join(sourceRepo, '_html/favicon.ico'),
  path.join(sourceRepo, 'branding-logo/favicon.ico')
];

const themeFile = path.join(sourceRepo, '_html/src/styles/theme.ts');

function pickExisting(fileList: string[]): string {
  const found = fileList.find((f) => fs.existsSync(f));
  if (!found) throw new Error(`File branding tidak ditemukan. Kandidat: ${fileList.join(', ')}`);
  return found;
}

function detectPrimaryColor(): string {
  if (!fs.existsSync(themeFile)) return '#F44336';
  const text = fs.readFileSync(themeFile, 'utf8');
  const matched = text.match(/primaryColor:\s*'[^']+'[\s\S]*?#([A-Fa-f0-9]{6})/);
  if (matched?.[1]) return `#${matched[1].toUpperCase()}`;
  const fallback = text.match(/#([A-Fa-f0-9]{6})/);
  return fallback ? `#${fallback[1].toUpperCase()}` : '#F44336';
}

fs.mkdirSync(assetsDir, { recursive: true });
const logoSrc = pickExisting(logoCandidates);
const faviconSrc = pickExisting(faviconCandidates);
fs.copyFileSync(logoSrc, path.join(assetsDir, 'logo.png'));
fs.copyFileSync(faviconSrc, path.join(assetsDir, 'favicon.ico'));

const brandPath = path.join(brandingDir, 'brand.json');
const brand = JSON.parse(fs.readFileSync(brandPath, 'utf8'));
brand.primaryColor = detectPrimaryColor();
fs.writeFileSync(brandPath, JSON.stringify(brand, null, 2));

const frontendPublic = path.join(root, '_html/public');
fs.mkdirSync(frontendPublic, { recursive: true });
fs.copyFileSync(path.join(assetsDir, 'logo.png'), path.join(frontendPublic, 'logo.png'));
fs.copyFileSync(path.join(assetsDir, 'favicon.ico'), path.join(frontendPublic, 'favicon.ico'));

console.log('Branding berhasil sinkron.');
console.log(`Logo: ${logoSrc}`);
console.log(`Favicon: ${faviconSrc}`);
console.log(`PrimaryColor: ${brand.primaryColor}`);
