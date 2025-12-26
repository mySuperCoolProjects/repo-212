const mouse = { x: 0, y: 0 };

const updateMouse = e => {
  const p = e.touches?.[0] ?? e;
  mouse.x = p.clientX ?? p.pageX ?? 0;
  mouse.y = p.clientY ?? p.pageY ?? 0;
};

['mousemove', 'touchmove'].forEach(e =>
  addEventListener(e, updateMouse, { passive: true })
);

const distance = (x, y) => Math.hypot(mouse.x - x, mouse.y - y);

const waves = [...document.querySelectorAll('.wave')];
const img = 'assets/img.png';

waves.forEach((wave, i) => {
  const side = wave.querySelector('.side');
  const row = (i / 10) | 0;
  const col = i % 10;
  Object.assign(side.style, {
    backgroundImage: `url(${img})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: '300px',
    backgroundPosition: `${-col * 30}px ${-row * 30}px`
  });
});

const render = () => {
  waves.forEach(wave => {
    const { x, y, width, height } = wave.getBoundingClientRect();
    const z = 80 - distance(x + width / 2, y + height / 2) / 2;
    wave.style.transform = `translateZ(${z}px)`;
  });
  requestAnimationFrame(render);
};

render();
