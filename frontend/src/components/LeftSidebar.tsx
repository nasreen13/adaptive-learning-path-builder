import { useEffect, useState } from "react";

import styles from "./LeftSidebar.module.css";

import { fetchComponents } from "../api/learningPathApi";

import type { ComponentItem } from "../types/component";

import type { Node } from "reactflow";

interface Props {
  nodes: Node[];
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
}

function LeftSidebar({ nodes, setNodes }: Props) {
  const [components, setComponents] = useState<ComponentItem[]>([]);

  useEffect(() => {
    loadComponents();
  }, []);

  const loadComponents = async () => {
    try {
      const data = await fetchComponents();
      setComponents(data.items);
    } catch (error) {
      console.error(error);
    }
  };

  const addNodeToCanvas = (item: ComponentItem) => {
    const newNode: Node = {
      id: `${item.id}-${Date.now()}`,

      position: {
        x: 250 + Math.random() * 200,
        y: 150 + Math.random() * 200,
      },

      data: {
        label: item.title,
      },

      style: {

  background:
    item.type === "assessment"
      ? "#2563eb"
      : "#7c3aed",

  color: "white",

  borderRadius: "14px",

  padding: "12px",

  border: "none",

  width: 240,

  fontWeight: 600,

  boxShadow:
    "0 4px 10px rgba(0,0,0,0.15)",

  textAlign: "center" as const,
},
    };

    setNodes([...nodes, newNode]);
  };

  return (
    <div className={styles.sidebar}>
      <h2 className={styles.title}>
        Available Content
      </h2>

      <div className={styles.componentList}>
        {components.map((item) => (
          <div
            key={item.id}
            className={styles.card}
            onClick={() => addNodeToCanvas(item)}
          >
            <h3>{item.title}</h3>

            <p>{item.shortDescription}</p>

            <div className={styles.footer}>
              <span>{item.type}</span>

              <span>
                {item.approximateDurationMinutes} min
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LeftSidebar;