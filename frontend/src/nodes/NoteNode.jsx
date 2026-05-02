import { Position } from "reactflow";
import BaseNode from "./BaseNode";

export default function NoteNode({ id, data }) {
  return (
    <BaseNode
      title="Note"
      handles={[{ id: `${id}-output`, type: "source", position: Position.Right }]}
    >
      <p className="node-note">{data?.content ?? "Note."}</p>
    </BaseNode>
  );
}
