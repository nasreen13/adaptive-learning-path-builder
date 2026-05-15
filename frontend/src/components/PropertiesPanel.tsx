import styles from "./PropertiesPanel.module.css";

import type {
  Node,
  Edge,
} from "reactflow";

interface Props {

  selectedNode: Node | null;

  nodes: Node[];

  setNodes: React.Dispatch<
    React.SetStateAction<Node[]>
  >;

  selectedEdge: Edge | null;

  edges: Edge[];

  setEdges: React.Dispatch<
    React.SetStateAction<Edge[]>
  >;
}

function PropertiesPanel({

  selectedNode,
  nodes,
  setNodes,

  selectedEdge,
  edges,
  setEdges,

}: Props) {

  const currentNode = nodes.find(
    (node) =>
      node.id === selectedNode?.id
  );

  const currentEdge = edges.find(
    (edge) =>
      edge.id === selectedEdge?.id
  );

  const updateLabel = (
    value: string
  ) => {

    setNodes((prevNodes) =>

      prevNodes.map((node) => {

        if (
          node.id === selectedNode?.id
        ) {

          return {
            ...node,

            data: {
              ...node.data,
              label: value,
            },
          };
        }

        return node;
      })
    );
  };

  const updateEdgeLabel = (
    value: string
  ) => {

    setEdges((prevEdges) =>

      prevEdges.map((edge) => {

        if (
          edge.id === selectedEdge?.id
        ) {

          return {
            ...edge,
            label: value,
          };
        }

        return edge;
      })
    );
  };

  const deleteNode = () => {

    setNodes((prevNodes) =>

      prevNodes.filter(
        (node) =>
          node.id !== selectedNode?.id
      )
    );
  };

  const deleteEdge = () => {

    setEdges((prevEdges) =>

      prevEdges.filter(
        (edge) =>
          edge.id !== selectedEdge?.id
      )
    );
  };

  return (

    <div className={styles.panel}>

      <h2>Properties</h2>

      {!currentNode &&
        !currentEdge && (
          <p>
            Select a node or edge
          </p>
        )}

      {currentNode && (
        <>

          <label>
            Node Label
          </label>

          <input
            type="text"

            value={String(
              currentNode.data.label || ""
            )}

            onChange={(e) =>
              updateLabel(
                e.target.value
              )
            }

            className={styles.input}
          />

          <button

            onClick={deleteNode}

            style={{

              marginTop: "16px",

              background: "#dc2626",

              color: "white",

              border: "none",

              padding: "10px 14px",

              borderRadius: "8px",

              cursor: "pointer",

              width: "100%",
            }}
          >
            Delete Node
          </button>

        </>
      )}

      {currentEdge && (
        <>

          <label
            style={{
              marginTop: "20px",
              display: "block",
            }}
          >
            Edge Condition
          </label>

          <input
            type="text"

            value={String(
              currentEdge.label || ""
            )}

            onChange={(e) =>
              updateEdgeLabel(
                e.target.value
              )
            }

            placeholder="score < 50"

            className={styles.input}
          />

          <button

            onClick={deleteEdge}

            style={{

              marginTop: "16px",

              background: "#dc2626",

              color: "white",

              border: "none",

              padding: "10px 14px",

              borderRadius: "8px",

              cursor: "pointer",

              width: "100%",
            }}
          >
            Delete Edge
          </button>

        </>
      )}

    </div>
  );
}

export default PropertiesPanel;