import { useState } from "react";
import useSocket from "./hook/useSocket";

const App = () => {
  const { sendMessage, messages } = useSocket("ws://localhost:8080");
  const [message, setMessage] = useState("");

  const handleSendMessage = () => {
    if (message.trim()) {
      sendMessage(message);
      setMessage("");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>WebSocket Chat</h2>

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message"
      />
      <button onClick={handleSendMessage}>Send</button>

      <div>
        <h3>Received Messages:</h3>
        <ul>
          {messages.length > 0 ? (
            messages.map((msg, idx) => <li key={idx}>{msg}</li>)
          ) : (
            <li>No messages received yet.</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default App;
