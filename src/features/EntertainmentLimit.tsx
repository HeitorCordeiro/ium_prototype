import React, { useState } from "react";
export default function EntertainmentLimit({ maxTime }: { maxTime: number }) {
  const [timeLeft, setTimeLeft] = useState(maxTime);

  function consumirMinuto() {
    setTimeLeft((t) => Math.max(0, t - 1));
  }

  return (
    <div>
      <span>Tempo restante: {timeLeft} min</span>
      <button onClick={consumirMinuto} disabled={timeLeft <= 0}>Consumir 1 min</button>
      {timeLeft <= 0 && <div>Limite diário atingido!</div>}
    </div>
  );
}