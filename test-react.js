import React, { useEffect } from 'react';
import { renderToString } from 'react-dom/server';

function App() {
  useEffect(() => {
    return () => Promise.resolve();
  });
  return <div>Hello</div>;
}
console.log(renderToString(<App />));
