// כותב את ההדגמות של הפרויקטים (השדה show) לתוך src/data/projects.js
// מתוך קבצי JSON, קובץ אחד לכל פרויקט (למשל store.json).
//
// הפעלה:
//   node scripts/apply-screens.mjs                 (קורא מהתיקייה /home/claude/screens)
//   node scripts/apply-screens.mjs <תיקייה>         (קורא מתיקייה אחרת)
//   SCREENS_DIR=<תיקייה> node scripts/apply-screens.mjs
//
// המבנה של כל קובץ:
//   { "id": "store", "kind": "site", "desktop": [{ "src", "name" }], "phone": [{ "src", "name" }], "taps": [{ "x", "y" }],
//     "desktopTaps": [{ "x", "y" }] }
//   desktopTaps לא חובה: איפה העכבר לוחץ במסכי המחשב (ראו getShow.js).
//   lengthScale לא חובה: קיצור ההדגמה של הפרויקט (1 רגיל, 0.5 חצי).
//   peek לא חובה: הצצה בכל דף לפני לחיצה בתפריט, לכל סוג מכשיר, למשל { "laptop": 1.2, "phone": 1.2 }.
//   step לא חובה (בתוך מסך): true למסך ביניים, כמו תפריט פתוח, שלא מופיע בכל המסכים בסוף.
//   id לא חובה: אם חסר, לוקחים את שם הקובץ. שדות אחרים (כמו notes) לא נכתבים לאתר.
// הסקריפט גם מודד את הגודל של כל תמונה (w, h) ומוסיף אותו, כדי שההדגמה תדע מראש אילו דפים ארוכים.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataFile = path.join(root, 'src/data/projects.js');
const publicDir = path.join(root, 'public');
const dir = path.resolve(process.argv[2] || process.env.SCREENS_DIR || '/home/claude/screens');
const KINDS = ['site', 'responsive', 'landing', 'app', 'system', 'kiosk'];

// הגודל של תמונה בלי ספריות חיצוניות: webp, png, jpg
function imageSize(file) {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = b.toString('ascii', 12, 16);
    if (chunk === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
    if (chunk === 'VP8L') {
      const bits = b.readUInt32LE(21);
      return { w: 1 + (bits & 0x3fff), h: 1 + ((bits >> 14) & 0x3fff) };
    }
    if (chunk === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  }
  if (b.readUInt32BE(0) === 0x89504e47) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) { i += 1; continue; }
      const marker = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
      }
      i += 2 + len;
    }
  }
  return null;
}

const problems = [];

// לחיצה אחת: { x, y } באחוזים, או null
const tapOf = (t) => (t && Number.isFinite(t.x) && Number.isFinite(t.y) ? { x: t.x, y: t.y } : null);

// מסך אחד: src, name, ואם התמונה קיימת גם w ו h
function screen(item, id) {
  if (!item || !item.src) return null;
  const out = { src: item.src, name: item.name || '' };
  // מסך ביניים (תפריט פתוח וכדומה): עובר הלאה כמו שהוא
  if (item.step === true) out.step = true;
  const file = path.join(publicDir, item.src.replace(/^\//, ''));
  if (!fs.existsSync(file)) {
    problems.push(`${id}: התמונה לא נמצאה ${item.src}`);
    return out;
  }
  const size = imageSize(file);
  if (size) Object.assign(out, size);
  if (!out.name) problems.push(`${id}: חסר שם למסך ${item.src}`);
  return out;
}

// קוראים את projects.js: הרשימה כתובה כ JSON בין "export const projects =" לבין "];"
const source = fs.readFileSync(dataFile, 'utf8');
const marker = 'export const projects = ';
const start = source.indexOf(marker) + marker.length;
const end = source.indexOf('\n];', start) + 2;
if (start < marker.length || end < 2) throw new Error('לא נמצאה רשימת הפרויקטים בקובץ projects.js');
const projects = JSON.parse(source.slice(start, end));

if (!fs.existsSync(dir)) throw new Error(`התיקייה לא נמצאה: ${dir}`);
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
const applied = [];

for (const file of files) {
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  const id = manifest.id || path.basename(file, '.json');
  const project = projects.find((p) => p.id === id);
  if (!project) {
    problems.push(`${file}: אין פרויקט עם המזהה ${id}`);
    continue;
  }
  if (manifest.kind && !KINDS.includes(manifest.kind)) problems.push(`${id}: סוג לא מוכר ${manifest.kind}`);
  const show = {
    kind: manifest.kind,
    desktop: (manifest.desktop || []).map((s) => screen(s, id)).filter(Boolean),
    phone: (manifest.phone || []).map((s) => screen(s, id)).filter(Boolean),
    taps: (manifest.taps || []).map(tapOf),
  };
  if (Array.isArray(manifest.desktopTaps)) show.desktopTaps = manifest.desktopTaps.map(tapOf);
  // קיצור ההדגמה של פרויקט עם הרבה מסכים (1 זה רגיל)
  if (typeof manifest.lengthScale === 'number') show.lengthScale = manifest.lengthScale;
  // הצצה בכל דף לפני לחיצה בתפריט: רק מספרים חיוביים לכל סוג מכשיר
  if (manifest.peek && typeof manifest.peek === 'object') {
    const peek = Object.fromEntries(Object.entries(manifest.peek).filter(([, v]) => typeof v === 'number' && v > 0));
    if (Object.keys(peek).length) show.peek = peek;
  }
  if (!show.kind) delete show.kind;
  project.show = show;
  applied.push(`${id} (${show.kind || 'לפי הסקשן'}: ${show.desktop.length} מחשב, ${show.phone.length} טלפון, ${show.taps.filter(Boolean).length} לחיצות${show.desktopTaps ? `, ${show.desktopTaps.filter(Boolean).length} לחיצות מחשב` : ''})`);
}

const next = source.slice(0, start) + JSON.stringify(projects, null, 2) + source.slice(end);
fs.writeFileSync(dataFile, next);

console.log(`Applied ${applied.length} manifests from ${dir}:`);
applied.forEach((line) => console.log(`  ${line}`));
if (problems.length) {
  console.log(`\n${problems.length} warnings:`);
  problems.forEach((line) => console.log(`  ${line}`));
}
