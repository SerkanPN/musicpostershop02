import { JSDOM } from 'jsdom';
const dom = new JSDOM(`<!DOCTYPE html><div id="root"></div>`);
global.window = dom.window;
global.document = dom.window.document;

import('fabric').then(async (fabric) => {
  try {
    const container = document.getElementById('root');
    container.innerHTML = '';
    const canvasEl = document.createElement('canvas');
    canvasEl.width = 400;
    canvasEl.height = 600;
    container.appendChild(canvasEl);
    
    console.log("Before init, root html:", container.innerHTML);
    const canvas = new fabric.Canvas(canvasEl, { width: 400, height: 600, backgroundColor: '#f0f0f0' });
    console.log("After init, root html:", container.innerHTML);
    
    await canvas.dispose();
    console.log("After dispose, root html:", container.innerHTML);
    
    // Now simulate React StrictMode double init issue:
    console.log("--- Simulating Strict Mode ---");
    const cEl1 = document.createElement('canvas');
    container.appendChild(cEl1);
    const f1 = new fabric.Canvas(cEl1);
    
    // React unmounts (starts dispose async)
    const disposePromise = f1.dispose();
    
    // React remounts
    container.innerHTML = ''; // This removes the wrapper
    const cEl2 = document.createElement('canvas');
    container.appendChild(cEl2);
    const f2 = new fabric.Canvas(cEl2);
    
    await disposePromise; // does it throw?
    console.log("After strict mode test, root html:", container.innerHTML);
  } catch (e) {
    console.error("Caught error:", e);
  }
});
