import { useEffect, useState } from "react";

import LeftSidebar from "./components/LeftSidebar";
import CanvasBuilder from "./components/CanvasBuilder";
import PropertiesPanel from "./components/PropertiesPanel";

import {
  saveLearningPath,
  loadLearningPath,
} from "./api/learningPathApi";

import type { Node, Edge } from "reactflow";

function App() {

  const [nodes, setNodes] = useState<Node[]>([
    {
      id: "start-node",

      position: {
        x: 250,
        y: 100,
      },

      data: {
        label: "Start Assessment",
      },

      style: {
        background: "#22c55e",
        color: "white",
        borderRadius: "10px",
        padding: "10px",
        border: "none",
        width: 180,
        textAlign: "center" as const,
      },
    },
  ]);

  const [edges, setEdges] = useState<Edge[]>([]);

  const [selectedNode, setSelectedNode] =
    useState<Node | null>(null);

  const [selectedEdge, setSelectedEdge] =
    useState<Edge | null>(null);

  useEffect(() => {
    fetchSavedPath();
  }, []);

  const fetchSavedPath = async () => {

    try {

      const data =
        await loadLearningPath();

      if (data.nodes) {
        setNodes(data.nodes);
      }

      if (data.edges) {
        setEdges(data.edges);
      }

    } catch (error) {

      console.error(error);
    }
  };

  const handleSave = async () => {

    try {

      await saveLearningPath({
        name: "Adaptive Path",

        status: "draft",

        nodes,
        edges,
      });

      alert("Learning path saved");

    } catch (error) {

      console.error(error);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >

      <div
        style={{
  height: "70px",

  background: "#ffffff",

  borderBottom: "1px solid #e5e7eb",

  display: "flex",

  alignItems: "center",

  justifyContent: "space-between",

  padding: "0 24px",

  boxShadow:
    "0 1px 3px rgba(0,0,0,0.05)",

  zIndex: 10,
}}
      >

       <div>

  <h2
    style={{
      margin: 0,
      fontSize: "22px",
    }}
  >
    Adaptive Learning Path Builder
  </h2>

  <p
    style={{
      margin: 0,
      color: "#6b7280",
      fontSize: "14px",
    }}
  >
    Create conditional quiz flows
  </p>

</div>

        <button
          onClick={handleSave}

          style={{
  background: "#111827",

  color: "white",

  border: "none",

  padding: "10px 20px",

  borderRadius: "10px",

  cursor: "pointer",

  fontWeight: 600,

  transition: "0.2s",
}}
        >
          Save Draft
        </button>

      </div>

      <div
        style={{
          display: "flex",
          flex: 1,
        }}
      >

        <LeftSidebar
          nodes={nodes}
          setNodes={setNodes}
        />

        <CanvasBuilder
          nodes={nodes}
          setNodes={setNodes}

          edges={edges}
          setEdges={setEdges}

          selectedNode={selectedNode}
          setSelectedNode={setSelectedNode}

          selectedEdge={selectedEdge}
          setSelectedEdge={setSelectedEdge}
        />

        <PropertiesPanel
          selectedNode={selectedNode}

          nodes={nodes}
          setNodes={setNodes}

          selectedEdge={selectedEdge}

          edges={edges}
          setEdges={setEdges}
        />

      </div>
    </div>
  );
}

export default App;