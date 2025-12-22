import NavBar from "@/components/layouts/navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <main>
            <NavBar/>
            <Outlet/>
            <footer style={{ 
                padding: '20px', 
                backgroundColor: '#333', 
                color: 'white', 
                textAlign: 'center' 
            }}>
                © 2024 My App. All rights reserved.
            </footer>
        </main>
    )
}
