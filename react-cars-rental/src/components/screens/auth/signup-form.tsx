
import { Button } from "@/components/ui/button";
import { H1 } from "@/components/ui/typography";
import { useRef, useState } from "react";
import { Input } from "@/components/ui/input";

export default function SignupForm() {
    const fullName = useRef<HTMLInputElement>()
    const gender = useRef<HTMLSelectElement>()
    const email = useRef<HTMLInputElement>()
    const password = useRef<HTMLInputElement>()
    const conformPassword = useRef<HTMLInputElement>()

    const [errors, setErrors] = useState({fullName:"", gender: "", email: "", password: ""})
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    const handleSubmit = (e)=>{
        e.preventDefault()
        const emailValue = email.current?.value || ""

        if(!fullName.current.value){
            setErrors((prev)=>({...prev, fullName: "Full name is required"}))
        }else{
            setErrors((prev)=>({...prev, fullName: ""}))
        }

        if(!gender.current.value){
            console.log( gender.current.value? true: false);
            setErrors((prev)=>({...prev, gender: "Gender is required"}))
        }else{
            setErrors((prev)=>({...prev, gender: ""}))
        }

        if(!emailValue){
            setErrors((prev)=>({...prev, email: "Email is required"}))
        }else if(!emailRegex.test(emailValue)){
            setErrors((prev)=>({...prev, email: "Please enter a valid email address"}))
        }else{
            setErrors((prev)=>({...prev, email: ""}))
        }

        if(!password.current.value){
            setErrors((prev)=>({...prev, password: "Password is required"}))
        }else if(password.current.value !== conformPassword.current.value){
            setErrors((prev)=>({...prev, password: "Passwords do not match"}))
        }else{
            setErrors((prev)=>({...prev, password: ""}))
        }
        //submit form

    }
    return (
        <div className="w-full sm:w-8/12 md:w-5/12 z-20 py-10 my-10 rounded-2xl bg-white/70 dark:bg-neutral-900/70">
            <H1 className="text-center">Create account</H1>
            <form action="" className="p-5 w-full">

                {/*Full name*/}
                <div className="mb-6">
                    <label htmlFor="fullName" className="block mb-2.5 text-sm font-medium text-gray-900 dark:text-gray-100">Full Name</label>
                    <Input className="bg-gray-50" ref={fullName} type="text" id="fullName" name="fullName"  placeholder="Your full name" required />
                    {errors.fullName && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.fullName}</p>}
                </div> 

                {/*Gender*/}
                <div className="mb-6">
                    <label htmlFor="gender" className="block mb-2.5 text-sm font-medium text-gray-900 dark:text-gray-100">Email address</label>
                    <select ref={gender} name="gender" id="gender" className="block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 px-3 py-2.5 text-sm text-gray-900 dark:text-gray-100 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-400 dark:focus:ring-blue-400">
                        <option value="" disabled selected>
                            Select gender
                        </option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                    {errors.gender && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.gender}</p>}
                </div> 

                {/*Email*/}
                <div className="mb-6">
                    <label htmlFor="email" className="block mb-2.5 text-sm font-medium text-gray-900 dark:text-gray-100">Email address</label>
                    <Input className="bg-gray-50" ref={email} type="text" id="email" name="email"  placeholder="john.doe@company.com" required />
                    {errors.email && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.email}</p>}
                </div> 

                {/*Password*/}
                <div className="mb-6">
                    <label htmlFor="password" className="block mb-2.5 text-sm font-medium text-gray-900 dark:text-gray-100">Password</label>
                    <Input className="bg-gray-50" ref={password} type="password" id="password" name="password" placeholder="•••••••••" required />
                    {errors.password && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.password}</p>}
                </div> 

                {/*conform password*/}
                <div className="mb-6">
                    <label htmlFor="condorm-password" className="block mb-2.5 text-sm font-medium text-gray-900 dark:text-gray-100">Conform Password</label>
                    <Input className="bg-gray-50" ref={conformPassword} type="password" id="condorm-password" name="condorm-password" placeholder="•••••••••" required />
                </div> 

                {/*profile pucture*/}
                <div className="mb-6">
                    <label htmlFor="profile" className="block mb-2.5 text-sm font-medium text-gray-900 dark:text-gray-100">Profile</label>
                    <Input className="bg-gray-50" type="file" id="profile" name="profile" required />
                </div> 

                <Button type="submit" className="w-full" onClick={(e)=>handleSubmit(e)}>Sign in</Button>
                
                <p className="mt-4 text-sm text-gray-700 dark:text-gray-300">
                    Already have an account?
                    <span className="ml-1 font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                        Log in
                    </span>
                </p>
            </form>
        </div>
    )
}

