import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';

/**
 * Custom hook that manages a singleton Socket.io connection for a given location.
 *
 * @param {string|null} locationKey - Location room to join, or null for global listeners.
 * @returns {{ socket: import('socket.io-client').Socket, isConnected: boolean }}
 */
const useSocket = (locationKey) => {
  const socketRef = useRef(null);
  const prevLocationRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);

  // Create the socket once on mount
  useEffect(() => {
    const socket = io(import.meta.env.VITE_SOCKET_URL, {
      transports: ['websocket'],
      autoConnect: true,
    });

    socketRef.current = socket;

    socket.on('connect', () => setIsConnected(true));
    socket.on('disconnect', () => setIsConnected(false));

    if (locationKey) {
      socket.emit('join_location', { location: locationKey });
      prevLocationRef.current = locationKey;
    }

    return () => {
      if (prevLocationRef.current) {
        socket.emit('leave_location', { location: prevLocationRef.current });
      }
      socket.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle location room changes after initial mount
  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    const prev = prevLocationRef.current;

    if (prev && prev !== locationKey) {
      socket.emit('leave_location', { location: prev });
    }

    if (locationKey && locationKey !== prev) {
      socket.emit('join_location', { location: locationKey });
    }

    prevLocationRef.current = locationKey;
  }, [locationKey]);

  return { socket: socketRef.current, isConnected };
};

export default useSocket;
