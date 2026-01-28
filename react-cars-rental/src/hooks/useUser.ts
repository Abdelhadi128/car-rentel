import { useAuth } from "@/context/AuthContext"
import { userService } from "@/services/user/userService"
import type { UpdateUserData } from "@/types"
import { useState } from "react"

export const useUser = ()=> {
    const {user, setUser} = useAuth()
    const [loading, setLoading] = useState<boolean>(false)

    const updateProfile = async (id:number, data: UpdateUserData)=> {
        setLoading(true)

        try{
            const updatedUser = await userService.updateProfile(id, data)
            setUser(updatedUser?.data )
            return {success:true, user: updatedUser?.data}
        }catch(error: any){
            const message = error?.response?.data?.message || 'Faild to update profile'
            return {success: false, error: message}
        }finally{
            setLoading(false)
        }
    }

    const updateAvatar = async (file: File)=> {
        setLoading(true)
        try{
            const updatedUser = await userService.updateAvatar(file)
            setUser(updatedUser?.data)
            return {success:true, user: updatedUser?.data}
        }catch(error: any){
            const message = error?.response?.data?.message || 'Field to updated image'
            return {success: true, error: message}
        }finally{
            setLoading(false)
        }
    }

    return { loading, updateProfile, updateAvatar}
}