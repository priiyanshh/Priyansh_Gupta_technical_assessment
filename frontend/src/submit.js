const API_BASE = "http://127.0.0.1:8000";

export async function submitPipeline(nodes, edges) {
  const response = await fetch(`${API_BASE}/pipelines/parse`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nodes, edges }),
  });

  if (!response.ok) {
    throw new Error("Failed to parse pipeline");
  }

  return response.json();
}
