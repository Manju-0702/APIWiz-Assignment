import React, { useRef, useEffect, useState } from "react";
import ReactFlow, {
  Controls,
  Background,
  ReactFlowProvider,
} from "reactflow";
import html2canvas from "html2canvas";
import "reactflow/dist/style.css";

function TreeContent({ data, search, dark, setMessage }) {
  const ref = useRef();
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  function makeTree(obj, key = "", path = "", x = 0, y = 0, level = 0) {
    let n = [];
    let e = [];
    const color = typeof obj === "object" ? "#16a085" : "#3498db";

    n.push({
      id: path || key,
      data: { label: key },
      position: { x, y },
      style: {
        background: color,
        color: "#fff",
        borderRadius: 8,
        padding: 8,
        fontSize: 12,
        minWidth: 60,
        textAlign: "center",
      },
    });

    if (typeof obj === "object" && obj !== null) {
      const keys = Object.keys(obj);
      const spaceX = 300; // increased spacing for better width
      const spaceY = 150;
      const startX = x - ((keys.length - 1) * spaceX) / 2;

      keys.forEach((child, i) => {
        const newX = startX + i * spaceX;
        const newY = y + spaceY;
        const newPath = path ? `${path}.${child}` : child;

        const { nodes: cn, edges: ce } = makeTree(
          obj[child],
          child,
          newPath,
          newX,
          newY,
          level + 1
        );

        n.push(...cn);
        e.push(...ce);
        e.push({
          id: path + "-" + newPath,
          source: path || key,
          target: newPath,
        });
      });
    } else {
      const valNode = path + "_val";
      n.push({
        id: valNode,
        data: { label: String(obj) },
        position: { x, y: y + 80 },
        style: {
          background: "#f39c12",
          color: "#fff",
          borderRadius: 6,
          padding: 6,
          fontSize: 11,
          textAlign: "center",
        },
      });
      e.push({ id: path + "-" + valNode, source: path || key, target: valNode });
    }

    return { nodes: n, edges: e };
  }

  useEffect(() => {
    if (!data) return;
    const keys = Object.keys(data);
    let n = [],
      e = [];

    keys.forEach((key, i) => {
      const { nodes: cn, edges: ce } = makeTree(
        data[key],
        key,
        key,
        i * 600 - (keys.length - 1) * 300,
        0,
        0
      );
      n.push(...cn);
      e.push(...ce);
    });

    setNodes(n);
    setEdges(e);
  }, [data]);

  useEffect(() => {
    if (!search || nodes.length === 0) return;
    const clean = search.replace(/^\$\.?/, "").replace(/\[(\d+)\]/g, ".$1");
    const match = nodes.find((node) => node.id === clean);
    if (match) {
      const updated = nodes.map((n) =>
        n.id === clean
          ? { ...n, style: { ...n.style, background: "red" } }
          : n
      );
      setNodes(updated);
      setMessage("Match found");
    } else {
      setMessage("No match found");
    }
  }, [search]);

  function downloadTree() {
    html2canvas(ref.current).then((canvas) => {
      const a = document.createElement("a");
      a.download = "tree.png";
      a.href = canvas.toDataURL();
      a.click();
    });
  }

  if (!data)
    return (
      <p style={{ textAlign: "center", marginTop: 40 }}>
        Paste JSON and click Generate
      </p>
    );

  return (
    <div style={{ textAlign: "center" }}>
      <div
        ref={ref}
        style={{
          width: "100%",
          maxWidth: "1400px",
          height: "80vh",
          margin: "30px auto",
          border: "1px solid #ccc",
          borderRadius: "10px",
          background: dark ? "#2b2b2b" : "#fff",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "auto",
        }}
      >
        <div style={{ width: "2000px", height: "100%" }}>
          <ReactFlow nodes={nodes} edges={edges}>
            <Controls />
            <Background />
          </ReactFlow>
        </div>
      </div>

      <button
        onClick={downloadTree}
        style={{
          marginTop: 15,
          padding: "8px 16px",
          background: "#2ecc71",
          color: "#fff",
          border: "none",
          borderRadius: 4,
          fontWeight: "500",
        }}
      >
        Download Image
      </button>
    </div>
  );
}

export default function Tree(props) {
  return (
    <ReactFlowProvider>
      <TreeContent {...props} />
    </ReactFlowProvider>
  );
}
