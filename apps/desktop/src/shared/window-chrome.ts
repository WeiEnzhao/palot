/** Window chrome modes shared by Electron main, preload, and renderer. */

export type WindowChromeTier = "liquid-glass" | "vibrancy" | "opaque";

export const WINDOW_CHROME_TIERS: readonly WindowChromeTier[] = [
  "liquid-glass",
  "vibrancy",
  "opaque",
];

export function isWindowChromeTier(value: string): value is WindowChromeTier {
  return WINDOW_CHROME_TIERS.includes(value as WindowChromeTier);
}

/** Present when a Linux tiling compositor owns window closing, so Palot omits its own close button. */
export const WINDOW_MANAGER_OWNS_CLOSE_ARGUMENT = "--palot-window-manager-owns-close";

/** Resolved fullscreen backdrop snapshot, sent to the renderer as a rasterized data URL. */
export type WallpaperBackdropSource = "custom" | "system" | "builtin" | "preset";

/** Backdrop Gaussian strength: how much of the original image is still recognizable. */
export type WallpaperBackdropBlur = "soft" | "medium" | "strong";

export interface WallpaperBackdropState {
  /** JPEG data URL for the resolved backdrop, or null when only the builtin asset applies. */
  image: string | null;
  source: WallpaperBackdropSource;
  /** Blur tier applied by the renderer's backdrop layer (default keeps the legacy strength). */
  blur: WallpaperBackdropBlur;
  /** Preset id when source is "preset"; absent otherwise. */
  preset?: string;
}

/** Frosted-glass style preset wash: a soft gradient the backdrop layer paints instead of an image. */
export interface WallpaperPreset {
  id: string;
  name: string;
  /** CSS background-image value for the fullscreen wash (multi-stop, same shape as the builtin). */
  gradient: string;
}

/** Preset tints for the fullscreen backdrop. Ids are stable; names are UI labels (zh-CN). */
export const WALLPAPER_PRESETS: readonly WallpaperPreset[] = [
  {
    id: "mist",
    name: "晨雾",
    gradient:
      "linear-gradient(160deg, #e9eff5 0%, #d4dfe9 24%, #c3d1df 50%, #d7e0ea 76%, #eaeff4 100%)",
  },
  {
    id: "frost",
    name: "霜蓝",
    gradient:
      "linear-gradient(160deg, #e1f0fb 0%, #c9e1f4 24%, #b2d1ec 50%, #cfe3f5 76%, #e3f1fb 100%)",
  },
  {
    id: "ocean",
    name: "深海",
    gradient:
      "linear-gradient(160deg, #17324e 0%, #1b4a62 24%, #1e5f6d 50%, #173d54 76%, #122b43 100%)",
  },
  {
    id: "tundra",
    name: "苔原",
    gradient:
      "linear-gradient(160deg, #e5edde 0%, #ceddc5 24%, #b9cdb1 50%, #d3dfcb 76%, #e7eedf 100%)",
  },
  {
    id: "amethyst",
    name: "紫晶",
    gradient:
      "linear-gradient(160deg, #eae2f3 0%, #d6c9e7 24%, #c1aed9 50%, #d9cdec 76%, #ebe4f4 100%)",
  },
  {
    id: "sand",
    name: "砂金",
    gradient:
      "linear-gradient(160deg, #f4ebda 0%, #eadcc4 24%, #decbae 50%, #ede0ca 76%, #f5eddd 100%)",
  },
  {
    id: "parchment",
    name: "羊皮纸",
    gradient:
      "linear-gradient(160deg, #f7f0df 0%, #f0e5cd 24%, #e9dbbf 50%, #efe4cf 76%, #f8f2e1 100%)",
  },
  {
    id: "eyecare",
    name: "护眼绿",
    gradient:
      "linear-gradient(160deg, #dcefe0 0%, #c8e4cd 24%, #b5d8bb 50%, #cde6d2 76%, #e0f1e3 100%)",
  },
  {
    id: "gray",
    name: "素灰",
    gradient:
      "linear-gradient(160deg, #ececec 0%, #e0e0e0 24%, #d4d4d4 50%, #e2e2e2 76%, #eeeeee 100%)",
  },
  {
    id: "dusk",
    name: "暮色",
    gradient:
      "linear-gradient(160deg, #3e3c5d 0%, #4b4771 24%, #5b5381 50%, #484468 76%, #393755 100%)",
  },
  {
    id: "charcoal",
    name: "炭墨",
    gradient:
      "linear-gradient(160deg, #2c2f35 0%, #24272d 24%, #1c1e24 50%, #25282e 76%, #2d3036 100%)",
  },
];

/** Resolve a stored preset id; null when absent or unknown (stale stores fall back to defaults). */
export function wallpaperPreset(id: string | null | undefined): WallpaperPreset | null {
  if (!id) return null;
  return WALLPAPER_PRESETS.find((preset) => preset.id === id) ?? null;
}
