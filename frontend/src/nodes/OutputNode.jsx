import { Position } from "reactflow";
import BaseNode from "./BaseNode";

export default function OutputNode({ id, data }) {
  return (
    <BaseNode
      title="Output"
      handles={[
        { id: `${id}-input`, type: "target", position: Position.Left },
      ]}
    >
      <label className="node-field">
        Channel
        <input value={data?.channel ?? "console"} readOnly />
      </label>
    </BaseNode>
  );
}
