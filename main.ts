import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin closes at $40,950 tomorrow: the Trump Media $25M margin call keeps forced selling alive and price retests today's $40,832 intraday low.";

const raw = Buffer.from(LINE, "utf8");
if (raw.length < 1 || raw.length > 280) {
  throw new Error("entry line must be 1-280 bytes");
}
if (raw.includes(0x0d)) {
  throw new Error("entry line must not contain CR");
}
if (raw.includes(0x0a)) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", raw);

// Read-back verification: the file on disk must be byte-for-byte the line.
const written = readFileSync("/output/entry.txt");
if (!written.equals(raw)) {
  throw new Error("entry.txt does not match the entry line byte-for-byte");
}
