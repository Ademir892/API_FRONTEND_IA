import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post("http://localhost:4000/compare", {
        message,
      });
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Erro ao consultar a API");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>Comparador GPT x Gemini 🤖</h1>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          value={message}
          placeholder="Digite sua pergunta..."
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Consultando..." : "Enviar"}
        </button>
      </form>

      {result && (
        <div className="results">
          <div className="card">
            <h2>GPT</h2>
            <p>{result.respostas.GPT}</p>
          </div>
          <div className="card">
            <h2>Gemini</h2>
            <p>{result.respostas.Gemini}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
