"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { SHOP, type Area } from "./cairo";
import { type Camera, cameraOf, RADIUS } from "./camera";
import { type Point, roadOf } from "./road";

/** One picture of the film. */
export interface Roll {
  /** The area that the orange belongs to. It is still the old one while the old orange goes away. */
  area: Area;
  camera: Camera;
  orange: Point;
  /** In degrees. */
  turn: number;
  /** 0 is not there, 1 is full size. */
  size: number;
  /** How much of the road is behind the orange, 0 to 1. */
  gone: number;
  arrived: boolean;
}

const CAMERA = 1000, LEAVE = 220, GROW = 260;

const atTheDoor = (area: Area): Roll => ({ area, camera: cameraOf(area), orange: area, turn: 0, size: 1, gone: 1, arrived: true });
const atTheShop = (area: Area): Roll => ({ ...atTheDoor(area), orange: SHOP, gone: 0, arrived: false });

const part = (time: number, from: number, long: number) => Math.min(Math.max((time - from) / long, 0), 1);
const soft = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
/** Starts slowly, like something heavy, and rolls out at the end. */
const rolling = (t: number) => (t < 0.35 ? (t / 0.35) ** 2 * 0.3 : 0.3 + 0.7 * (1 - (1 - (t - 0.35) / 0.65) ** 2.4));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function between(a: Camera, b: Camera, t: number): Camera {
  return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), zoom: a.zoom * (b.zoom / a.zoom) ** t };
}

/** What you see `time` milliseconds after the choice. `from` is what was on screen then, `last` is the picture before this one. */
function pictureAt(time: number, area: Area, from: Roll, last: Roll): Roll {
  const target = cameraOf(area), road = roadOf(area);
  const camera = between(from.camera, target, soft(part(time, 0, CAMERA)));
  const leave = from.size > 0 && from.gone > 0 ? LEAVE : 0;
  if (time < leave) return { ...from, camera, size: from.size * (1 - part(time, 0, leave) ** 2), arrived: false };

  const long = Math.min(900 + road.length * target.zoom * 9, 2200);
  const run = part(time, leave + GROW / 2, long), gone = rolling(run);
  const before = last.gone < gone ? last.gone : 0;
  // A wheel turns once for each time its edge fits in the way it went
  const turned = (((gone - before) * road.length * camera.zoom) / RADIUS) * (180 / Math.PI) * (area.x < SHOP.x ? -1 : 1);
  return { area, camera, orange: road.at(gone), turn: last.turn + turned, size: leave ? part(time, leave, GROW) : 1, gone, arrived: run === 1 && time >= CAMERA };
}

/** The orange rolls from the shop to the area each time the area changes, and once when you first see the map. */
export function useRoll(area: Area, map: RefObject<HTMLElement | null>): Roll {
  const [roll, setRoll] = useState(() => atTheDoor(area));
  const last = useRef(roll);
  const seen = useRef(false);

  useEffect(() => {
    let frame = 0;
    const show = (next: Roll) => { last.current = next; setRoll(next); };
    const start = () => {
      seen.current = true;
      const from = last.current;
      let begin: number | undefined;
      const step = (now: number) => {
        begin ??= now;
        show(pictureAt(now - begin, area, from, last.current));
        if (!last.current.arrived) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame = requestAnimationFrame(() => show(atTheDoor(area)));
      return () => cancelAnimationFrame(frame);
    }
    if (seen.current) {
      start();
      return () => cancelAnimationFrame(frame);
    }
    const watch = new IntersectionObserver(([{ isIntersecting }]) => {
      if (isIntersecting) { watch.disconnect(); start(); }
      else if (last.current.arrived || last.current.area !== area) show(atTheShop(area));
    }, { threshold: 0.35 });
    watch.observe(map.current!);
    return () => { watch.disconnect(); cancelAnimationFrame(frame); };
  }, [area, map]);

  return roll;
}
