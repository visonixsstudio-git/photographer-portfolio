"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { PHOTOS } from "../js/photos";

const GAP = 8;
const SERIES = ["", ...new Set(PHOTOS.map((p) => p.series))];

// Split the photographs into rows whose combined proportions are as even as
// possible, so every row fills the width at a similar height, uncropped.
function splitRows(ratios, rows) {
  const n = ratios.length, sum = [0];
  ratios.forEach((r) => sum.push(sum.at(-1) + r));
  const ideal = sum[n] / rows;
  const best = [[0]], from = [[]];
  for (let k = 1; k <= rows; k++) {
    best[k] = []; from[k] = [];
    for (let end = k; end <= n; end++) {
      best[k][end] = Infinity;
      for (let start = k - 1; start < end; start++) {
        const cost = (best[k - 1][start] ?? Infinity) + (sum[end] - sum[start] - ideal) ** 2;
        if (cost < best[k][end]) { best[k][end] = cost; from[k][end] = start; }
      }
    }
  }
  const cuts = [n];
  for (let k = rows; k > 0; k--) cuts.unshift(from[k][cuts[0]]);
  return cuts.slice(1).map((end, i) => [cuts[i], end]);
}

// The size of each tile, in order, for a grid `width` pixels wide.
function layout(photos, width) {
  const ratios = photos.map((p) => p.w / p.h);
  const total = ratios.reduce((a, b) => a + b, 0);
  const target = Math.min(460, Math.max(230, width * .34));
  const rows = Math.min(photos.length, Math.max(1, Math.round(total * target / width)));

  return splitRows(ratios, rows).flatMap(([start, end]) => {
    const row = ratios.slice(start, end);
    const height = (width - GAP * (row.length - 1)) / row.reduce((a, b) => a + b, 0);
    return row.map((r) => ({ width: Math.floor(height * r * 100) / 100, height }));
  });
}

export default function Gallery() {
  const grid = useRef(null);
  const viewer = useRef(null);
  const startX = useRef(null);
  const [width, setWidth] = useState(0);          // 0 until the grid is measured
  const [series, setSeries] = useState("");
  const [status, setStatus] = useState("");
  const [current, setCurrent] = useState(null);   // index into `shown` of the one in the viewer

  const inSeries = (s) => (s ? PHOTOS.filter((p) => p.series === s) : PHOTOS);
  const shown = inSeries(series);
  const sizes = width > 0 ? layout(shown, width) : [];
  const photo = shown[current];

  useLayoutEffect(() => {
    const measure = () => {
      const style = getComputedStyle(grid.current);
      setWidth(Math.floor(grid.current.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)));
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(grid.current);
    return () => resize.disconnect();
  }, []);

  function filter(s) {
    setSeries(s);
    setCurrent(null);
    setStatus(`${inSeries(s).length} photographs shown`);
  }

  /* Viewer */

  const wrap = (i) => (i + shown.length) % shown.length;

  function go(i) {
    setCurrent(wrap(i));
    for (const near of [wrap(i + 1), wrap(i - 1)]) new Image().src = `/images/${shown[near].file}`;
  }

  function open(i) {
    go(i);
    viewer.current.showModal();
    document.documentElement.style.overflow = "hidden";
  }

  function closed() {
    document.documentElement.style.overflow = "";
    // Return to the photograph last looked at, not the one first opened.
    grid.current.children[current].focus();
  }

  function onKeyDown(e) {
    if (e.key === "ArrowLeft") go(current - 1);
    if (e.key === "ArrowRight") go(current + 1);
  }

  function onTouchEnd(e) {
    if (startX.current === null || (window.visualViewport?.scale ?? 1) > 1.01) return;
    const moved = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(moved) > 50) go(current + (moved < 0 ? 1 : -1));
    startX.current = null;
  }

  return (
    <>
      <div className="bar">
        <h2 id="work-title">Photographs</h2>
        <div id="filters" role="group" aria-label="Show photographs of">
          {SERIES.map((s) => (
            <button key={s} type="button" aria-pressed={s === series} onClick={() => filter(s)}>{s || "All"}</button>
          ))}
        </div>
      </div>
      <div id="grid" ref={grid}>
        {sizes.map((size, i) => {
          const p = shown[i];
          return (
            <button key={p.file} type="button" style={size} onClick={() => open(i)}>
              <img
                loading="lazy"
                alt={p.alt}
                sizes={`${Math.ceil(size.width)}px`}
                srcSet={p.small ? `/images/small/${p.file} 1100w, /images/${p.file} ${p.w}w` : undefined}
                src={`/images/${p.file}`}
              />
              <span>{p.title}</span>
            </button>
          );
        })}
      </div>
      <p id="count" className="sr" role="status">{status}</p>

      <dialog id="viewer" aria-label="Photograph viewer" ref={viewer} onClose={closed} onKeyDown={onKeyDown}>
        <img
          src={photo && `/images/${photo.file}`}
          alt={photo?.alt ?? ""}
          onTouchStart={(e) => { startX.current = e.touches.length === 1 ? e.touches[0].clientX : null; }}
          onTouchEnd={onTouchEnd}
        />
        <div className="cap">
          <p><strong>{photo?.title}</strong> <span id="v-note">{photo?.note}</span></p>
          <span id="v-pos">{photo && `${current + 1} of ${shown.length}`}</span>
          <button aria-label="Previous photograph" onClick={() => go(current - 1)}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button aria-label="Next photograph" onClick={() => go(current + 1)}><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
          <button aria-label="Close" onClick={() => viewer.current.close()}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        </div>
      </dialog>
    </>
  );
}
