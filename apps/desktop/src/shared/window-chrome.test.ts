import { describe, expect, it } from "vitest";
import { WALLPAPER_PRESETS, wallpaperPreset } from "./window-chrome";

describe("wallpaper presets", () => {
  it("keeps ids unique and names non-empty", () => {
    const ids = WALLPAPER_PRESETS.map((preset) => preset.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const preset of WALLPAPER_PRESETS) {
      expect(preset.name.length).toBeGreaterThan(0);
    }
  });

  it("every preset carries a multi-stop gradient safe to inline as CSS", () => {
    for (const preset of WALLPAPER_PRESETS) {
      expect(preset.gradient).toMatch(/^linear-gradient\(160deg,/);
      expect(preset.gradient).not.toMatch(/[;{}]/);
      const stops = preset.gradient.match(/#[0-9a-fA-F]{6}\s+\d+%/g) ?? [];
      expect(stops.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("resolves known ids and rejects stale or foreign values", () => {
    expect(wallpaperPreset("ocean")?.name).toBe("深海");
    expect(wallpaperPreset("missing")).toBeNull();
    expect(wallpaperPreset(null)).toBeNull();
    expect(wallpaperPreset(undefined)).toBeNull();
    expect(wallpaperPreset("")).toBeNull();
  });
});
