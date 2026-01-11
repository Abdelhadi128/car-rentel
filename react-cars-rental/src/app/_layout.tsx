import Footer from "@/components/layouts/footer";
import NavBar from "@/components/layouts/navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <main>
            <NavBar/>
            <div className="mt-18">
                <Outlet/>
            </div>
            <footer className="w-full h-20 dark:bg-primary">
                <p className="text-xs text-muted-foreground text-center md:text-left">
                    © {2026} CarRental. All rights reserved. Made with 💜.
                </p>
            </footer>
        </main>
    )
}
