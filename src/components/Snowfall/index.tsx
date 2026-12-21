import "./Snowfall.css";

interface Snowflake {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  symbol: string;
}

const SYMBOLS = ["❄", "❅", "❆"];

/**
 * Deterministic snowflake layout so server and client markup match.
 */
function buildSnowflakes(count: number): Snowflake[] {
  return Array.from({ length: count }, (_, index) => {
    const seed = index + 1;
    return {
      id: seed,
      left: (seed * 37) % 100,
      size: 0.55 + (((seed * 17) % 10) / 10) * 0.85,
      duration: 12 + ((seed * 13) % 14),
      delay: -((seed * 7) % 20),
      drift: ((seed * 11) % 12) - 6,
      opacity: 0.3 + ((seed * 5) % 7) / 20,
      symbol: SYMBOLS[index % SYMBOLS.length],
    };
  });
}

export default function Snowfall({ count = 36 }: { count?: number }) {
  const flakes = buildSnowflakes(count);

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={
            {
              left: `${flake.left}%`,
              fontSize: `${flake.size}rem`,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--snow-drift": `${flake.drift}vw`,
              "--snow-opacity": flake.opacity,
            } as React.CSSProperties
          }
        >
          {flake.symbol}
        </span>
      ))}
    </div>
  );
}
