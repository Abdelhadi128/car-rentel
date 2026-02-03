import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, LogOut, User, LayoutDashboard, History } from "lucide-react";
import { useState } from "react";
import { ModeToggle } from "../ui/mode-toggle";
import { useAuth } from "@/context/AuthContext";
import Loading from "../screens/loading";
import { Button } from "../ui/button";
import NavbarSearch from "../ui/navbar-search";

export default function NavBar() {
    const location = useLocation();
    const [openMenu, setOpenMenu] = useState(false);
    const { user, logout, loading } = useAuth();
    const navigate = useNavigate();

    const guestNavElements = [
        { path: "/", element: "Home" },
        { path: "/about", element: "About" },
        { path: "/login", element: "Login" },
        { path: "/register", element: "Register" }
    ];

    const userNavElements = [
        { path: "/", element: "Home" },
        { path: "/dashboard", element: "Dashboard", icon: LayoutDashboard },
        {path: '/reservation-historique', element: 'Historique', icon: History},
        { path: "/profile", element: "Profile", icon: User },
    ];

    const AdminNavElements = [
        {path: '/admin', element: 'Dashboard', icon: LayoutDashboard},
        {path: '/admin/cars', element: 'Cars', icon: LayoutDashboard},
        {path: '/admin/users', element: 'Users', icon: User},
        {path: '/admin/reservations', element: 'Reservations', icon: History},
    ]

    // select nav elements based on user authentication status
    const navElements = user ? (user.role === 'admin' ? AdminNavElements : userNavElements) : guestNavElements;
    const handleLogout = async () => {
        await logout();
        setOpenMenu(false);
        navigate('/login');
    };

    if (loading) {
        return <Loading />;
    }

    return (
        <nav
            className={`
                fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out
                bg-white/60 dark:bg-neutral-950/60 backdrop-blur-xl
            `}
        >
            <div className="flex flex-col items-center w-full relative px-6 md:px-0">
                <div className="flex container items-center justify-between py-4 w-full">
                    
                    {/* 1. LEFT: Logo */}
                    <div className="flex items-center justify-start w-auto md:flex-1">
                        <Link to="/" className="group cursor-pointer transition-colors">
                            <img
                                src="/logo.png"
                                alt="Logo"
                                className="h-16 w-16 object-contain transition-transform duration-300 group-hover:scale-110"
                            />
                        </Link>
                    </div>

                    {/* 2. MIDDLE: Navigation Links */}
                    <div className="hidden md:flex flex-1 justify-center items-center z-10">
                        <ul className="flex items-center gap-1 bg-white/40 dark:bg-white/5 px-1.5 py-1.5 rounded-full border border-white/20 dark:border-white/10 shadow-sm backdrop-blur-md">
                            {navElements.map((navElement) => {
                                const isActive = location.pathname === navElement.path;
                                const Icon = navElement.icon;
                                
                                return (
                                    <li key={navElement.path}>
                                        <Link
                                            to={navElement.path}
                                            className={`
                                                relative flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all duration-300
                                                ${isActive
                                                    ? "bg-primary text-primary-foreground shadow-md"
                                                    : "text-neutral-600 dark:text-neutral-300 hover:text-primary hover:bg-white/50 dark:hover:bg-white/10"
                                                }
                                            `}
                                        >
                                            {Icon && <Icon size={16} />}
                                            {navElement.element}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* 3. RIGHT: User Info / Mode Toggle / Mobile Menu */}
                    <div className="flex items-center justify-end w-auto md:flex-1 gap-4">

                        {/* <div className="hidden md:flex items-center">
                            <NavbarSearch />
                        </div> */}

                        {/* Desktop */}
                        {user && (
                            <div className="hidden md:flex items-center">
                                <Button 
                                    className="cursor-pointer px-5 py-4  font-bold text-red-600 bg-red-300 rounded-full dark:bg-red-500/30"
                                    onClick={handleLogout}
                                    title="logout"
                                >
                                    Logout
                                </Button>
                            </div>
                        )}

                        <div className="hidden md:block">
                            <ModeToggle />
                        </div>

                        <button
                            onClick={() => setOpenMenu(!openMenu)}
                            className="md:hidden p-2 text-neutral-600 dark:text-neutral-200 hover:bg-primary/20 rounded-full transition-all"
                            aria-label="Toggle menu"
                        >
                            {openMenu ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                {openMenu && (
                    <div className="md:hidden w-full absolute top-full left-0 mt-2 mx-4 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300 overflow-hidden">
                        <ul className="flex flex-col gap-1 p-2">
                            
                            {/* */}
                            {user && (
                                <>
                                    <li className="px-4 py-3 border-b border-border/50">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                                <User size={20} className="text-primary" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                                                    {user.name}
                                                </p>
                                                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                                    {user.email}
                                                </p>
                                            </div>
                                        </div>
                                    </li>
                                </>
                            )}

                            {/* Navigation Links */}
                            {navElements.map((navElement) => {
                                const isActive = location.pathname === navElement.path;
                                const Icon = navElement.icon;
                                
                                return (
                                    <li key={navElement.path}>
                                        <Link
                                            to={navElement.path}
                                            onClick={() => setOpenMenu(false)}
                                            className={`
                                                flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                                                ${isActive
                                                    ? "bg-primary/10 text-primary font-bold"
                                                    : "text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/5"
                                                }
                                            `}
                                        >
                                            {Icon && <Icon size={18} />}
                                            {navElement.element}
                                        </Link>
                                    </li>
                                );
                            })}

                            {/* Logout Button - Mobile */}
                            {user && (
                                <>
                                    <li className="border-t border-border/50 my-2"></li>
                                    <li>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all duration-200"
                                        >
                                            <LogOut size={18} />
                                            Logout
                                        </button>
                                    </li>
                                </>
                            )}

                            <li className="border-t border-border/50 my-2"></li>
                            <li className="flex justify-center py-2">
                                <ModeToggle />
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </nav>
    );
}