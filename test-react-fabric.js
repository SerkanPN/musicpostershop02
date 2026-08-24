import React, { useRef, useEffect } from 'react';
import { renderToString } from 'react-dom/server';
import { JSDOM } from 'jsdom';

// JSDOM setup
const dom = new JSDOM(`<!DOCTYPE html><div id="root"></div>`);
global.window = dom.window;
global.document = dom.window.document;
global.navigator = dom.window.navigator;

import('fabric').then(async (fabric) => {
  // Let's mock a simple component
  console.log("Mocking component...");
});
