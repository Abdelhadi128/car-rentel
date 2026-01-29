import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { H1 } from "@/components/ui/typography";
import { useAuth } from "@/context/AuthContext";
import { useUser } from "@/hooks/useUser";
import { Camera } from "lucide-react";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
    const {user} = useAuth()
    const { updateProfile, updateAvatar} = useUser()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [preview, setPreview] = useState<string | null>(null)
    const [form, setForm] = useState({
        firstName: user.first_name || "",
        lastName: user.last_name || "",
        email: user.email || "",
        phone: user.phone || "",
    });
    const [errors, setErrors] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
    });

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    useEffect(()=> {
        if(preview){
            URL.revokeObjectURL(preview)
        }
    }, [preview])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=> {
        const {name, value} = e.target;

        setForm((prev)=> ({...prev, [name]: value}))

        if(errors[name as keyof typeof errors]){
            setErrors((prev)=> ({
                ...prev, [name]: ""
            }))
        }
    }

    const handleImageInput = async (e: React.ChangeEvent<HTMLInputElement>)=>{
        const file = e.target.files?.[0]

        if(file){
            if(file.size > 2048 * 1024){
                toast.error("Image must be less than 2MB")
                return
            }

            const validType = ['png', 'jpg', 'jpej', 'svg+xml']

            if(validType.includes(file.type)){
                toast.error("Invalid file type")
                return
            }

            const previewURL = URL.createObjectURL(file)
            setPreview(previewURL)
            const result = await updateAvatar(file)

            if(result.success){
                toast.success('Image updated successfully')
            }else{
                toast.error(result.error)
            }
        }
    }

    const handleSubmit = async (e: React.FormEvent)=>{
        e.preventDefault()

        setErrors({
            firstName: !form.firstName ? "First name is required" : "",
            lastName: !form.lastName ? "Last name is required" : "",
            phone: !form.phone ? "Phone is required" : "",
            email: !form.email
                ? "Email is required"
                : !emailRegex.test(form.email)
                ? "Invalid email address"
                : "",
        });

        setIsSubmitting(true);
        if (
            !form.email ||
            !form.firstName ||
            !form.lastName ||
            !form.phone
        ) {
            setIsSubmitting(false);
            return;
        }

        try{
            const formData = {'first_name': form.firstName, "last_name": form.lastName, "email": form.email, "phone": form.phone}
            const result = await updateProfile(user.id, formData)
            if(result.success){
                toast.success('Profile updated successfuly')
            }else{
                toast.error(result.error)
            }
        }catch(error){
            console.log(error)
        }finally{
            setIsSubmitting(false)
        }
    }
    console.log(user)
    return (
        <div className="h-full min-h-screen w-full mt-20 bg-primary-50 dark:bg-neutral-900 flex flex-col items-center justify-center p-5">
            <H1 className="bg-linear-to-r from-primary-500 to-primary-600 dark:from-primary-400 dark:to-primary-600 bg-clip-text text-transparent">Profile Page</H1> 
            <form className="space-y-5 w-full sm:w-9/12 md:w-7/12 lg:w-1/2" onSubmit={handleSubmit}>
                <div className="mt-3 w-full flex flex-col items-center">
                    <div className="relative flex flex-1 items-center">
                        <img
                            src={user.avatar_url ? user.avatar_url : '/public/images/default_profile.jpg'}
                            alt="Preview"
                            className="w-36 h-36 object-cover rounded-full border-2 border-gray-300"
                        />
                        <span className="p-1 w-9/12 rounded-2xl flex justify-center items-center gap-2 overflow-hidden text-neutral-950/70 dark:text-neutral-600 bg-neutral-400/40 dark:bg-neutral-700/40  absolute -bottom-2 right-3.5">
                            <Camera className="dark:text-white" />
                            <p className="dark:text-white font-medium">Edit</p>
                            <Input 
                                disabled={isSubmitting}
                                name="image"
                                type="file" 
                                className="absolute border-none z-10 opacity-0" 
                                accept="png,jpeg,jpg,svg+xml"
                                onChange={handleImageInput}
                            />
                        </span>
                    </div>
                </div>
                <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">First name</label>
                    <Input
                        disabled={isSubmitting}
                        name="firstName"
                        value={form.firstName}
                        placeholder="John"
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">Last name</label>
                    <Input
                        disabled={isSubmitting}
                        name="lastName"
                        value={form.lastName}
                        placeholder="Doe"
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">Email</label>
                    <Input
                        disabled={isSubmitting}
                        type="email"
                        name="email"
                        value={form.email}
                        placeholder="john@doe.com"
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">Phone</label>
                    <Input
                        disabled={isSubmitting}
                        type="tel"
                        name="phone"
                        value={form.phone}
                        placeholder="+212 000-000-000"
                        onChange={handleChange}
                    />
                </div>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Updating..." : "Update"}
                </Button>
            </form>
        </div>
    )
}
