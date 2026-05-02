import { Position } from "reactflow";
import BaseNode from "./BaseNode";

export default function FileNode({ id, data }) {
  return (
    <BaseNode
      title="File"
      handles={[
        { id: `${id}-input`, type: "target", position: Position.Left },
        { id: `${id}-output`, type: "source", position: Position.Right },
      ]}
    >
      <label className="node-field">
        Path
        <input value={data?.path ?? "/tmp/data.json"} readOnly />
      </label>
    </BaseNode>
  );
}
