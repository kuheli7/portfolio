import Image from "next/image";
import { useLayoutEffect, useRef, type RefObject } from "react";
import { createWalk } from "./aboutMotion";
import { routes } from "./aboutRoute";

const poses = [
  ["read", 486, 594], ["look", 417, 607], ["down", 503, 562],
  ["lead", 570, 505], ["follow", 570, 489], ["plant", 570, 480], ["climb", 570, 486],
] as const;

type RideProps = {
  rideRef: RefObject<ReturnType<typeof createWalk> | null>;
  onStop: (index: number) => void;
};

// Cover the painted dots at the reading window with stone from the same theme.
function Stone({ x, y, w, h, dx = 0, dy = 0, mask }: {
  x: number; y: number; w: number; h: number; dx?: number; dy?: number; mask: string;
}) {
  return <i className="tower-stone" style={{
    left: `${100 * x / 1254}%`, top: `${100 * y / 2338}%`,
    width: `${100 * w / 1254}%`, height: `${100 * h / 2338}%`,
    backgroundSize: `${125400 / w}% ${233800 / h}%`,
    backgroundPosition: `${100 * (x + dx) / (1254 - w)}% ${100 * (y + dy) / (2338 - h)}%`,
    maskImage: mask,
  }} />;
}

export function AboutWalk({ rideRef, onStop }: RideProps) {
  const stage = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const motion = createWalk(stage.current!, onStop);
    rideRef.current = motion;
    return () => {
      motion.dispose();
      rideRef.current = null;
    };
  }, [rideRef, onStop]);

  return (
    <div className="about-walk" ref={stage} aria-hidden="true">
      <div className="tower">
        <div className="tower-paint">
          <Stone x={757} y={542} w={16} h={19} dy={26}
            mask="linear-gradient(transparent, black 28% 67%, transparent)" />
          <i className="shelf-spark" />
          <i className="shelf-spark" />
          <i className="shelf-spark" />
          <i className="shelf-spark" />
          <svg className="gold-route" viewBox="0 0 1254 2338">
            <defs>
              {/* Keep the upper masonry clear. Below the ledge the sparkles
                  follow the original painted dots across the wall to the door. */}
              <clipPath id="tower-sky">
                <path id="sky-outline" d="
                  M0 0 H757 V600 L808 650 V750 L753 835 L764 872 V949
                  L749 933 L751 924 L642 865 Q626 864 622 891 L611 972
                  L596 1115 L802 1239 V1409 Q755 1425 731 1459
                  L707 1505 L717 1533 V1740 L706 1753 L720 1794
                  Q772 1804 782 1840 V1940 H1020 V2338 H0 Z
                  M1254 0 H1070 V974 L1062 999 V1074 L1072 1086 V1115
                  L1051 1133 Q986 1141 983 1194 L981 1205 V1409
                  L1071 1506 L1059 1526 V1740 L1072 1760 V2338 H1254 Z" />
              </clipPath>
              <clipPath id="trail-sky" clipPathUnits="objectBoundingBox">
                <use href="#sky-outline" transform={`scale(${1 / 1254} ${1 / 2338})`} />
              </clipPath>
            </defs>
            <g clipPath="url(#tower-sky)">
              {routes.map(({ gaps }, i) => <path key={i} d={gaps} />)}
            </g>
          </svg>
        </div>
      </div>
      <div className="tower-far" />
      <div className="tower-near" />
      <div className="walk-cast">
        <div className="ride-trail">
          {Array.from({ length: 14 }, (_, i) => <i key={i} />)}
        </div>
        <div className="ride-cloud" />
        <div className="walk-actor">
          {poses.map(([pose, width, height]) => (
            <div key={pose} data-pose={pose}>
              <Image src={`/art/walk/${pose}.webp`} alt="" loading="eager" unoptimized width={width} height={height} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
