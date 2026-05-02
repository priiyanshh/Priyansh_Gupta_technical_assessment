import { Position } from "reactflow";
import BaseNode from "./BaseNode";

export default function LLMNode({ id, data }) {
  return (
    <BaseNode
      title="LLM"
      handles={[
        { id: `${id}-input`, type: "target", position: Position.Left, style: { top: "35%" } },
        { id: `${id}-context`, type: "target", position: Position.Left, style: { top: "70%" } },
        { id: `${id}-output`, type: "source", position: Position.Right },
      ]}
    >
      <label className="node-field">
        Model
        <input value={data?.model ?? "gpt-4o-mini"} readOnly />
      </label>
    </BaseNode>
  );
}
