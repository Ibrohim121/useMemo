import React, { useState, useMemo } from 'react';

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

function App() {
  const [number, setNumber] = useState(10);
  const [otherState, setOtherState] = useState(false);

  const fibValue = useMemo(() => {
    console.log('Fibonacci hisoblanmoqda...');
    return fibonacci(number);
  }, [number]);

  return (
    <div>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(parseInt(e.target.value))}
      />
      <p>qiymat:  {fibValue}</p>
      <button onClick={() => setOtherState(!otherState)}>
        Boshqa state ozgartirish
      </button>
    </div>
  );
}

export default App;
