import api from '../api'
import { type UpdateUserData, type User } from '@/types'

export const userService ={
    // Update user profile
    updateProfile : async (id:number, data: UpdateUserData) => {
        const res = await api.put(`/api/users/${id}`, data);
        return res.data;
    },

    // Update user avatar
    updateAvatar: async (image: File)=> {
        const formData = new FormData();
        formData.append('image', image)
        const res = await api.post('/api/user/avatar', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        })
        return res.data
    },

    // Delete account
    DeleteAccount : async(password: string)=>{
        await api.delete(`/api/users`, {
            data: {password}
        })
    }
}