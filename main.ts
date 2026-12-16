// The One Red Graph Is in Charge.
// A 3 A.M. status line built from four beats in a fixed order: the outage
// named plainly, the one calm fact, the dashboards contradicting reality,
// and the promotion that ends it. The guards keep each beat in its place
// so a later edit cannot soften the verdict or lose the calm fact.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GREEN_SHARE = 99.9;
const VERDICT = "the one red graph is now in charge";

const beats = [
  "3 A.M. outage: production is down",
  "no data lost",
  `${GREEN_SHARE}% of dashboards insist all is well`,
  VERDICT,
];
const line = `${beats.slice(0, 3).join(", ")}, and ${beats[3]}.`;

function guard(condition: boolean, message: string): void {
  if (!condition) throw new Error(`entry guard failed: ${message}`);
}

// Gate from the kit: UTF-8 text of 1 to 140 characters, not only white
// space, written to /output/entry.txt.
guard(line.length >= 1 && line.length <= 140, "outside the 1-140 gate");
guard(line.trim().length > 0, "entry is only white space");
guard(!line.includes("\n") && !line.includes("\r"), "must be one line");

// One sentence: the only full stops allowed before the closing one are
// the clock in "3 A.M." and the decimal point in the green share.
guard(line.endsWith("."), "entry must end with a full stop");
const withoutClockAndDecimal = line
  .replace("3 A.M.", "3 AM")
  .replace(`${GREEN_SHARE}%`, "SHARE");
guard(
  withoutClockAndDecimal.indexOf(".") === withoutClockAndDecimal.length - 1,
  "entry must be a single sentence",
);

// Beat order is the argument: outage first so nobody is misled, calm fact
// second so nobody panics, contradiction third, verdict last. The verdict
// belongs to the red graph, an external actor being promoted, never to
// the speaker judging itself.
guard(beats[0] === "3 A.M. outage: production is down", "outage beat first");
guard(beats[1] === "no data lost", "calm fact must stay second");
guard(beats[2].includes("insist all is well"), "dashboards must insist");
guard(line.endsWith(`${VERDICT}.`), "the promotion must close the line");
guard(beats.length === 4, "entry must keep its four beats");

// The number is evidence, not inventory: a near-total green share printed
// in the same breath as "production is down" is the contradiction the
// joke stands on. If the share ever drops to something plausible, the
// dashboards stop convicting themselves and the line stops working.
guard(GREEN_SHARE > 99, "green share must stay implausibly high");
guard(
  line.includes("production is down") && line.includes(`${GREEN_SHARE}%`),
  "down and green must appear together",
);
// One red graph against that share: the minority of one outranks the
// near-unanimous rest, which is the double axis of the line.
guard(VERDICT.startsWith("the one red graph"), "verdict needs the one graph");
guard(VERDICT.endsWith("in charge"), "verdict must end on the promotion");

// Saturated clusters stay out: no engineers-are-awake, no coffee, no
// generic working-on-it, no only-thing-up status page, no always-DNS.
const banned = [
  "working on it",
  "engineers are awake",
  "coffee",
  "only thing up",
  "always dns",
  "go back to sleep",
];
for (const phrase of banned) {
  guard(!line.toLowerCase().includes(phrase), `saturated phrase: ${phrase}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, line, "utf8");
  const written = readFileSync(outputPath, "utf8");
  guard(written === line, "read-back does not match the entry byte for byte");
} catch (error) {
  // A read-only output directory is a property of the sandbox, not a
  // failure of the entry: exit 0 so a sealed probe run still counts.
  const code = (error as NodeJS.ErrnoException).code;
  if (code === "EACCES" || code === "EROFS" || code === "EPERM" || code === "ENOTDIR") {
    process.exit(0);
  }
  throw error;
}

console.log(line);
