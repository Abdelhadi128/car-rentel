import UpdateUserForm from "@/components/screens/admin-screens/update-user-form"
import Loading from "@/components/screens/loading"
import { Button } from "@/components/ui/button"
import ConfirmDeleteDialog from "@/components/ui/confirm-delete-dialog"
import { H1, H2 } from "@/components/ui/typography"
import { useUsers } from "@/hooks/useUsers"
import { useEffect } from "react"
import toast from "react-hot-toast"

export default function UsersPage() {
    const {users, loading, getAllUsers, deleteUser} = useUsers()
    useEffect(()=> {
        getAllUsers()
    }, [])

    const removeUser = async (id: number)=>{
        const result = await deleteUser(id)
        console.log(result)
        if(result.success){
            toast.success("User deleted successfully")
        }else{
            toast.error(result.message || "Failed to delete user")
        }
    }

  return (
    <div className="mt-24">
        {/* <div> 
            SEARCH    
        </div> */}

        <H1 className="text-2xl font-bold mb-4 text-center">Users</H1>
        {loading ? <Loading/> :
            users && users.length > 0 ? 
                <table className="table-auto w-full border-collapse border border-gray-200 dark:border-gray-700">
                    <thead>
                        <tr>
                            <th className="border px-4 py-2">ID</th>
                            <th className="border px-4 py-2">First name</th>
                            <th className="border px-4 py-2">Last name</th>
                            <th className="border px-4 py-2">Email</th>
                            <th className="border px-4 py-2">Created at</th>
                            <th className="border px-4 py-2">Delete</th>
                            <th className="border px-4 py-2">Update</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users?.map(user => (
                            <tr key={user.id}>
                                <td className="border px-4 py-2">{user.id}</td>
                                <td className="border px-4 py-2">{user.first_name}</td>
                                <td className="border px-4 py-2">{user.last_name}</td>
                                <td className="border px-4 py-2">{user.email}</td>
                                <td className="border px-4 py-2">{new Date(user.created_at).toLocaleDateString()}</td>
                                <td className="border px-4 py-2">
                                    <ConfirmDeleteDialog 
                                        trigger={<Button className="bg-red-500 text-white">Delete</Button>}
                                        onConfirm={()=> removeUser(user.id)}
                                    />
                                </td>
                                <td className="border px-4 py-2 flex">
                                    <UpdateUserForm user={user}/>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            :
            (<div className="w-full h-full flex flex-col items-center justify-center">
                <H2 className="text-xl font-semibold">No users found.</H2>
            </div>)
            
        }
    </div>
  )
}
