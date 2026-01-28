import Footer from "@/components/layouts/footer";
import NavBar from "@/components/layouts/navbar";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { Outlet } from "react-router-dom";

export default function Layout() {
    const {loading} = useAuth()
    return (
        <main className={cn("relative w-full overflow-hidden flex flex-col", loading && "overflow-y-hidden h-screen")}>
            <NavBar/>
            <div className="">
                <Outlet/>
            </div>
            <Footer/>
        </main>
    )
}
