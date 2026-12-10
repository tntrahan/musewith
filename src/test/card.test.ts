import { describe, expect, it } from "vitest";
import { addColumn, cardZones, clearOfLive, columnWidths, fitWidths, moveEdge, zoneKey, zoneRows, ZONE_MIN_COLS } from "../spec/card";
import type { Canvas, CanvasPiece } from "../spec/canvas";

const piece = (id: string, x: number, y: number, w: number, h: number, entry = id): CanvasPiece => ({ id, entry: entry as CanvasPiece["entry"], frame: { x, y, w, h } });

describe("card zones (L2)", () => {
  it("shows the zones whose canvases exist, in print order", () => {
    const canvases: Record<string, Canvas> = { [zoneKey("postRow.x", "bottom")]: { pieces: [] }, [zoneKey("postRow.x", "c1")]: { pieces: [], cols: 12 }, [zoneKey("postRow.x", "c2")]: { pieces: [], cols: 36 } };
    expect(cardZones(canvases, "postRow.x")).toEqual(["c1", "c2", "bottom"]);
    expect(columnWidths(canvases, "postRow.x")).toEqual([12, 36]);
  });

  it("fits widths to the card's 48 columns, none under the least", () => {
    expect(fitWidths([1, 3])).toEqual([12, 36]);
    expect(fitWidths([1, 100])).toEqual([ZONE_MIN_COLS, 48 - ZONE_MIN_COLS]);
    expect(fitWidths([16, 16, 16])).toEqual([16, 16, 16]);
    expect(fitWidths([10, 10, 10]).reduce((a, b) => a + b)).toBe(48);
  });

  it("adds a column by halving the widest, at most three", () => {
    expect(addColumn([48])).toEqual([24, 24]);
    expect(addColumn([12, 36])).toEqual([12, 18, 18]);
    expect(() => addColumn([16, 16, 16])).toThrow();
  });

  it("moves an edge, both sides kept at the least width", () => {
    expect(moveEdge([12, 36], 0, 4)).toEqual([16, 32]);
    expect(moveEdge([12, 36], 0, -10)).toEqual([ZONE_MIN_COLS, 40]);
    expect(moveEdge([12, 36], 1, 4)).toEqual([12, 36]);
  });

  it("moves a drop off a live piece to the first row below it", () => {
    const c: Canvas = { pieces: [piece("post", 0, 2, 36, 10)], cols: 36 };
    expect(clearOfLive(c, "x", { x: 4, y: 5, w: 8, h: 3 })).toEqual({ frame: { x: 4, y: 12, w: 8, h: 3 }, moved: true });
    expect(clearOfLive(c, "x", { x: 4, y: 0, w: 8, h: 2 })).toEqual({ frame: { x: 4, y: 0, w: 8, h: 2 }, moved: false });
  });

  it("keeps a second live piece off the first one's rows, even beside it", () => {
    const c: Canvas = { pieces: [piece("post", 0, 0, 20, 10)], cols: 36 };
    expect(clearOfLive(c, "miniprofile", { x: 24, y: 2, w: 12, h: 4 }, true).frame.y).toBe(10);
  });

  it("grows only each live piece's last row", () => {
    const c: Canvas = { pieces: [piece("date", 0, 0, 10, 2), piece("post", 0, 2, 36, 4)] };
    expect(zoneRows(c, 8, 8)).toBe("repeat(5, 8px) minmax(8px, auto) repeat(2, 8px)");
    expect(zoneRows({ pieces: [piece("date", 0, 0, 10, 2)] }, 2, 8)).toBeUndefined();
  });
});
