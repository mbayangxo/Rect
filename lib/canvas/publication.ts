export const canvasFormats = ["form", "film", "photography", "writing", "audio", "project"] as const;
export type CanvasFormat = typeof canvasFormats[number];
export type CanvasState = "draft" | "published" | "archived";
export type CanvasPublication = {
  title: string;
  description: string;
  format: CanvasFormat;
  media: string[];
  rightsConfirmed: boolean;
  state: CanvasState;
};
export function validatePublication(p: CanvasPublication): string[] {
  const errors: string[] = [];
  if (!p.title.trim() || p.title.trim().length > 160) errors.push("Title must contain 1–160 characters.");
  if (p.description.length > 5000) errors.push("Description exceeds 5000 characters.");
  if (!canvasFormats.includes(p.format)) errors.push("Unsupported format.");
  if (p.format !== "writing" && p.media.length === 0) errors.push("Media is required.");
  if (p.format === "writing" && !p.description.trim()) errors.push("Writing content is required.");
  if (p.media.some(m => !m.trim())) errors.push("Empty media reference.");
  if (!p.rightsConfirmed) errors.push("Confirm publication rights.");
  return errors;
}
export function transitionPublication(p: CanvasPublication, next: CanvasState): CanvasPublication {
  const allowed: Record<CanvasState, CanvasState[]> = { draft: ["published"], published: ["archived"], archived: ["draft"] };
  if (!allowed[p.state].includes(next)) throw new Error("Invalid publication transition.");
  if (next === "published") {
    const errors = validatePublication(p);
    if (errors.length) throw new Error(errors.join(" "));
  }
  return { ...p, state: next };
}
