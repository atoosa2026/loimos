import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
const c = document.createElement('canvas');
c.width = 64;
c.height = 64;
const ctx = c.getContext('2d');
if (ctx) {
  ctx.fillStyle = '#1D3B2F';
  ctx.beginPath();
  ctx.roundRect(0, 0, 64, 64, 16);
  ctx.fill();
  ctx.strokeStyle = '#C85A28';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#C85A28';
  ctx.beginPath();
  ctx.arc(45, 19, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#FAF7F2';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(13, 33);
  ctx.lineTo(30, 20);
  ctx.lineTo(47, 33);
  ctx.moveTo(18, 30);
  ctx.lineTo(18, 44);
  ctx.lineTo(42, 44);
  ctx.lineTo(42, 30);
  ctx.stroke();

  ctx.fillStyle = '#C85A28';
  ctx.fillRect(27, 34, 6, 10);

  ctx.strokeStyle = '#89B4C4';
  ctx.beginPath();
  ctx.moveTo(11, 51);
  ctx.quadraticCurveTo(21, 47, 32, 51);
  ctx.quadraticCurveTo(43, 55, 53, 51);
  ctx.stroke();

  let link = document.querySelector("link[rel~='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.type = 'image/png';
  link.href = c.toDataURL('image/png');
}