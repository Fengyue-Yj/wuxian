"use client";

import { preload } from "react-dom";

export default function ReadingFont({ files }) {
  for (const file of files) {
    preload(file, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  return null;
}
