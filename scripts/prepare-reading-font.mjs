import { cpSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

export function prepareReadingFont(basePath) {
  const require = createRequire(import.meta.url);
  const pkg = dirname(require.resolve("@chinese-fonts/jhlst/package.json"));
  const source = join(pkg, "dist", "京華老宋体v2_002");
  const target = fileURLToPath(new URL("../app/fonts/kinghwa.generated.css", import.meta.url));
  const publicDir = fileURLToPath(new URL("../public/fonts/kinghwa-2.002", import.meta.url));
  cpSync(source, publicDir, {
    recursive: true,
    force: false,
    filter: (file) => file === source || file.endsWith(".woff2"),
  });
  const license = readFileSync(join(pkg, "LICENSE"), "utf8");
  // The upstream filenames are content hashes, shared by the stylesheet and the title preloads.
  const css = readFileSync(join(source, "result.css"), "utf8")
    .replaceAll('url("./', `url("${basePath}/fonts/kinghwa-2.002/`)
    .replaceAll("font-display:swap", "font-display:block");
  const stylesheet = `/*! ${license.trim()} */\n${css}`;
  if (!existsSync(target) || readFileSync(target, "utf8") !== stylesheet) {
    writeFileSync(target, stylesheet);
  }
}
