"use client";

import { useEffect, useState } from "react";
import { useCountdown } from "@/hooks/use-countdown";
import { GoldDivider } from "./ornaments";
import styles from "./kamal-bagh.module.css";

export function Countdown({ target }: { target: string }) {
  const { days, hours, minutes, seconds } = useCountdown(target);
  const [hasArrived, setHasArrived] = useState(false);
  const isZero = days + hours + minutes + seconds === 0;

  useEffect(() => {
    setHasArrived(isZero && Date.now() >= new Date(target).getTime());
  }, [isZero, target]);

  if (hasArrived) {
    return (
      <>
        <h2 className={styles.heading}>The celebration has begun</h2>
        <GoldDivider className={styles.divider} />
        <p className={styles.copy}>Thank you for sharing this day with us.</p>
      </>
    );
  }

  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <>
      <h2 className={styles.heading}>The countdown begins</h2>
      <GoldDivider className={styles.divider} />
      <dl className={styles.countdown} role="timer" aria-label="Time until the wedding" aria-live="off">
        {units.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{String(value).padStart(2, "0")}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
