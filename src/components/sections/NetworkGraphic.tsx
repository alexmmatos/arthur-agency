"use client";

import { motion } from "framer-motion";

const nodes = [
  { x: 260, y: 60 },
  { x: 90, y: 160 },
  { x: 260, y: 180 },
  { x: 430, y: 160 },
  { x: 150, y: 300 },
  { x: 370, y: 300 },
];

const edges: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 2],
  [2, 3],
  [1, 4],
  [2, 4],
  [2, 5],
  [3, 5],
];

export function NetworkGraphic() {
  return (
    <svg viewBox="0 0 520 360" className="w-full max-w-md" fill="none">
      <defs>
        <linearGradient id="edgeGradient" x1="0" y1="0" x2="520" y2="360">
          <stop offset="0" stopColor="#06BEEA" />
          <stop offset="1" stopColor="#7B1EF2" />
        </linearGradient>
        <radialGradient id="nodeGradient">
          <stop offset="0" stopColor="#29B6F6" />
          <stop offset="1" stopColor="#7C4DFF" />
        </radialGradient>
      </defs>

      {edges.map(([a, b], i) => (
        <motion.line
          key={`${a}-${b}`}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="url(#edgeGradient)"
          strokeWidth={1.5}
          strokeOpacity={0.35}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.35 }}
          transition={{ duration: 1.2, delay: 0.3 + i * 0.07 }}
        />
      ))}

      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={8}
          fill="url(#nodeGradient)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 + i * 0.08 }}
        />
      ))}

      {nodes.map((n, i) => (
        <motion.circle
          key={`pulse-${i}`}
          cx={n.x}
          cy={n.y}
          r={8}
          fill="none"
          stroke="#06BEEA"
          strokeWidth={1}
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 2.4, opacity: 0 }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            delay: 1 + i * 0.3,
            ease: "easeOut",
          }}
        />
      ))}
    </svg>
  );
}
