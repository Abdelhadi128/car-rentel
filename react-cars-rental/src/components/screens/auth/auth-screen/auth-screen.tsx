import { Activity } from 'react'
import LoginForm from '../login-form'
import SignupForm from '../signup-form'


export default function AuthScreen({authType}:{authType: "login" | "register"}) {
    return (
        <div className="min-w-full mt-23 p-3 flex flex-col items-center justify-center relative bg-white dark:bg-neutral-900">
            <div className="bg-white/50 dark:bg-neutral-900/50 size-full absolute z-10"></div>
            <img src="/images/loginbg.png" className="size-full object-cover absolute" alt="background" />
            <Activity mode={authType === 'login' ? 'visible' : 'hidden'} >
                <LoginForm/>
            </Activity>

            <Activity mode={authType === 'register' ? 'visible' : 'hidden'}>
                <SignupForm/>
            </Activity>
        </div>
    )
}
