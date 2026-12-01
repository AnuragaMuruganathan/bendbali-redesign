export type ImageVariantSet = {
  width: number;
  height: number;
  widths: number[];
};

export const responsiveImages: Record<string, ImageVariantSet> = {
  "/images/hero.jpg": { width: 1068, height: 600, widths: [480, 768, 1068] },
  "/images/pnf.jpg": { width: 1035, height: 776, widths: [480, 768, 1035] },
  "/images/padel.jpg": { width: 396, height: 297, widths: [396] },
  "/images/full-body.jpg": { width: 2880, height: 2160, widths: [480, 960, 1440] },
  "/images/studio.jpg": { width: 1080, height: 1080, widths: [480, 768, 1080] },
  "/images/yoga.jpg": { width: 2880, height: 2160, widths: [480, 960, 1440] },
  "/images/mobility.jpg": { width: 2880, height: 2160, widths: [480, 960, 1440] },
  "/images/bend-logo.jpg": { width: 1080, height: 600, widths: [272] },
};
