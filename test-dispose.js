import { JSDOM } from 'jsdom';
const dom = new JSDOM(`<!DOCTYPE html><div id="root"></div>`);
global.window = dom.window;
global.document = dom.window.document;

import('fabric').then(async (fabric) => {
  const container = document.getElementById('root');
  const canvasEl = document.createElement('canvas');
  container.appendChild(canvasEl);
  
  const canvas = new fabric.Canvas(canvasEl);
  
  // Start dispose
  const p = canvas.dispose();
  
  // Immediately destroy DOM
  container.innerHTML = '';
  
  try {
    await p;
    console.log("Dispose succeeded even after DOM removal!");
  } catch(e) {
    console.log("Dispose failed:", e);
  }
});
