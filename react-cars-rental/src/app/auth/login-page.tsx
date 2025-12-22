import AuthScreen from "@/components/screens/auth/auth-screen/auth-screen";

export default function LoginPage({authType}:{authType: 'login' | 'register'}) {
    return (
        <main className="max-w-screen h-full relative flex flex-col justify-center items-center dark:bg-neutral-900">
            <AuthScreen authType={authType}/>
        </main>
    )
}
