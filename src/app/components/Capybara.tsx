"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "@/app/style/modules/components/Capybara.module.css";

type Action = (signal: AbortSignal) => Promise<void>;

// TODO: AI generated this shit cuz wanted to ship now and was lazy, maybe i figure it out in the future to maintain no AI superiority complex

export default function Capybara() {
  const capyRef = useRef<HTMLImageElement | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const movementRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [curImgSrc, setCurImgSrc] = useState("/img/gif/capy/idle.gif");

  const actionGifs = {
    idle: "/img/gif/capy/idle.gif",
    walk: "/img/gif/capy/walk-forwards.gif",
  };

  const wait = (ms: number, signal: AbortSignal) =>
    new Promise<void>((resolve) => {
      if (signal.aborted) {
        resolve();
        return;
      }

      const timeout = setTimeout(resolve, ms);
      signal.addEventListener(
        "abort",
        () => {
          clearTimeout(timeout);
          resolve();
        },
        { once: true }
      );
    });

  const walk = useCallback(
    (direction: -1 | 1, durationMs: number, signal: AbortSignal) =>
      new Promise<void>((resolve) => {
        const img = capyRef.current;
        if (!img || signal.aborted) {
          resolve();
          return;
        }

        img.style.transform = `scaleX(${direction})`;
        setCurImgSrc(actionGifs.walk);

        movementRef.current = setInterval(() => {
          const currentImg = capyRef.current;
          if (!currentImg) return;

          const currentPos = Number.parseFloat(currentImg.style.left) || 0;
          const maxPos = window.innerWidth - currentImg.offsetWidth;
          const nextPos = currentPos + direction * 2;

          currentImg.style.left = `${Math.max(0, Math.min(maxPos, nextPos))}px`;
        }, 50);

        const finish = () => {
          if (movementRef.current) {
            clearInterval(movementRef.current);
            movementRef.current = null;
          }
          signal.removeEventListener("abort", finish);
          setCurImgSrc(actionGifs.idle);
          resolve();
        };

        const timeout = setTimeout(finish, durationMs);

        signal.addEventListener(
          "abort",
          () => {
            clearTimeout(timeout);
            finish();
          },
          { once: true }
        );
      }),
    []
  );

  useEffect(() => {
    const controller = new AbortController();

    if (capyRef.current) {
      capyRef.current.style.left = `${Math.max(
        0,
        window.innerWidth / 2 - 48
      )}px`;
    }

    const scheduleNext = async () => {
      // Random idle pause: 1–6 seconds.
      const pauseMs = 1000 + Math.random() * 5000;
      await wait(pauseMs, controller.signal);
      if (controller.signal.aborted) return;

      // Some turns are just more idle time.
      if (Math.random() < 0.4) {
        scheduleNext();
        return;
      }

      const direction: -1 | 1 = Math.random() < 0.5 ? -1 : 1;
      await walk(direction, 1500 + Math.random() * 2000, controller.signal);

      if (!controller.signal.aborted) {
        scheduleNext();
      }
    };

    scheduleNext();

    return () => {
      controller.abort();

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (movementRef.current) {
        clearInterval(movementRef.current);
      }
    };
  }, [walk]);

  return (
    <div className={styles.main}>
      <img
        ref={capyRef}
        className="capy"
        src={curImgSrc}
        style={{ left: "0px" }}
        alt="Capybara"
      />
    </div>
  );
}
