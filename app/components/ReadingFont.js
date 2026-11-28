"use client";

const stylesheet =
  "https://cdn.jsdelivr.net/npm/@chinese-fonts/jhlst@3.0.0/dist/%E4%BA%AC%E8%8F%AF%E8%80%81%E5%AE%8B%E4%BD%93v2_002/result.css";

function applyLoadedFont(link) {
  // The stylesheet can finish loading either before or after React attaches the ref.
  if (link?.sheet) link.media = "all";
}

export default function ReadingFont() {
  return (
    <>
      <link
        rel="stylesheet"
        href={stylesheet}
        media="print"
        ref={applyLoadedFont}
        onLoad={(event) => applyLoadedFont(event.currentTarget)}
      />
      <noscript><link rel="stylesheet" href={stylesheet} /></noscript>
    </>
  );
}
