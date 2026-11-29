import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext.jsx";
import { io } from "socket.io-client";

// Task: npm install socket.io-client, then:  import { io } from "socket.io-client";

// TODO (Tasks 3-4): implement the live socket connection.
//
// export function useSocket(roomId) {
//   const { token } = useAuth();
//   const [messages, setMessages] = useState([]);
//   const [socket, setSocket] = useState(null);
//
//   useEffect(() => {
//     if (!token) return;
//     const s = io(import.meta.env.VITE_SOCKET_URL, { auth: { token } }); // token -> handshake.auth.token
//     setSocket(s);
//     s.emit("room:join", roomId);
//     const onMessage = (msg) => setMessages((prev) => [...prev, msg]);
//     s.on("chat:message", onMessage);
//     return () => {
//       s.off("chat:message", onMessage);   // remove THIS listener
//       s.disconnect();                     // close the connection
//     };
//   }, [token, roomId]);
//
//   const sendMessage = useCallback(
//     (text) => socket?.emit("chat:message", { roomId, text }),
//     [socket, roomId]
//   );
//
//   return { messages, sendMessage };
// }

// Placeholder so the app runs before you implement the hook.
// Replace this whole function with the real implementation above.
export function useSocket(roomId) {
  const { token } = useAuth();

  const [messages, setMessages] = useState([]);
  const [socket, setSocket] = useState(null);

  // Task 4: Create the socket connection and handle incoming messages.
  useEffect(() => {
    if (!token) {
      setMessages([]);
      return;
    }

    // Connect to the Socket.io server using the JWT token.
    const s = io(import.meta.env.VITE_SOCKET_URL, {
      auth: { token },
    });

    setSocket(s);
    setMessages([]);

    // Join the requested chat room.
    s.emit("room:join", roomId);

    // Listen for incoming chat messages.
    const onMessage = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };

    s.on("chat:message", onMessage);

    // Clean up the listener and connection when the effect is removed.
    return () => {
      s.off("chat:message", onMessage);
      s.disconnect();
    };
  }, [token, roomId]);

  // Send a message to the current room.
  const sendMessage = useCallback(
    (text) => {
      socket?.emit("chat:message", { roomId, text });
    },
    [socket, roomId]
  );

  return { messages, sendMessage };
}