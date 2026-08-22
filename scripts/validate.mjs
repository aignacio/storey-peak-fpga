import { access, readFile } from "node:fs/promises";
import { pins } from "../data/pins.js";

const requiredFiles = [
  "index.html",
  "styles.css",
  "script.js",
  "assets/favicon.svg",
  "assets/storey-peak-board.png",
  ".github/workflows/deploy-pages.yml",
];

await Promise.all(requiredFiles.map((file) => access(new URL(`../${file}`, import.meta.url))));

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const css = await readFile(new URL("../styles.css", import.meta.url), "utf8");

const assertions = [
  [html.includes("<title>Storey Peak FPGA // Technical Reference</title>"), "page title is missing"],
  [html.includes('lang="en"'), "document language is missing"],
  [html.includes('id="board-explorer"'), "board explorer is missing"],
  [html.includes('id="feature-balloon"'), "component callout is missing"],
  [html.includes('id="pin-table-body"'), "pin database mount is missing"],
  [html.includes('aria-live="polite"'), "live region is missing"],
  [css.includes("prefers-reduced-motion"), "reduced-motion handling is missing"],
  [pins.length >= 180, `expected at least 180 documented assignments, found ${pins.length}`],
  [pins.some((pin) => pin.status === "reference-commented"), "QSFP confidence status is missing"],
  [pins.filter((pin) => pin.group === "DDR3L" && pin.signal.startsWith("memory_mem_dq[")).length === 72, "DDR3L DQ map is incomplete"],
];

const failures = assertions.filter(([passes]) => !passes).map(([, message]) => message);
if (failures.length) {
  console.error(failures.map((failure) => `FAIL: ${failure}`).join("\n"));
  process.exit(1);
}

console.log(`Validated ${pins.length} documented assignments and ${requiredFiles.length} required files.`);
