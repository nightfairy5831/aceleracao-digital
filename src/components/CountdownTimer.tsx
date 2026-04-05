"use client";

import { useEffect, useState } from "react";

interface CountdownTimerProps {
  targetDate?: Date;
  durationHours?: number;
  label?: string;
}

export default function CountdownTimer({
  targetDate,
  durationHours = 24,
  label = "Esta oferta expira em:",
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const target = targetDate || new Date(Date.now() + durationHours * 3600000);

    const updateTimer = () => {
      const now = new Date().getTime();
      const timeRemaining = target.getTime() - now;

      if (timeRemaining > 0) {
        setTimeLeft({
          hours: Math.floor((timeRemaining / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((timeRemaining / (1000 * 60)) % 60),
          seconds: Math.floor((timeRemaining / 1000) % 60),
        });
      } else {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [targetDate, durationHours]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="text-center">
      <p className="text-sm text-gray-600 mb-4">{label}</p>
      <div className="flex justify-center gap-2 mb-6">
        {[
          { value: timeLeft.hours, label: "Horas" },
          { value: timeLeft.minutes, label: "Minutos" },
          { value: timeLeft.seconds, label: "Segundos" },
        ].map((item, index) => (
          <div key={index} className="text-center">
            <div className="bg-gradient-primary text-white rounded-lg py-3 px-4 min-w-20">
              <p className="text-2xl font-bold">
                {String(item.value).padStart(2, "0")}
              </p>
            </div>
            <p className="text-xs text-gray-500 mt-2">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
