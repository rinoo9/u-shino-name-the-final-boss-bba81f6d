import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The Pale Maw";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
