import { Handle } from "reactflow";

export default function BaseNode({ title, children, handles = [] }) {
  return (
    <div className="base-node">
      <div className="base-node__title">{title}</div>
      <div className="base-node__content">{children}</div>
      {handles.map((handle) => (
        <Handle
          key={handle.id}
          id={handle.id}
          type={handle.type}
          position={handle.position}
          style={handle.style}
        />
      ))}
    </div>
  );
}
