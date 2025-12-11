

import { useState } from 'react';
import { Virtuoso } from 'react-virtuoso';
import './App.css';
import { useGetUsersQuery, useCreateUserMutation, useUpdateUserMutation } from './services/userApi';

function App() {
  const { data: users, isLoading, error } = useGetUsersQuery();
  const [createUser, { isLoading: isAdding }] = useCreateUserMutation();
  const [updateUser] = useUpdateUserMutation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [addError, setAddError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddError(null);
    if (!name.trim() || !email.trim()) {
      setAddError('Vui lòng nhập đủ tên và email!');
      return;
    }
    try {
      await createUser({ name, email }).unwrap();
      setName('');
      setEmail('');
    } catch (err: any) {
      setAddError(err?.data?.message || 'Lỗi khi thêm user!');
    }
  };

  // Hàm tạo tên và email ngẫu nhiên
  const randomUserData = () => {
    return {
      name: `User${Math.floor(Math.random() * 10000)}`,
      email: `user${Math.floor(Math.random() * 10000)}@mail.com`,
    };
  };

  const handleAddRandom = async () => {
    setAddError(null);
    const { name, email } = randomUserData();
    try {
      await createUser({ name, email }).unwrap();
    } catch (err: any) {
      setAddError(err?.data?.message || 'Lỗi khi thêm user!');
    }
  };

  const handleEditRandom = async (id: number) => {
    setAddError(null);
    setEditingId(id);
    const { name, email } = randomUserData();
    try {
      await updateUser({ id, data: { name, email } }).unwrap();
    } catch (err: any) {
      setAddError(err?.data?.message || 'Lỗi khi sửa user!');
    } finally {
      setTimeout(() => setEditingId(null), 1000);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h1>User List</h1>
      <form onSubmit={handleAddUser} style={{ marginBottom: 24, display: 'flex', gap: 8 }}>
        <input
          type="text"
          placeholder="Tên"
          value={name}
          onChange={e => setName(e.target.value)}
          style={{ flex: 1, padding: 8 }}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" disabled={isAdding} style={{ padding: '8px 16px' }}>
          {isAdding ? 'Đang thêm...' : 'Add'}
        </button>
        <button type="button" onClick={handleAddRandom} disabled={isAdding} style={{ padding: '8px 16px' }}>
          {isAdding ? '...' : 'Add Random'}
        </button>
      </form>
      {addError && <div style={{ color: 'red', marginBottom: 12 }}>{addError}</div>}
      {isLoading && <p>Đang tải danh sách user...</p>}
      {error && <p>Lỗi khi tải user!</p>}
      {users && users.length > 0 ? (
        <Virtuoso
          style={{ height: 500, border: '1px solid #eee', borderRadius: 8 }}
          totalCount={users.length}
          itemContent={index => {
            const user = users[index];
            return (
              <div style={{ padding: 16, borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} key={user.id}>
                <div>
                  <strong>{user.name}</strong>
                  <div>Email: {user.email}</div>
                  <div>ID: {user.id}</div>
                </div>
                <button onClick={() => handleEditRandom(user.id)} style={{ padding: '6px 12px' }} disabled={editingId === user.id}>
                  {editingId === user.id ? 'Đang sửa...' : 'Edit Random'}
                </button>
              </div>
            );
          }}
        />
      ) : !isLoading && <p>Không có user nào.</p>}
      <hr style={{ margin: '32px 0' }} />
      <p>Demo RTK Query + react-virtuoso (infinite list).</p>
    </div>
  );
}

export default App
