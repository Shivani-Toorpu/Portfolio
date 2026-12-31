type Context = CanvasRenderingContext2D;

// Bake the diffraction pattern once. Only the largest stars use the sprite.
export function starLight() {
  const light = document.createElement('canvas');
  light.width = light.height = 96;
  const ctx = light.getContext('2d')!;
  const glow = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
  glow.addColorStop(0, '#fff');
  glow.addColorStop(0.08, '#dceeffda');
  glow.addColorStop(0.21, '#95bdff56');
  glow.addColorStop(0.5, '#6575ed19');
  glow.addColorStop(1, '#4856ff00');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 96, 96);
  ctx.translate(48, 48);
  ctx.fillStyle = '#ebfaffda';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-2, 0);
    ctx.lineTo(0, i % 2 ? 25 : 41);
    ctx.lineTo(2, 0);
    ctx.fill();
    ctx.rotate(Math.PI / 2);
  }
  return light;
}

export function drawComet(
  ctx: Context,
  light: HTMLCanvasElement,
  x: number,
  y: number,
  angle: number,
  length: number,
  time: number,
  opacity: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = opacity;
  const tail = ctx.createLinearGradient(0, 0, length, 0);
  tail.addColorStop(0, '#f7fdff');
  tail.addColorStop(0.16, '#88d7ff95');
  tail.addColorStop(0.58, '#9683ff39');
  tail.addColorStop(1, '#5946ff00');
  ctx.fillStyle = tail;
  for (const spread of [0.012, 0.045, 0.105]) {
    ctx.globalAlpha = opacity * (spread < 0.02 ? 0.92 : 0.19);
    ctx.beginPath();
    ctx.moveTo(0, -1.6);
    ctx.quadraticCurveTo(length * 0.55, -1.2, length, -length * spread * 0.58);
    ctx.lineTo(length, length * spread);
    ctx.quadraticCurveTo(length * 0.36, 1.4, 0, 1.6);
    ctx.fill();
  }
  for (let i = 0; i < 22; i++) {
    const age = (i * 0.618 + time * (0.00036 + i * 0.000009)) % 1;
    ctx.globalAlpha = opacity * (1 - age) ** 2;
    ctx.fillRect(
      age * length,
      Math.sin(i * 51.7) * age * length * 0.065,
      1.4 + age * 2,
      0.9
    );
  }
  ctx.globalAlpha = opacity;
  ctx.drawImage(light, -24, -24, 48, 48);
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(0, 0, 2.2, 0, 2 * Math.PI);
  ctx.fill();
  ctx.restore();
}
