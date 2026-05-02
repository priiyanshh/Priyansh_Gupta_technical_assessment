import { Position } from "reactflow";
import BaseNode from "./BaseNode";

export default function InputNode({ id, data }) {
  return (
    <BaseNode
      title="Input"
      handles={[
        { id: `${id}-output`, type: "source", position: Position.Right },
      ]}
    >
      <label className="node-field">
        Name
        <input value={data?.name ?? "input"} readOnly />
      </label>
    </BaseNode>
  );
}
