import { useEffect, useRef, useState } from 'react';
import './HomePage.css';
import { useUser } from '../../context/useUser.ts';
import { WS_BASE_URL } from '../../config/api';

interface RemoteCursor {
  userId: string;
  username: string;
  x: number;
  y: number;
  color: string;
}

export default function HomePage() {
  const { user } = useUser();
  const [remoteUsers, setRemoteUsers] = useState<Map<string, RemoteCursor>>(new Map());
  const wsRef = useRef<WebSocket | null>(null);
  const cursorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [userColor] = useState(() => {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'];
    return colors[Math.floor(Math.random() * colors.length)];
  });

  useEffect(() => {
    // Connect to WebSocket using the configured backend host.
    const ws = new WebSocket(WS_BASE_URL);

    ws.onopen = () => {
      console.log('WebSocket connected', WS_BASE_URL);
      if (user) {
        ws.send(JSON.stringify({
          type: 'userJoined',
          userId: user.id,
          username: user.username,
          color: userColor,
        }));
      }
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === 'cursorMove' || data.type === 'userJoined') {
        setRemoteUsers((prev) => {
          const updated = new Map(prev);
          if (data.userId !== user?.id) {
            const existing = prev.get(data.userId);
            updated.set(data.userId, {
              userId: data.userId,
              username: data.username,
              x: data.x ?? existing?.x ?? 0,
              y: data.y ?? existing?.y ?? 0,
              color: data.color ?? existing?.color ?? '#4b5563',
            });
          }
          return updated;
        });
      }

      if (data.type === 'userLeft') {
        setRemoteUsers((prev) => {
          const updated = new Map(prev);
          updated.delete(data.userId);
          return updated;
        });
      }
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    wsRef.current = ws;

    return () => {
      ws.close();
    };
  }, [user, userColor]);

  // Send cursor position on mouse move
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN && user) {
            if (cursorTimerRef.current) {
          clearTimeout(cursorTimerRef.current);
        }

        cursorTimerRef.current = setTimeout(() => {
          wsRef.current?.send(JSON.stringify({
            type: 'cursorMove',
            userId: user.id,
            username: user.username,
            x: event.clientX,
            y: event.clientY,
            color: userColor,
          }));
        }, 50); // Throttle cursor updates
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (cursorTimerRef.current) {
        clearTimeout(cursorTimerRef.current);
      }
    };
  }, [user, userColor]);

  return (
    <div className="home-page">
      <h1>H-Collab</h1>
      <p>Welcome to the collaborative app!</p>

      {user && (
        <div style={userInfoStyle}>
          <strong>Logged in as: {user.username}</strong>
        </div>
      )}

      <div className="home-card">
        <h2>Real-time Collaboration</h2>
        <p>Multiple cursors with usernames are displayed in real-time.</p>
        <p style={cursorCountStyle}>
          {remoteUsers.size > 0 ? `${remoteUsers.size} other user(s) online` : 'No other users online'}
        </p>
      </div>

      {/* Remote cursors */}
      {Array.from(remoteUsers.values()).map((cursor) => (
        <div
          key={cursor.userId}
          style={{
            position: 'fixed',
            left: `${cursor.x}px`,
            top: `${cursor.y}px`,
            pointerEvents: 'none',
            zIndex: 9999,
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill={cursor.color}
            style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}
          >
            <path d="M0 0 L24 0 L24 7 L14 14 L20 24 L15 24 L9 14 L0 14 Z" />
          </svg>
          <div
            style={{
              position: 'absolute',
              top: '24px',
              left: '0',
              background: cursor.color,
              color: '#fff',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: 'bold',
              whiteSpace: 'nowrap',
            }}
          >
            {cursor.username}
          </div>
        </div>
      ))}
    </div>
  );
}

const userInfoStyle: React.CSSProperties = {
  padding: '12px 16px',
  background: '#e8f5e9',
  borderRadius: '8px',
  marginBottom: '16px',
  color: '#2e7d32',
};

const cursorCountStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  color: '#666',
  fontStyle: 'italic',
};

