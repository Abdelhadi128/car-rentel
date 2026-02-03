import { Button } from "@/components/ui/button"
import { DialogClose, DialogFooter, DialogHeader, Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useUsers } from "@/hooks/useUsers"
import type { AdminUpdate, User } from "@/types"
import { useState } from "react"
import toast from "react-hot-toast"

export default function UpdateUserForm({user, trigger}: {user: User, trigger?: React.ReactNode}) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm ] = useState<AdminUpdate>({
    first_name: user.first_name,
    last_name: user.last_name,
    email: user.email,
    phone: user.phone,
    role: user.role
  })

  const [errors, setErrors] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    role: ""
  })

  const {updateUser} = useUsers()

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=> {
    const {value, name} = e.target

    setForm((prev)=>({...prev, [name]: value.trim()}))

    setErrors((prev)=> ({...prev, [name]: ""}))
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleValidate = () => {
    const newErrorState: any = {}

    if(!form.first_name ) newErrorState.first_name = "First name is required"
    if(!form.last_name) newErrorState.last_name = "Last name is required"
    if(!form.phone) newErrorState.phone = "Phone number is required"
    if(!form.role) newErrorState.role = "Rola is required"
    if(!form.email){
      newErrorState.email = "Email is required"
    }else if(!emailRegex.test(form.email)){
      newErrorState.email = "Invalid email address"
    }

    if(Object.keys(newErrorState).length > 0){
      setErrors((prev)=>({...prev, ...newErrorState}))
      setLoading(false)
      return
    }
  }

  const handleUpdate = async (e:React.FormEvent, id: number)=> {
    e.preventDefault()

    setLoading(true)
    handleValidate()

    const result = await updateUser(id, form)
    if(result.success){
      toast.success('User updated successfully')
    }else{
      toast.error(result.message as string)
    }
    setLoading(false)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen} >
      <DialogTrigger asChild>
        <Button className="bg-blue-500 text-white" disabled={loading}>Update</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-3xl text-center">Update user</DialogTitle>

          <div className="grid gap-4 mt-4">
            {/* First name */}
            <div className="grid gap-1">
              <Label htmlFor="first_name">First name</Label>
              <Input
                id="first_name"
                name="first_name"
                value={form.first_name}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.first_name && (
                <p className="text-sm text-red-500">{errors.first_name}</p>
              )}
            </div>

            {/* Last name */}
            <div className="grid gap-1">
              <Label htmlFor="last_name">Last name</Label>
              <Input
                id="last_name"
                name="last_name"
                value={form.last_name}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.last_name && (
                <p className="text-sm text-red-500">{errors.last_name}</p>
              )}
            </div>

            {/* Email */}
            <div className="grid gap-1">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div className="grid gap-1">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.phone && (
                <p className="text-sm text-red-500">{errors.phone}</p>
              )}
            </div>

            {/* Role */}
            <div className="grid gap-1">
              <Label htmlFor="role">Role</Label>
              <Input
                id="role"
                name="role"
                value={form.role}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.role && (
                <p className="text-sm text-red-500">{errors.role}</p>
              )}
            </div>
          </div>
        </DialogHeader>

        <DialogFooter >
          <DialogClose asChild>
            <Button variant="outline" disabled={loading} onClick={()=>setOpen(false)} className="flex-1">Cancel</Button>
          </DialogClose>

          <Button type="submit" disabled={loading} onClick={ (e)=>handleUpdate(e, user.id) } className="flex-1">
            {loading ? 'Updating...' : 'Update'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
