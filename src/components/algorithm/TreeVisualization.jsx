"use client";

import { motion } from "framer-motion";

function layoutTree(root, depth = 0, positions = [], parentId = null) {
  if (!root) return positions;
  const levelWidth = 60;
  const depthHeight = 55;
  const leafIndex = positions.filter((p) => p.depth === depth).length;
  positions.push({
    id: root.value,
    x: 200 + (leafIndex - 1) * levelWidth,
    y: 40 + depth * depthHeight,
    parentId,
  });
  layoutTree(root.left, depth + 1, positions, root.value);
  layoutTree(root.right, depth + 1, positions, root.value);
  return positions;
}

function getNodeColor(id, step) {
  if (step.current === id) return { fill: "#EAB308", stroke: "#CA8A04", text: "#000" };
  if (step.path?.includes(id)) return { fill: "#22C55E", stroke: "#16A34A", text: "#fff" };
  if (step.found === id) return { fill: "#22C55E", stroke: "#16A34A", text: "#fff" };
  if (step.visited?.includes(id)) return { fill: "#9CA3AF", stroke: "#6B7280", text: "#fff" };
  return { fill: "#1E3A5F", stroke: "#152E4D", text: "#fff" };
}

function buildTree(arr) {
  if (!arr.length) return null;
  const nodes = arr.map((v) => ({ value: v, left: null, right: null }));
  for (let i = 1; i < nodes.length; i++) {
    let curr = nodes[0];
    while (true) {
      if (nodes[i].value < curr.value) {
        if (!curr.left) { curr.left = nodes[i]; break; }
        curr = curr.left;
      } else {
        if (!curr.right) { curr.right = nodes[i]; break; }
        curr = curr.right;
      }
    }
  }
  return nodes[0];
}

export default function TreeVisualization({ step, treeData, width = 400, height = 300 }) {
  if (!step) return null;
  const tree = buildTree(treeData || []);
  const positions = layoutTree(tree);
  const nodeR = 20;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
      {positions.map((pos) => {
        if (!pos.parentId) return null;
        const parent = positions.find((p) => p.id === pos.parentId);
        if (!parent) return null;
        return (
          <line
            key={`${pos.parentId}-${pos.id}`}
            x1={parent.x} y1={parent.y + nodeR}
            x2={pos.x} y2={pos.y - nodeR}
            stroke="#6B7280"
            strokeWidth={1.5}
            strokeLinecap="round"
          />
        );
      })}
      {positions.map((pos) => {
        const nc = getNodeColor(pos.id, step);
        return (
          <g key={pos.id}>
            <motion.circle
              cx={pos.x}
              cy={pos.y}
              r={nodeR}
              fill={nc.fill}
              stroke={nc.stroke}
              strokeWidth={2}
              initial={false}
              animate={{ fill: nc.fill, stroke: nc.stroke }}
              transition={{ duration: 0.3 }}
            />
            <text
              x={pos.x}
              y={pos.y + 1}
              textAnchor="middle"
              dominantBaseline="central"
              className="text-[11px] font-bold font-mono"
              fill={nc.text}
            >
              {pos.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
