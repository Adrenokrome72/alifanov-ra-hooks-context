import { useEffect, useState } from 'react';

export default function List({ onSelect, selectedUserId }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch('https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json')
      .then(response => response.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="user-list">
        <p>Загрузка пользователей...</p>
      </div>
    );
  }

  return (
    <div className="user-list">
      <ul>
        {users.map(user => (
          <li 
            key={user.id} 
            onClick={() => onSelect(user)}
            className={selectedUserId === user.id ? 'selected' : ''}
          >
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}