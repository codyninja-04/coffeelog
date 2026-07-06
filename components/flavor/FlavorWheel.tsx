'use client';

import { useMemo, useState } from 'react';
import {
  ALL_LEAVES,
  CATEGORY_ORDER,
  FLAVOR_WHEEL,
  type FlavorLeaf,
} from '@/lib/flavor-wheel/sca-wheel';
import { humanize } from '@/lib/format';

// An interactive SVG rendering of the SCA flavour wheel. The outer ring holds
// every selectable descriptor, sliced proportionally and coloured by family.
// The inner ring labels the eight families. Hovering reveals the descriptor in
// the hub, clicking toggles selection. Colours follow the SCA scheme.

const SIZE = 360;
const C = SIZE / 2;
const INNER_R0 = 58; // inner edge of the family ring
const INNER_R1 = 104; // outer edge of the family ring
const OUTER_R0 = 106; // inner edge of the descriptor ring
const OUTER_R1 = 172; // outer edge of the descriptor ring

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

// Annular sector path between two radii and two angles (degrees, clockwise).
function sectorPath(r0: number, r1: number, a0: number, a1: number) {
  const p0 = polar(C, C, r1, a0);
  const p1 = polar(C, C, r1, a1);
  const p2 = polar(C, C, r0, a1);
  const p3 = polar(C, C, r0, a0);
  const large = a1 - a0 > 180 ? 1 : 0;
  return [
    `M ${p0.x} ${p0.y}`,
    `A ${r1} ${r1} 0 ${large} 1 ${p1.x} ${p1.y}`,
    `L ${p2.x} ${p2.y}`,
    `A ${r0} ${r0} 0 ${large} 0 ${p3.x} ${p3.y}`,
    'Z',
  ].join(' ');
}

interface WheelSegment extends FlavorLeaf {
  a0: number;
  a1: number;
  mid: number;
}

interface CategoryArc {
  category: string;
  color: string;
  a0: number;
  a1: number;
  mid: number;
}

export function FlavorWheel({
  selected,
  onToggle,
}: {
  selected: string[];
  onToggle: (tag: string) => void;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const selectedSet = useMemo(() => new Set(selected), [selected]);

  const { segments, arcs } = useMemo(() => {
    const per = 360 / ALL_LEAVES.length;
    let angle = 0;
    const segs: WheelSegment[] = ALL_LEAVES.map((leaf) => {
      const a0 = angle;
      const a1 = angle + per;
      angle = a1;
      return { ...leaf, a0, a1, mid: (a0 + a1) / 2 };
    });

    const catArcs: CategoryArc[] = CATEGORY_ORDER.map((category) => {
      const of = segs.filter((s) => s.category === category);
      const a0 = of[0].a0;
      const a1 = of[of.length - 1].a1;
      return { category, color: FLAVOR_WHEEL[category].color, a0, a1, mid: (a0 + a1) / 2 };
    });

    return { segments: segs, arcs: catArcs };
  }, []);

  const hub =
    hovered ??
    (selected.length ? `${selected.length} selected` : 'Tap a flavour');

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="w-full max-w-[380px] touch-manipulation select-none"
        role="group"
        aria-label="SCA flavour wheel"
      >
        {/* Family ring */}
        {arcs.map((arc) => {
          const label = polar(C, C, (INNER_R0 + INNER_R1) / 2, arc.mid);
          return (
            <g key={arc.category}>
              <path
                d={sectorPath(INNER_R0, INNER_R1, arc.a0, arc.a1)}
                fill={arc.color}
                opacity={0.9}
                stroke="#1A0F07"
                strokeWidth={1.5}
              />
              <text
                x={label.x}
                y={label.y}
                fill="#1A0F07"
                fontSize={7.5}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="middle"
                transform={`rotate(${arc.mid > 180 ? arc.mid + 90 : arc.mid - 90} ${label.x} ${label.y})`}
                style={{ pointerEvents: 'none', textTransform: 'uppercase', letterSpacing: '0.04em' }}
              >
                {humanize(arc.category)}
              </text>
            </g>
          );
        })}

        {/* Descriptor ring */}
        {segments.map((seg) => {
          const isOn = selectedSet.has(seg.tag);
          const isHover = hovered === seg.tag;
          return (
            <path
              key={seg.tag}
              d={sectorPath(OUTER_R0, OUTER_R1, seg.a0, seg.a1)}
              fill={seg.color}
              fillOpacity={isOn ? 1 : isHover ? 0.75 : 0.4}
              stroke={isOn ? '#F5E6C8' : '#1A0F07'}
              strokeWidth={isOn ? 2 : 1}
              className="cursor-pointer transition-[fill-opacity]"
              onMouseEnter={() => setHovered(seg.tag)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onToggle(seg.tag)}
            >
              <title>{humanize(seg.tag)}</title>
            </path>
          );
        })}

        {/* Hub readout */}
        <circle cx={C} cy={C} r={INNER_R0 - 4} fill="#2A1A0C" stroke="#4A3A28" strokeWidth={1.5} />
        <text
          x={C}
          y={C}
          fill="#F5E6C8"
          fontSize={hub.length > 14 ? 9 : 11}
          fontWeight={600}
          textAnchor="middle"
          dominantBaseline="middle"
          style={{ pointerEvents: 'none' }}
        >
          {humanize(hub)}
        </text>
      </svg>

      <p className="mt-2 text-center text-xs text-muted">
        Hover to read a descriptor, tap to add it to this tasting.
      </p>
    </div>
  );
}
