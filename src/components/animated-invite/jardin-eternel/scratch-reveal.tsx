"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { DateParts } from "./invite-content";
import styles from "./jardin-eternel.module.css";

const SIZE = 320;
const RESOLUTION = 2;
const BRUSH = 46;
const GRID = 14;
const REVEAL_RATIO = 0.5;

function petalRadius(angle: number) {
  return 118 + 36 * Math.abs(Math.cos(2.5 * (angle + Math.PI / 2))) ** 0.75;
}

const BLOSSOM_PATH = `M${Array.from({ length: 180 }, (_, index) => {
  const angle = (index / 180) * Math.PI * 2;
  const radius = petalRadius(angle);
  const x = SIZE / 2 + Math.cos(angle) * radius;
  const y = SIZE / 2 + Math.sin(angle) * radius;
  return `${x.toFixed(1)} ${y.toFixed(1)}`;
}).join("L")}Z`;

const CELL = SIZE / GRID;
const BLOSSOM_CELLS = new Set(
  Array.from({ length: GRID * GRID }, (_, index) => index).filter((index) => {
    const x = ((index % GRID) + 0.5) * CELL - SIZE / 2;
    const y = (Math.floor(index / GRID) + 0.5) * CELL - SIZE / 2;
    return Math.hypot(x, y) < petalRadius(Math.atan2(y, x));
  }),
);

function paintCover(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return false;
  const blossom = new Path2D(BLOSSOM_PATH);
  let seed = 41;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  context.setTransform(RESOLUTION, 0, 0, RESOLUTION, 0, 0);
  context.globalCompositeOperation = "source-over";
  context.clearRect(0, 0, SIZE, SIZE);
  context.save();
  context.clip(blossom);
  context.fillStyle = "#bd8983";
  context.fillRect(0, 0, SIZE, SIZE);
  for (let index = 0; index < 5200; index += 1) {
    context.fillStyle = random() > 0.5 ? "rgba(251,240,232,0.26)" : "rgba(110,62,58,0.2)";
    context.beginPath();
    context.arc(random() * SIZE, random() * SIZE, 0.4 + random() * 0.8, 0, Math.PI * 2);
    context.fill();
  }
  context.strokeStyle = "rgba(251,240,232,0.55)";
  context.lineWidth = 0.9;
  for (let petal = 0; petal < 5; petal += 1) {
    const angle = -Math.PI / 2 + (petal * Math.PI * 2) / 5;
    for (const spread of [-0.17, 0, 0.17]) {
      context.beginPath();
      context.moveTo(SIZE / 2 + Math.cos(angle) * 34, SIZE / 2 + Math.sin(angle) * 34);
      context.quadraticCurveTo(
        SIZE / 2 + Math.cos(angle + spread * 0.5) * 84,
        SIZE / 2 + Math.sin(angle + spread * 0.5) * 84,
        SIZE / 2 + Math.cos(angle + spread) * 128,
        SIZE / 2 + Math.sin(angle + spread) * 128,
      );
      context.stroke();
    }
  }
  context.fillStyle = "#e6cf9f";
  for (let stamen = 0; stamen < 15; stamen += 1) {
    const angle = (stamen * Math.PI * 2) / 15;
    const reach = stamen % 2 === 0 ? 21 : 14;
    context.beginPath();
    context.arc(SIZE / 2 + Math.cos(angle) * reach, SIZE / 2 + Math.sin(angle) * reach, 2.6, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
  return true;
}

interface ScratchRevealProps {
  date: DateParts;
  time: string | null;
}

export function ScratchReveal({ date, time }: ScratchRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const clearedCells = useRef(new Set<number>());
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    if (isRevealed || !canvasRef.current) return;
    clearedCells.current.clear();
    lastPoint.current = null;
    if (!paintCover(canvasRef.current)) setIsRevealed(true);
  }, [isRevealed]);

  function scratch(event: PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const from = lastPoint.current;
    if (!canvas || !context || !from) return;
    const bounds = canvas.getBoundingClientRect();
    const to = {
      x: ((event.clientX - bounds.left) / bounds.width) * SIZE,
      y: ((event.clientY - bounds.top) / bounds.height) * SIZE,
    };

    context.globalCompositeOperation = "destination-out";
    context.lineWidth = BRUSH;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x + 0.01, to.y);
    context.stroke();
    lastPoint.current = to;

    const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / CELL));
    for (let step = 0; step <= steps; step += 1) {
      const x = from.x + ((to.x - from.x) * step) / steps;
      const y = from.y + ((to.y - from.y) * step) / steps;
      for (const cell of BLOSSOM_CELLS) {
        const cellX = ((cell % GRID) + 0.5) * CELL;
        const cellY = (Math.floor(cell / GRID) + 0.5) * CELL;
        if (Math.hypot(cellX - x, cellY - y) < BRUSH / 2) clearedCells.current.add(cell);
      }
    }
    if (clearedCells.current.size / BLOSSOM_CELLS.size >= REVEAL_RATIO) setIsRevealed(true);
  }

  function startScratch(event: PointerEvent<HTMLCanvasElement>) {
    if (event.button !== 0) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);
    lastPoint.current = {
      x: ((event.clientX - bounds.left) / bounds.width) * SIZE,
      y: ((event.clientY - bounds.top) / bounds.height) * SIZE,
    };
    scratch(event);
  }

  function stopScratch() {
    lastPoint.current = null;
  }

  return (
    <div className={styles.scratch}>
      <p className={styles.pill}>Save the date</p>
      <div className={styles.scratchField}>
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true" focusable="false">
          <path d={BLOSSOM_PATH} fill="#fbf8f1" stroke="#c58f89" strokeWidth={1.4} />
          <path
            d={BLOSSOM_PATH}
            fill="none"
            stroke="#ad9367"
            strokeWidth={0.7}
            transform={`translate(${SIZE * 0.03} ${SIZE * 0.03}) scale(0.94)`}
          />
        </svg>
        <p className={styles.scratchDate}>
          <span className={styles.scratchWeekday}>{date.weekday} </span>
          <span className={styles.scratchDay}>{date.day} </span>
          <span className={styles.scratchMonth}>{date.month} </span>
          <span className={styles.scratchYear}>{date.year}</span>
          {time && <span className={styles.scratchTime}> {time}</span>}
        </p>
        <canvas
          ref={canvasRef}
          width={SIZE * RESOLUTION}
          height={SIZE * RESOLUTION}
          className={styles.scratchCanvas}
          data-revealed={isRevealed}
          aria-hidden="true"
          onPointerDown={startScratch}
          onPointerMove={scratch}
          onPointerUp={stopScratch}
          onPointerCancel={stopScratch}
        />
      </div>
      <button
        type="button"
        className={styles.textButton}
        onClick={() => setIsRevealed((current) => !current)}
      >
        {isRevealed ? "Cover the date again" : "Reveal the date"}
      </button>
    </div>
  );
}
