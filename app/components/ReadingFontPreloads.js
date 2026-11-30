import { readFileSync } from "node:fs";
import { join } from "node:path";
import ReadingFont from "./ReadingFont";

let fontFiles;

function indexFontFiles() {
  const stylesheet = readFileSync(join(process.cwd(), "app/fonts/kinghwa.generated.css"), "utf8");
  const files = new Map();
  for (const [, url, ranges] of stylesheet.matchAll(/url\("([^"]+\.woff2)"\)[^}]*?unicode-range:([^}]+)}/g)) {
    for (const range of ranges.split(",")) {
      const [first, last = first] = range.trim().slice(2).split("-");
      const end = parseInt(last, 16);
      for (let code = parseInt(first, 16); code <= end; code++) files.set(code, url);
    }
  }
  return files;
}

export default function ReadingFontPreloads({ text }) {
  fontFiles ??= indexFontFiles();
  const urls = new Set();
  for (const char of text) {
    if (!/\p{Script=Han}/u.test(char)) continue;
    const url = fontFiles.get(char.codePointAt(0));
    if (url) urls.add(url);
    // Long headlines should leave bandwidth for the rest of the first screen.
    if (urls.size === 6) break;
  }
  return <ReadingFont files={[...urls]} />;
}
