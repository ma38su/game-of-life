import React from 'react';
import { createRoot } from 'react-dom/client';
import { GameOfLife } from './components/GameOfLife';
import './index.css';

type Query = {
  [key: string] : string;
};

const queries = window.location.search.slice(1).split('&').reduce((o, kv) => {
  const [key, val] = kv.split('=');
  o[key] = val;
  return o;
}, {} as Query);

const width = parseInt(queries['width'] ?? '100');
const height = parseInt(queries['height'] ?? '100');
const rate = parseFloat(queries['rate'] ?? '0.1');

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <h1>Game of Life</h1>
    <GameOfLife width={width} height={height} rate={rate} />
  </React.StrictMode>
);
