import { existsSync } from "node:fs";
import path from "node:path";

export const RESUME_HREF = "/resume.pdf";

/**
 * True once public/resume.pdf exists. The resume buttons stay hidden until then.
 * Synchronous file access is fine during prerendering (Cache Components treats it as static).
 */
export function hasResume(): boolean {
  return existsSync(path.join(process.cwd(), "public", "resume.pdf"));
}
