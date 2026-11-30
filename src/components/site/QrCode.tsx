// Decorative QR-style graphic pointing to the app download; replace with a real QR image when store links are final.
export function QrCode() {
  const n = 21;
  const cells: [number, number][] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const finder = (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
    if (finder) continue;
    if (((x * 7 + y * 13 + x * y) % 5) < 2) cells.push([x, y]);
  }
  const finder = (ox: number, oy: number) => (
    <g key={`${ox}-${oy}`}>
      <rect x={ox} y={oy} width="7" height="7" className="fill-midnight" />
      <rect x={ox + 1} y={oy + 1} width="5" height="5" className="fill-card" />
      <rect x={ox + 2} y={oy + 2} width="3" height="3" className="fill-midnight" />
    </g>
  );
  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} className="size-full" role="img" aria-label="Scan to download the Alpha Wolf Goals app">
      <rect x="-1" y="-1" width={n + 2} height={n + 2} className="fill-card" />
      {cells.map(([x, y]) => <rect key={`${x}.${y}`} x={x} y={y} width="1" height="1" className="fill-midnight" />)}
      {finder(0, 0)}{finder(n - 7, 0)}{finder(0, n - 7)}
    </svg>
  );
}
