const ridges = [
  [225, 245, 260, 290, 290, 265, 244, 270, 236, 228, 175, 200, 164, 215, 188],
  [268, 275, 290, 321, 306, 309, 280, 310, 325, 270, 260, 230, 247, 210, 232],
  [319, 324, 334, 385, 364, 362, 347, 370, 350, 319, 290, 310, 275, 264, 230],
  [370, 360, 390, 420, 406, 388, 420, 400, 387, 369, 330, 346, 325, 310, 277],
  [480, 450, 435, 452, 480, 490, 475, 461, 436, 416, 396, 366, 375, 342, 313],
  [520, 500, 487, 500, 541, 554, 536, 504, 490, 470, 443, 451, 411, 381, 363],
  [600, 555, 530, 540, 574, 594, 590, 575, 556, 521, 520, 500, 484, 452, 418],
];
const colors = [
  "#d8d9c1",
  "#becbb3",
  "#97b3a1",
  "#759b8e",
  "#477e74",
  "#286058",
  "#123e39",
];
function ridge(points: number[], i: number) {
  let seed = i + 1;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let path = "M0 620",
    trees = [];
  for (let x = 0; x < 980; x += 2) {
    const k = Math.floor(x / 70);
    const y =
      points[k] +
      ((points[k + 1] - points[k]) * (x % 70)) / 70 +
      3 * Math.sin(x / 9 + i) +
      2 * Math.sin(x / 4) +
      random() * 5;
    path += " L" + x + " " + Math.round(y);
    if (i > 2 && random() < 0.64) {
      const h = (i - 2) ** 2 * (0.35 + random() * 2.2);
      trees.push(
        <use
          key={x}
          href="#pine"
          transform={`translate(${x} ${y + 6}) scale(${h / 40})`}
        />,
      );
    }
  }
  return (
    <g key={i} fill={colors[i]}>
      <path d={path + " V620Z"} />
      {trees}
    </g>
  );
}
const mountains = ridges.map(ridge);
export function Landscape() {
  return (
    <svg
      className="art"
      viewBox="0 0 980 600"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <path
          id="pine"
          d="M0 -42L-4 -29L-2 -30L-7 -20L-4 -21L-9 -11L-5 -13L-11 -2L-1 -4V2H1V-4L11 -2L5 -13L9 -11L4 -21L7 -20L2 -30L4 -29Z"
        />
        <filter id="grain">
          <feTurbulence
            baseFrequency=".55"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#e4ebe2" />
          <stop offset=".5" stopColor="#fff3d9" />
        </linearGradient>
      </defs>
      <rect width="980" height="600" fill="url(#sky)" />
      {Array.from({ length: 32 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${i * 12} ${i * 6})`}
          d="M430 -230Q280 -65 516 -30T776 80T985 126"
          stroke="#527565"
          strokeOpacity=".18"
          fill="none"
        />
      ))}
      <circle cx="618" cy="212" r="86" fill="#efab65" />
      {mountains}
      <g stroke="#214940" fill="none" strokeWidth="2">
        {["445 142", "493 118", "477 161", "532 147", "423 184"].map((p, i) => (
          <path
            key={p}
            transform={"translate(" + p + ") scale(" + (1 - i * 0.12) + ")"}
            d="M0 0Q10 0 15 7Q19 -2 31 -5"
          />
        ))}
      </g>
      <path
        fill="#dce5d9"
        d="M280 418Q700 387 490 433Q318 470 458 482Q615 501 300 579L0 600Q590 500 423 491Q244 466 482 429Q650 395 280 418"
      />
      <rect width="980" height="600" filter="url(#grain)" opacity=".16" />
    </svg>
  );
}
