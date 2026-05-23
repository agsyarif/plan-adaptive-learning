import { useState } from "react";
import "./App.css";

import AdaptiveAssessment from "./pages/adaptive-assessment";
import KnowledgeBaseDesign from "./pages/knowledge-base-design";
import ArchitectureDiagram from "./pages/pai-ai-architecture";
import SimpleArch from "./pages/pai-simple-arch";
import StackComparison from "./pages/stack-comparison";

function App() {
  const [page, setPage] = useState("pai-simple-arch");

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.title}>Menu</h2>

        <button
          style={styles.button}
          onClick={() => setPage("pai-ai-architecture")}
          // disabled="true"
        >
          PAI AI Architecture
        </button>

        <button
          style={styles.button}
          onClick={() => setPage("pai-simple-arch")}
        >
          PAI Simple Architecture
        </button>

        <button
          style={styles.button}
          onClick={() => setPage("knowledge-base-design")}
        >
          Knowledge Base Design
        </button>

        <button
          style={styles.button}
          onClick={() => setPage("adaptive-assessment")}
        >
          Adaptive Assessment
        </button>

        <button
          style={styles.button}
          onClick={() => setPage("stack-comparison")}
        >
          Stack Comparison
        </button>
      </div>

      {/* Content */}
      <div style={styles.content}>
        {page === "adaptive-assessment" && <AdaptiveAssessment />}
        {page === "knowledge-base-design" && <KnowledgeBaseDesign />}
        {page === "pai-ai-architecture" && <ArchitectureDiagram />}
        {page === "pai-simple-arch" && <SimpleArch />}
        {page === "stack-comparison" && <StackComparison />}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Arial, sans-serif",
  },

  sidebar: {
    width: "260px",
    background: "#1e293b",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  title: {
    marginBottom: "20px",
  },

  button: {
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#334155",
    color: "white",
    cursor: "pointer",
    textAlign: "left",
    fontSize: "14px",
  },

  content: {
    flex: 1,
    padding: "30px",
    overflowY: "auto",
    background: "#f8fafc",
  },
};

export default App;
