"use client";

import { useEffect, useState } from "react";
import { useCountdown } from "@/hooks/use-countdown";
import styles from "./jardin-eternel.module.css";

export function WeddingCountdown({ target }: { target: string }) {
  const { days, hours, minutes, seconds } = useCountdown(target);
  const [hasArrived, setHasArrived] = useState(false);
  const isZero = days + hours + minutes + seconds === 0;

  useEffect(() => {
    setHasArrived(isZero && Date.now() >= new Date(target).getTime());
  }, [isZero, target]);

  if (hasArrived) {
    return (
      <div>
        <h2 className={styles.heading}>The day has bloomed</h2>
        <p className={styles.copy}>
          Our celebration has begun. Thank you for sharing it with us.
        </p>
      </div>
    );
  }

  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <div>
      <h2 className={styles.heading}>Until we say &ldquo;I do&rdquo;</h2>
      <dl className={styles.countdown} role="timer" aria-label="Time until the wedding" aria-live="off">
        {units.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{String(value).padStart(2, "0")}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
