import { useEffect, useState } from "react";
import { api } from "./services/api";

function App() {
  const [status, setStatus] = useState("Checking API...");
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get<{ status: string }>("/health")
      .then((response) => {
        setStatus(response.data.status);
      })
      .catch((err: Error) => {
        setError(err.message);
        setStatus("Connection failed");
      });
  }, []);

  return (
    <main>
      <h1>ProjectFlow</h1>
      <p>Backend status: {status}</p>
      {error && <p>{error}</p>}
    </main>
  );
}

export default App;