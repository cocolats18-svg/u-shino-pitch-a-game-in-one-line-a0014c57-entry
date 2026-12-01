import { writeFileSync, mkdirSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const line = "MOTHLIGHT: you're the last moth in a city of lamps — dodge the light you crave to steal back the night, one bulb at a time.";
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
