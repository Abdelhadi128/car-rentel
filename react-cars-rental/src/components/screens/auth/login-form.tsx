
import { Button } from "@/components/ui/button";
import { H1 } from "@/components/ui/typography";
import { useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import axios from "axios";

export default function SignupForm() {
    const email = useRef<HTMLInputElement>()
    const password = useRef<HTMLInputElement>()

    const [errors, setErrors] = useState({fullName:"", gender: "", email: "", password: ""})
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    const handleSubmit = async (e: React.FormEvent)=>{
        e.preventDefault()
        const emailValue = email.current?.value || ""

        if(!emailValue){
            setErrors((prev)=>({...prev, email: "Email is required"}))
            return;
        }else if(!emailRegex.test(emailValue)){
            setErrors((prev)=>({...prev, email: "Please enter a valid email address"}))
            return;
        }else{
            setErrors((prev)=>({...prev, email: ""}))
        }

        if(!password.current.value){
            setErrors((prev)=>({...prev, password: "Password is required"}))
            return;
        }else{
            setErrors((prev)=>({...prev, password: ""}))
        }
        
        const formData = {
            email: email.current?.value,
            password: password.current?.value,
        }

        try{
            const response = await axios.post('http://localhost:8000/api/login', formData);
            console.log(response);
        }catch(error){
            console.error("There was an error!", error);
        }

    }
    return (
        <div className="w-full sm:w-8/12 md:w-5/12 z-20 py-10 my-10 rounded-2xl bg-white/70 dark:bg-neutral-900/70">
            <H1 className="text-center">Login to your account</H1>
            <form action="" className="p-5 w-full">

                {/*Email*/}
                <div className="mb-6">
                    <label htmlFor="email" className="block mb-2.5 text-sm font-medium text-gray-900 dark:text-gray-100">Email address</label>
                    <Input className="bg-gray-50" ref={email} type="text    " id="email" name="email"  placeholder="john.doe@company.com" required />
                    {errors.email && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.email}</p>}
                </div> 

                {/*Password*/}
                <div className="mb-6">
                    <label htmlFor="password" className="block mb-2.5 text-sm font-medium text-gray-900 dark:text-gray-100">Password</label>
                    <Input className="bg-gray-50" ref={password} type="password" id="password" name="password" placeholder="•••••••••" required />
                    {errors.password && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.password}</p>}
                </div> 

                <Button type="submit" className="w-full" onClick={(e)=>handleSubmit(e)}>Sign in</Button>
                
                <p className="mt-4 text-sm text-gray-700 dark:text-gray-300">
                    Already have an account?
                    <span className="ml-1 font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                        Sign up
                    </span>
                </p>
            </form>
        </div>
    )
}

