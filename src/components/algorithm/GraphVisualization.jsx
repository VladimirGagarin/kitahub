"use client";

import { motion } from "framer-motion";

function getNodeColor(node, step) {
  if (step.current === node) return { fill: "#EAB308", stroke: "#CA8A04", text: "#000" };
  if (step.path?.includes(node)) return { fill: "#22C55E", stroke: "#16A34A", text: "#fff" };
  if (step.frontier?.includes(node)) return { fill: "#8B5CF6", stroke: "#7C3AED", text: "#fff" };
  if (step.visited?.includes(node)) return { fill: "#9CA3AF", stroke: "#6B7280", text: "#fff" };
  return { fill: "#1E3A5F", stroke: "#152E4D", text: "#fff" };
}

function getEdgeColor(from, to, step) {
  const inPath = step.pathEdge?.[0] === from && step.pathEdge?.[1] === to;
  const inMST = step.mstEdges?.some(
    (e) => (e[0] === from && e[1] === to) || (e[0] === to && e[1] === from)
  );
  if (inPath) return { stroke: "#EAB308", width: 3 };
  if (inMST) return { stroke: "#22C55E", width: 3 };
  if (step.activeEdges?.some(
    (e) => (e[0] === from && e[1] === to) || (e[0] === to && e[1] === from)
  )) return { stroke: "#8B5CF6", width: 2.5 };
  return { stroke: "#6B7280", width: 1.5 };
}

export default function GraphVisualization({ step, graph, width = 400, height = 300 }) {
  if (!step || !graph) return null;
  const { nodes, edges } = graph;
  const nodeR = 22;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
      {edges.map((edge, i) => {
        const fromN = nodes.find((n) => n.id === edge.from);
        const toN = nodes.find((n) => n.id === edge.to);
        if (!fromN || !toN) return null;
        const ec = getEdgeColor(edge.from, edge.to, step);
        const mx = (fromN.x + toN.x) / 2;
        const my = (fromN.y + toN.y) / 2;
        return (
          <g key={i}>
            <line
              x1={fromN.x} y1={fromN.y}
              x2={toN.x} y2={toN.y}
              stroke={ec.stroke}
              strokeWidth={ec.width}
              strokeLinecap="round"
            />
            {edge.weight !== undefined && (
              <text x={mx} y={my - 6} textAnchor="middle" className="text-[10px] font-mono fill-gray-400">
                {edge.weight}
              </text>
            )}
          </g>
        );
      })}
      {nodes.map((node) => {
        const nc = getNodeColor(node.id, step);
        return (
          <g key={node.id}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={nodeR}
              fill={nc.fill}
              stroke={nc.stroke}
              strokeWidth={2}
              initial={false}
              animate={{ fill: nc.fill, stroke: nc.stroke }}
              transition={{ duration: 0.3 }}
            />
            <text
              x={node.x}
              y={node.y + 1}
              textAnchor="middle"
              dominantBaseline="central"
              className="text-[11px] font-bold font-mono"
              fill={nc.text}
            >
              {node.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
