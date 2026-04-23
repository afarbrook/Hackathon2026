import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function Home() {
  const [status, setStatus] = useState("checking...");

  useEffect(() => {
    api.get("/health")
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("backend not reachable"));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold">Hackathon App</h1>
        <p className="text-gray-400">
          Backend: <span className="text-green-400">{status}</span>
        </p>
      </div>
    </div>
  );
}
