import { useState } from 'react';
import List from './List';
import Details from './Details';

export default function UserPage() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const handleSelect = (user) => {
    setSelectedUser(user);
    setSelectedUserId(user.id);
  };

  return (
    <div className="user-page">
      <List onSelect={handleSelect} selectedUserId={selectedUserId} />
      <Details info={selectedUser} />
    </div>
  );
}