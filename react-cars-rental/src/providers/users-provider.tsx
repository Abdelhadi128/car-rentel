import { useState } from "react";
// import api from "@/services/api";
import { userService } from "@/services/user/userService";
import type { AdminUpdate, CreateUserData, User } from "@/types/users";
import type { UsersContextType } from "@/types";
import { UsersContext } from "@/context/usersContext";
import api from "@/services/api";

export function UsersProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[] | []>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const getAllUsers = async () => {
    setLoading(true);
    try {
      const res = await userService.getAll();
      setUsers(res.data);
      return { success: true };
    } catch (error: any) {
      const message =
        error?.response?.data?.message || "Failed to fetch users";
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (id: number, data: AdminUpdate) => {
    try {
      const updatedUser = await userService.updateProfile(id, data);
      setUsers((prev) =>
        prev?.map((u) => (u.id === id ? updatedUser.data : u))
      );
      return { success: true };
    } catch (error: any) {
      const message = error?.response?.data?.message || "Failed to update user";
      return { success: false, message };
    }
  };

  const deleteSpecificUser = async (id: number) => {
    try {
      await userService.deleteUser(id);
      setUsers((prev) => prev?.filter((u) => u.id !== id));
      return { success: true };
    } catch (error: any) {
      const message =
        error?.response?.data?.message || "Failed to delete user";
      return { success: false, message };
    }
  };

  const createUser = async (data: AdminUpdate) => {
    try {
        const res = await api.post('/api/users', data)
        setUsers((prev)=>( prev ? [...prev, res.data.data] : [res.data.data]))
        return {success: true}
    }catch(error){
        const message = error?.response?.data?.message || 'Failed to create user'
        return {success: false, message}
    }
    
  }

  const value: UsersContextType = {
    users,
    setUsers,
    loading,
    getAllUsers,
    updateUser,
    deleteUser: deleteSpecificUser,
    createUser
  };

  return (
    <UsersContext.Provider value={value}>
      {children}
    </UsersContext.Provider>
  );
}
