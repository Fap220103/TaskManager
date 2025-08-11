import { useEffect, useState } from 'react';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    console.log('useEffect gọi API...');
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
      });
  }, [reload]); 

  const handleReload = () => {
    setReload((prev) => prev + 1);
  };

  return (
    <div>
      <h2>Danh sách người dùng</h2>
      <button onClick={handleReload}>Tải lại dữ liệu</button>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - 📧 {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
