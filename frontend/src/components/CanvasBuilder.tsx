import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
} from "reactflow";

import type {
  Connection,
  Edge,
  Node,
  NodeChange,
  EdgeChange,
} from "reactflow";

import { applyNodeChanges } from "reactflow";
import { applyEdgeChanges } from "reactflow";

import { useCallback } from "react";

import styles from "./CanvasBuilder.module.css";

interface Props {

  nodes: Node[];

  setNodes: React.Dispatch<
    React.SetStateAction<Node[]>
  >;

  edges: Edge[];

  setEdges: React.Dispatch<
    React.SetStateAction<Edge[]>
  >;

  selectedNode: Node | null;

  setSelectedNode: (
    node: Node | null
  ) => void;

  selectedEdge: Edge | null;

  setSelectedEdge: (
    edge: Edge | null
  ) => void;
}

function CanvasBuilder({

  nodes,
  setNodes,

  edges,
  setEdges,

  setSelectedNode,

  setSelectedEdge,

}: Props) {

  const onNodesChange = useCallback(

    (changes: NodeChange[]) => {

      setNodes((nds) =>
        applyNodeChanges(changes, nds)
      );
    },

    [setNodes]
  );

  const onEdgesChange = useCallback(

    (changes: EdgeChange[]) => {

      setEdges((eds) =>
        applyEdgeChanges(changes, eds)
      );
    },

    [setEdges]
  );

  const onConnect = useCallback(

    (params: Connection) => {

      setEdges((eds) =>

        addEdge(
          {
            ...params,

            label: "",

            style: {
              strokeWidth: 2,
            },
          },

          eds
        )
      );
    },

    [setEdges]
  );

  return (

    <div className={styles.canvas}>

      <ReactFlow

        nodes={nodes}

        edges={edges}

        onNodesChange={onNodesChange}

        onEdgesChange={onEdgesChange}

        onConnect={onConnect}

        onNodeClick={(_, node) => {

  setSelectedEdge(null);

  setSelectedNode(node);
}}

        onEdgeClick={(_, edge) => {

  setSelectedNode(null);

  setSelectedEdge(edge);
}}

onPaneClick={() => {

  setSelectedNode(null);

  setSelectedEdge(null);
}}

        fitView
      >

        <Background />

        <Controls />

        <MiniMap />

      </ReactFlow>

    </div>
  );
}

export default CanvasBuilder;