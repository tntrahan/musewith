import { readFileSync } from "node:fs";
import { expandSlots } from "../src/render/blocks";
const man = JSON.parse(readFileSync("library/parts/postRow/foundation/part.json", "utf8"));
man.card = { template: "post_row", openers: { date: { class: "post-date" }, miniprofile: { class: "post-miniprofile" }, post: { class: "post-content" } }, zones: { top: "post-header", c1: "post-miniprofile", c2: "post-content-wrapper", bottom: "post-footer" } };
const src = readFileSync("library/parts/postRow/foundation/post_row.html", "utf8");
const P = (id: string, x: number, y: number, w: number, h: number) => ({ id, entry: id, frame: { x, y, w, h } });
const zones = {
  top: { pieces: [P("portrait", 0, 0, 4, 6), P("name", 4, 0, 20, 6), P("date", 36, 0, 12, 3)] },
  c1: { cols: 12, pieces: [P("miniprofile", 0, 0, 12, 10)] },
  c2: { cols: 36, pieces: [P("post", 0, 0, 36, 10)] },
  bottom: { pieces: [P("report", 0, 0, 6, 3), P("quote", 40, 0, 8, 3)] },
};
const out = expandSlots(src, "post_row", man, { part: "postRow.foundation", zones } as never, (id) => `<div class="blk-${id}">${id}</div>`);
process.stdout.write(out + "\n");
