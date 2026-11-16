import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';

export default function OnlineUsers({ serverUrl = 'http://localhost:3000' }) {
  const [users, setUsers] = useState([]);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState(null);
  const socketRef = useRef(null);

  const myId = localStorage.getItem('userId');
  const myName = localStorage.getItem('userName');

  useEffect(() => {
    if (!myId) {
      setError('Нет userId в localStorage — пользователь не авторизован');
      return;
    }

    const socket = io(serverUrl, {
      query: { userId: myId, userName: myName },
    });
    socketRef.current = socket;

    const onConnect = () => {
      setConnected(true);
      setError(null);
    };
    const onDisconnect = () => setConnected(false);
    const onConnectError = (e) => {
      setConnected(false);
      setError(e.message);
    };
    const onUsers = (list) => setUsers(list);

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('connect_error', onConnectError);
    socket.on('users:list', onUsers);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('connect_error', onConnectError);
      socket.off('users:list', onUsers);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [serverUrl, myId, myName]);

  if (!myId) {
    return (
      <div>
        Пользователь не авторизован (нет <code>userId</code> в localStorage)
      </div>
    );
  }

  return (
    <div>
      <div>
        <span/>
        <strong>Онлайн: {users.length}</strong>
        <span></span>
      </div>

      {error && <div> Ошибка: {error}</div>}

      {users.length === 0 ? (
        <div>Пока никого нет</div>
      ) : (
        <ul>
          {users.map((u) => (
            <li
              key={u.userId}
            >
              <span>
                {(u.userName || '?').charAt(0).toUpperCase()}
              </span>
              <span>{u.userName || 'Без имени'}</span>
              {u.userId === myId && <span>вы</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

