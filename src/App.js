import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setTime((prevTime) => prevTime + 10);
    }, 10);

    return () => clearInterval(interval);
  }, [running]);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#1e293b",
          padding: "40px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          width: "350px",
        }}
      >
        <h1
          style={{
            color: "white",
            marginBottom: "30px",
            fontSize: "2rem",
          }}
        >
          Stop-watch
        </h1>

        <div
          style={{
            backgroundColor: "#334155",
            padding: "25px",
            borderRadius: "12px",
            marginBottom: "30px",
          }}
        >
          <span
            style={{
              color: "#22d3ee",
              fontSize: "3rem",
              fontWeight: "bold",
            }}
          >
            {("0" + Math.floor((time / 60000) % 60)).slice(-2)}
          </span>

          <span
            style={{
              color: "white",
              fontSize: "3rem",
              fontWeight: "bold",
            }}
          >
            :
          </span>

          <span
            style={{
              color: "#22d3ee",
              fontSize: "3rem",
              fontWeight: "bold",
            }}
          >
            {("0" + Math.floor((time / 1000) % 60)).slice(-2)}
          </span>

          <span
            style={{
              color: "white",
              fontSize: "3rem",
              fontWeight: "bold",
            }}
          >
            :
          </span>

          <span
            style={{
              color: "#22d3ee",
              fontSize: "3rem",
              fontWeight: "bold",
            }}
          >
            {("0" + Math.floor((time / 10) % 100)).slice(-2)}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          {running ? (
            <button
              onClick={() => setRunning(false)}
              style={{
                backgroundColor: "#ef4444",
                color: "white",
                border: "none",
                padding: "12px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Stop
            </button>
          ) : (
            <button
              onClick={() => setRunning(true)}
              style={{
                backgroundColor: "#22c55e",
                color: "white",
                border: "none",
                padding: "12px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Start
            </button>
          )}

          <button
            onClick={() => {
              setRunning(false);
              setTime(0);
            }}
            style={{
              backgroundColor: "#64748b",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;