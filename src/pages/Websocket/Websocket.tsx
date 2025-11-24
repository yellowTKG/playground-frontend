import { useEffect, useState } from "react";

export default function WebSocketDemo() {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8555/ws");
    setSocket(ws);

    ws.onmessage = (event) => {
      setMessages((prev) => [...prev, event.data]);
    };

    ws.onopen = () => {
      console.log("Connected to FastAPI WebSocket");
    };

    ws.onclose = () => {
      console.log("Disconnected");
    };

    return () => ws.close();
  }, []);

  const sendMessage = () => {
    if (socket) {
      socket.send("Hello from React!");
    }
  };

  return (
    <div>
      <h1>WebSocket Demo</h1>
      <button onClick={sendMessage}>Send Message</button>

      <ul>
        {messages.map((msg, i) => (
          <li key={i}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}
