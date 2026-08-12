"use client";

import { useState } from "react";

export default function Home() {
  const [number, setNumber] = useState(100);

  function handleAdd() {
    setNumber(number + 1);
  }

  function handleSubtract() {
    setNumber(number - 1);
  }

  function handleReset() {
    setNumber(100);
  }

  return (
    <div>
      <button onClick={handleSubtract}>-</button>
      <p>{number}</p>
      <button onClick={handleAdd}>+</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}