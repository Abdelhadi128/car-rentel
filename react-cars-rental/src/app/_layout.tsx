import Footer from "@/components/layouts/footer";
import NavBar from "@/components/layouts/navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <main>
            <NavBar/>
            <div className="">
                <Outlet/>
            </div>
            <Footer/>
        </main>
    )
}
