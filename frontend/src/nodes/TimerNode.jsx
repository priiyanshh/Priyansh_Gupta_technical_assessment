import { Position } from "reactflow";
import BaseNode from "./BaseNode";

export default function TimerNode({ id, data }) {
  return (
    <BaseNode
      title="Timer"
      handles={[
        { id: `${id}-input`, type: "target", position: Position.Left },
        { id: `${id}-output`, type: "source", position: Position.Right },
      ]}
    >
      <label className="node-field">
        Delay (ms)
        <input value={data?.delay ?? "1000"} readOnly />
      </label>
    </BaseNode>
  );
}
