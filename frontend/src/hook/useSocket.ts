import { useEffect, useRef, useState } from "react";

const useSocket = (url: string) => {
  const socketRef = useRef<WebSocket | null>(null);
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    // Create WebSocket connection
    const socket = new WebSocket(url);
    socketRef.current = socket;

    // Connection opened
    socket.onopen = () => {
      console.log("✅ WebSocket connected:", url);
    };

    // Listen for messages
    socket.onmessage = (event) => {
      console.log("📩 Message received:", event.data);
      setMessages((prev) => [...prev, event.data]);
    };

    // Handle errors
    socket.onerror = (err) => {
      console.error("❌ WebSocket error:", err);
    };

    // Cleanup on unmount
    return () => {
      socket.close();
    };
  }, [url]);

  // Function to send message
  const sendMessage = (message: string) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(message);
    } else {
      console.warn("⚠️ WebSocket not connected. Message not sent.");
    }
  };

  return { sendMessage, messages };
};

export default useSocket;
