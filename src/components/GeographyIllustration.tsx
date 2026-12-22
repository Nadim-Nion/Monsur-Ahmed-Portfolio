import { Compass, Layers3 } from "lucide-react";

const markers = [
  { x: 125, y: 110 },
  { x: 320, y: 95 },
  { x: 245, y: 185 },
  { x: 145, y: 245 },
  { x: 355, y: 260 },
];

export const GeographyIllustration = () => {
  return (
    <div className="geo-illustration" aria-hidden="true">
      {/* Coordinate grid */}
      <div className="geo-grid" />

      {/* Topographic illustration */}
      <svg
        viewBox="0 0 480 360"
        className="geo-map"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Topographic contour lines */}
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.45"
        >
          {Array.from({ length: 15 }, (_, index) => {
            const scale = 0.25 + index * 0.085;

            return (
              <path
                key={index}
                transform={`
                  translate(240 180)
                  scale(${scale})
                  translate(-240 -180)
                `}
                d="
                  M 95 165
                  C 80 105, 145 45, 220 65
                  C 290 20, 375 65, 385 125
                  C 440 170, 390 235, 325 250
                  C 275 305, 175 300, 145 255
                  C 75 245, 55 205, 95 165
                  Z
                "
              />
            );
          })}
        </g>

        {/* Secondary contour lines */}
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.3"
        >
          {Array.from({ length: 8 }, (_, index) => (
            <ellipse
              key={index}
              cx="400"
              cy="45"
              rx={20 + index * 14}
              ry={12 + index * 10}
              transform="rotate(-25 400 45)"
            />
          ))}
        </g>

        {/* Connecting research locations */}
        <path
          d="M125 110 L320 95 L245 185 L145 245 L355 260"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="5 7"
          className="geo-route"
        />

        {/* Animated location markers */}
        {markers.map(({ x, y }, index) => (
          <g
            key={`${x}-${y}`}
            transform={`translate(${x} ${y})`}
          >
            <circle
              r="13"
              fill="currentColor"
              opacity="0.15"
              className="geo-pulse"
              style={{
                animationDelay: `${index * 0.6}s`,
              }}
            />

            <circle
              r="6"
              fill="currentColor"
              stroke="white"
              strokeWidth="2"
            />
          </g>
        ))}
      </svg>

      {/* Compass */}
      <div className="geo-compass">
        <Compass size={30} strokeWidth={1.4} />
      </div>

      {/* Illustration label */}
      <div className="geo-caption">
        <Layers3 size={20} strokeWidth={1.6} />

        <div>
          <strong>GIS & Remote Sensing</strong>
          <small>Geography & Environment</small>
        </div>
      </div>
    </div>
  );
};