import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Spend $25 on leashes and treats, walk the same 4 neighborhood dogs at $15 a day for 7 days to make $420 — post on Nextdoor today; if no bookings by day 2, cut to $10 and offer a free first walk.";

const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Gate-check the written file.
const data = readFileSync(OUT);
const text = data.toString("utf8");

const fail = (msg: string): never => {
  console.error(`gate failed: ${msg}`);
  process.exit(1);
};

// Valid UTF-8: re-encoding must reproduce the exact bytes.
if (!Buffer.from(text, "utf8").equals(data)) fail("not valid UTF-8");

// 1-240 chars (code points).
const chars = [...text].length;
if (chars < 1 || chars > 240) fail(`char count ${chars} outside 1-240`);

// Not only whitespace.
if (text.trim().length === 0) fail("entry is only whitespace");

// Single line, no trailing newline.
if (text.includes("\n") || text.includes("\r")) fail("entry is not a single line");
if (text !== LINE) fail("written text differs from the fixed line");

console.log(`OK: ${chars} chars, ${data.length} bytes, 1 line`);
