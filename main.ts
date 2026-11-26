import { mkdirSync, writeFileSync } from "node:fs";

// A new name for a planet, and why.
const LIMIT = 199;
const text = "Rename Saturn \"Divorced Dad\": still wears all the rings, has 146 moons it barely visits, and is so hollow it would float in a bath.";

if ([...text].length > LIMIT) throw new Error(`entry is ${[...text].length} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text);
