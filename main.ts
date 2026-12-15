import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One 30g batch: 6.0g of scent oils (20%) in 24.0g perfumer's alcohol.
// Iris and praline carry the largest shares so the blend reads powdery-sweet,
// while patchouli keeps the gourmand base from turning syrupy.
const recipe = `Sugar Iris, inspired by La Vie Est Belle (30g)
Weigh skin-safe fragrance oils (not candle-only) on a 0.1g kitchen scale into a tared amber spray bottle.
Top: blackcurrant 0.6g, pear 0.6g. Heart: iris 0.9g, jasmine 0.6g, orange blossom 0.6g. Base: praline 0.9g, vanilla 0.6g, patchouli 0.6g, tonka bean 0.6g. Perfumer's alcohol 24.0g. Total 30.0g (20% scent).
Add base, then heart, then top; swirl 1 minute. Pour alcohol in three additions, swirling between. Cap, shake 30 seconds, label with the date.
Macerate 14 days in a dark cupboard: shake 10 seconds daily in week 1, then leave still. Rest 2 days, test on a blotter, wear from day 16.
Patch test: dab a little inside your elbow, wait 24 hours, and do not wear it if the skin stings, itches or reddens.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
