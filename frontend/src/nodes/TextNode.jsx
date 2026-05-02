import { useEffect, useMemo } from "react";
import { Position, useReactFlow, useUpdateNodeInternals } from "reactflow";
import BaseNode from "./BaseNode";

const VARIABLE_REGEX = /{{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*}}/g;
const DEFAULT_TEXT = "Type with {{variables}}...";

function getDimensions(text) {
  const lines = text.split("\n");
  const longestLine = lines.reduce((max, line) => Math.max(max, line.length), 0);
  return {
    width: Math.min(420, Math.max(220, longestLine * 8 + 60)),
    minHeight: Math.max(120, lines.length * 26 + 70),
  };
}

export default function TextNode({ id, data }) {
  const { setNodes } = useReactFlow();
  const updateNodeInternals = useUpdateNodeInternals();
  const text = data?.text ?? DEFAULT_TEXT;

  const dimensions = useMemo(() => getDimensions(text), [text]);

  const variableNames = useMemo(() => {
    const values = new Set();
    for (const match of text.matchAll(VARIABLE_REGEX)) {
      values.add(match[1]);
    }
    return [...values];
  }, [text]);

  useEffect(() => {
    updateNodeInternals(id);
  }, [id, updateNodeInternals, variableNames]);

  const dynamicHandles = variableNames.map((name, index) => ({
    id: `${id}-var-${name}`,
    type: "target",
    position: Position.Left,
    style: { top: `${30 + index * 20}px` },
  }));

  const handleChange = (event) => {
    const value = event.target.value;
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, text: value } } : node
      )
    );
  };

  return (
    <div style={{ width: `${dimensions.width}px`, minHeight: `${dimensions.minHeight}px` }}>
      <BaseNode
        title="Text"
        handles={[
          ...dynamicHandles,
          { id: `${id}-output`, type: "source", position: Position.Right },
        ]}
      >
        <label className="node-field">
          Text
          <textarea
            value={text}
            onChange={handleChange}
            className="node-textarea"
          />
        </label>
      </BaseNode>
    </div>
  );
}
