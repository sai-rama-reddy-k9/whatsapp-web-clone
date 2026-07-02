import React, { createContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import useAuth from "../hooks/useAuth";

export const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const { user, token } = useAuth();
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (!token || !user) return;
    const BACKEND_ENDPOINT =
      import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/";
    const newSocket = io(BACKEND_ENDPOINT, { auth: { token } });
    setSocket(newSocket);

    newSocket.on("connect", () => {
      newSocket.emit("setup", {
        id: user.id || user._id,
        displayName: user.displayName,
      });
    });
    return () => {
      newSocket.disconnect();
    };
  }, [token, user]);

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};
