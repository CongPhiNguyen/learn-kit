export type User = {
  id: number;
  name: string;
  email: string;
}

export interface Api {
  /** Tạo user mới */
  createUser(body: { name: string; email: string }): Promise<User>;
  /** Lấy danh sách user */
  getUsers(): Promise<User[]>;
  /** Lấy user theo id */
  getUser(id: number): Promise<User>;
  /** Cập nhật user */
  updateUser(id: number, body: { name?: string; email?: string }): Promise<User>;
  /** Xóa user */
  deleteUser(id: number): Promise<void>;
}

// Example endpoint URLs:
// POST   /users         -> createUser
// GET    /users         -> getUsers
// GET    /users/:id     -> getUser
// PUT    /users/:id     -> updateUser
// DELETE /users/:id     -> deleteUser
