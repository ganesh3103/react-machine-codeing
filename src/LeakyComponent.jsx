import React, { useState } from 'react';

function LeakyComponent() {
  React.useEffect(() => {
    const interval = setInterval(() => {
      console.log('Leaky interval still running...');
    }, 1000);

    // ❌ Forgot to clear the interval → Memory leak!

    return () => {
      // 🔒 This is missing:
      // clearInterval(interval);
    };
  }, []);

  return <h2>I’m a leaky component 👻</h2>;
}
export default LeakyComponent