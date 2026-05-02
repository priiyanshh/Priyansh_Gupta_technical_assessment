import { useCallback, useMemo, useState } from "react";
import ReactFlow, { addEdge, Background, Controls, MiniMap, useEdgesState, useNodesState } from "reactflow";
import "reactflow/dist/style.css";

import { submitPipeline } from "./submit";
import ApiNode from "./nodes/ApiNode";
import DecisionNode from "./nodes/DecisionNode";
import FileNode from "./nodes/FileNode";
import InputNode from "./nodes/InputNode";
import LLMNode from "./nodes/LLMNode";
import NoteNode from "./nodes/NoteNode";
import OutputNode from "./nodes/OutputNode";
import TextNode from "./nodes/TextNode";
import TimerNode from "./nodes/TimerNode";

const nodeTypes = {
  input: InputNode,
  output: OutputNode,
  llm: LLMNode,
  text: TextNode,
  note: NoteNode,
  timer: TimerNode,
  file: FileNode,
  api: ApiNode,
  decision: DecisionNode,
};

const initialNodes = [
  { id: "input-1", type: "input", position: { x: 40, y: 80 }, data: { name: "user_input" } },
  { id: "text-1", type: "text", position: { x: 320, y: 60 }, data: { text: "Hello {{name}}" } },
  { id: "llm-1", type: "llm", position: { x: 640, y: 80 }, data: { model: "gpt-4o-mini" } },
  { id: "output-1", type: "output", position: { x: 960, y: 90 }, data: { channel: "console" } },
  { id: "note-1", type: "note", position: { x: 40, y: 280 }, data: { content: "Timer, file, api, note, decision nodes." } },
  { id: "timer-1", type: "timer", position: { x: 260, y: 280 }, data: { delay: "1500" } },
  { id: "file-1", type: "file", position: { x: 480, y: 280 }, data: { path: "/tmp/input.txt" } },
  { id: "api-1", type: "api", position: { x: 700, y: 280 }, data: { url: "https://example.org" } },
  { id: "decision-1", type: "decision", position: { x: 920, y: 280 }, data: {} },
];

const initialEdges = [
  { id: "e1", source: "input-1", target: "text-1" },
  { id: "e2", source: "text-1", target: "llm-1" },
  { id: "e3", source: "llm-1", target: "output-1" },
];

const palette = ["input", "output", "llm", "text", "note", "timer", "file", "api", "decision"];

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [busy, setBusy] = useState(false);

  const onConnect = useCallback((c) => setEdges((eds) => addEdge(c, eds)), [setEdges]);

  const byType = useMemo(
    () => nodes.reduce((acc, n) => ({ ...acc, [n.type]: (acc[n.type] ?? 0) + 1 }), {}),
    [nodes]
  );

  const addNode = (type) => {
    const id = `${type}-${Date.now()}`;
    setNodes((curr) => [
      ...curr,
      {
        id,
        type,
        data: {},
        position: { x: 100 + (curr.length % 4) * 200, y: 420 + Math.floor(curr.length / 4) * 120 },
      },
    ]);
  };

  const handleSubmit = async () => {
    setBusy(true);
    try {
      const r = await submitPipeline(nodes, edges);
      alert(
        `nodes: ${r.num_nodes}\nedges: ${r.num_edges}\nis_dag: ${r.is_dag}`
      );
    } catch (e) {
      alert(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="app">
      <header className="top">
        <div>
          <h1>Node Pipeline Builder</h1>
          <p className="sub">Connect nodes, then submit to the backend.</p>
        </div>
        <button type="button" className="submit" onClick={handleSubmit} disabled={busy}>
          {busy ? "Submitting…" : "Submit pipeline"}
        </button>
      </header>

      <div className="bar">
        <div className="add-buttons">
          {palette.map((type) => (
            <button type="button" key={type} onClick={() => addNode(type)}>
              + {type}
            </button>
          ))}
        </div>
        <div className="counts">
          <span>nodes: {nodes.length}</span>
          <span>edges: {edges.length}</span>
          <span>types: {Object.keys(byType).length}</span>
        </div>
      </div>

      <div className="flow-area">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
        >
          <MiniMap />
          <Controls />
          <Background gap={20} size={1} />
        </ReactFlow>
      </div>
    </div>
  );
}
