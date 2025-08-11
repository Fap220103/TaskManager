import React, { useState } from 'react';
import { useRef } from 'react';

function About() {
const countRef = useRef(0); // không gây re-render
  const [renderCount, setRenderCount] = useState(0);

  const increase = () => {
    countRef.current++;
    console.log('Giá trị:', countRef.current);
  };

  return (
    <div>
      <p>Số lần render: {renderCount}</p>
      <button onClick={() => setRenderCount(renderCount + 1)}>Render lại</button>
      <button onClick={increase}>Tăng countRef</button>
    </div>
  );
}

export default About;