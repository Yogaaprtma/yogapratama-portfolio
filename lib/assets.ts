import fs from "node:fs";
import path from "node:path";

/** Cek file di /public saat build/render di server. */
export function publicFileExists(file: string): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", file));
}

export const CV_FILENAME = "Yoga Adi Pratama-resume.pdf";
export const CV_URL = `/${encodeURIComponent(CV_FILENAME)}`;

export const hasPhoto = () => publicFileExists("yoga.png");
export const hasAboutPhoto = () => publicFileExists("yoga-graduation.webp");
export const hasCv = () => publicFileExists(CV_FILENAME);
