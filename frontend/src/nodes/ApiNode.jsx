import { Position } from "reactflow";
import BaseNode from "./BaseNode";

export default function ApiNode({ id, data }) {
  return (
    <BaseNode
      title="API"
      handles={[
        { id: `${id}-input`, type: "target", position: Position.Left },
        { id: `${id}-output`, type: "source", position: Position.Right },
      ]}
    >
      <label className="node-field">
        Endpoint
        <input value={data?.url ?? "https://api.example.com"} readOnly />
      </label>
    </BaseNode>
  );
}
