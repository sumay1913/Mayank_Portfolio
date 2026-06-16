import React, { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

const CountUp = ({ to, duration = 1.5, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    const target = parseFloat(to);
    if (isNaN(target)) return;

    const isDecimal = to.toString().includes('.');
    const startTime = performance.now();

    const animateCount = (now) => {
      const elapsed = (now - startTime) / 1000; // in seconds
      const progress = Math.min(elapsed / duration, 1);

      // Ease out quad formula
      const easeProgress = progress * (2 - progress);
      const currentValue = target * easeProgress;

      if (isDecimal) {
        setCount(parseFloat(currentValue.toFixed(2)));
      } else {
        setCount(Math.floor(currentValue));
      }

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isInView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
};

export default CountUp;
