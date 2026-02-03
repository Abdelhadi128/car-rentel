import api from '../api'
import { type UpdateUserData } from '@/types'

export const userService ={
    // Get all users
    getAll : async () => {
        const res = await api.get('/api/users');
        return res.data ;
    },
    
    // Update user profile
    updateProfile : async (id:number, data) => {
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
    deleteUser : async(id: number)=>{
        return await api.delete(`/api/users/${id}`);
    }
}