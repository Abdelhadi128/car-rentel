import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { ModeToggle } from "../ui/mode-toggle";

export default function NavBar() {
    const location = useLocation();
    const [openMenu, setOpenMenu] = useState(false);
    // const [isVisible, setIsVisible] = useState(false); // Removed if not used, or keep for scroll logic later

    const navElements = [
        { path: "/", element: "Home" },
        { path: "/about", element: "About" },
        { path: "/login", element: "Login" },
        { path: "/register", element: "Register" }
    ];

    // Handle scroll to show/hide navbar (Uncomment if needed)
    // useEffect(() => {
    //     const handleScroll = () => {
    //         if (window.scrollY > 50) {
    //             setIsVisible(true);
    //         } else {
    //             setIsVisible(false);
    //         }
    //     };

    //     window.addEventListener("scroll", handleScroll);
    //     return () => window.removeEventListener("scroll", handleScroll);
    // }, []);

    return (
        <nav
            className={`
                fixed top-0 left-0 w-full z-50 transition-transform duration-300 ease-in-out
                border-b border-border/40 bg-background/80 backdrop-blur-md
            `}
        >
            <div className="flex flex-col items-center w-full relative">
                <div className="flex px-5 md:container items-center justify-between py-4 w-full">
                    
                    {/* 1. LEFT: Logo */}
                    {/* Added md:flex-1 to take up equal space on the left side of desktop */}
                    <div className="flex items-center justify-start w-auto md:flex-1">
                        <div className="flex items-center group cursor-pointer">
                            <div className="relative rounded-full p-1 bg-linear-to-tr from-primary/20 to-transparent group-hover:from-primary/40 transition-all duration-500">
                                <img
                                    src="/logo.png"
                                    alt="Logo"
                                    className="h-8 w-8 md:h-10 md:w-10 rounded-full object-cover bg-background"
                                />
                            </div>
                        </div>
                    </div>

                    {/* 2. MIDDLE: Navigation Links */}
                    {/* Removed absolute positioning. Added flex-1 and justify-center to center links. */}
                    <div className="hidden md:flex flex-1 justify-center items-center z-10">
                        <ul className="flex items-center gap-1 bg-muted/40 px-1 py-1 rounded-full border border-border/50 shadow-sm">
                            {navElements.map((navElement) => {
                                const isActive = location.pathname === navElement.path;
                                return (
                                    <li key={navElement.path}>
                                        <Link
                                            to={navElement.path}
                                            className={`
                                                relative block px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                                                ${isActive
                                                    ? "text-primary bg-primary/10 shadow-sm"
                                                    : "text-muted-foreground hover:text-primary hover:bg-accent/50"
                                                }
                                            `}
                                        >
                                            {navElement.element}
                                            {isActive && (
                                                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                                            )}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* 3. RIGHT: Mode Toggle / Mobile Menu */}
                    {/* Added md:flex-1 to take up equal space on the right side of desktop */}
                    <div className="flex items-center justify-end w-auto md:flex-1">
                        {/* Desktop Toggle */}
                        <div className="hidden md:block">
                            <ModeToggle />
                        </div>

                        {/* Mobile Menu Toggle */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setOpenMenu(!openMenu)}
                                className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-md hover:bg-accent"
                                aria-label="Toggle menu"
                            >
                                {openMenu ? <X size={28} /> : <Menu size={28} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                {openMenu && (
                    <div className="md:hidden w-full border-t border-border bg-background/95 backdrop-blur-xl absolute top-full left-0 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
                        <ul className="flex flex-col gap-2 p-6">
                            {navElements.map((navElement) => {
                                const isActive = location.pathname === navElement.path;
                                return (
                                    <li key={navElement.path}>
                                        <Link
                                            to={navElement.path}
                                            onClick={() => setOpenMenu(false)} // Close menu on click
                                            className={`
                                                flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 border block
                                                ${isActive
                                                    ? "bg-primary/10 border-primary/20 text-primary font-medium"
                                                    : "border-transparent hover:bg-accent/50 text-muted-foreground hover:text-foreground"
                                                }
                                            `}
                                        >
                                            {navElement.element}
                                            {isActive && (
                                                <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(42,198,158,0.6)]" />
                                            )}
                                        </Link>
                                    </li>
                                );
                            })}
                            <li className="mt-4 pt-4 border-t border-border flex justify-center">
                                <ModeToggle />
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </nav>
    );
}