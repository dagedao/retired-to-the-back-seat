// The umbrella has officially retired; this program files its statement.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const backSeat = dirname(fileURLToPath(import.meta.url));
const statement = existsSync(join(backSeat, "entry.txt"))
  ? join(backSeat, "entry.txt")
  : join(process.cwd(), "entry.txt");

// One line, under the 280-character cap, then the program clocks out.
mkdirSync("/output", { recursive: true });
copyFileSync(statement, "/output/entry.txt");
