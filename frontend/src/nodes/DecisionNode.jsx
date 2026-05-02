import { Position } from "reactflow";
import BaseNode from "./BaseNode";

export default function DecisionNode({ id }) {
  return (
    <BaseNode
      title="Decision"
      handles={[
        { id: `${id}-input`, type: "target", position: Position.Left },
        { id: `${id}-true`, type: "source", position: Position.Right, style: { top: "35%" } },
        { id: `${id}-false`, type: "source", position: Position.Right, style: { top: "70%" } },
      ]}
    >
      <p className="node-note">Two outputs (true / false).</p>
    </BaseNode>
  );
}
