import { useTheme } from "@/providers/theme-provide";
import { Button } from "../ui/button";
import { Moon, Sun } from "lucide-react";

export function ModeToggle(){
    const {setTheme} = useTheme()
    const {theme} = useTheme()

    return (
        <Button variant="outline" size="icon" className="rounded-full size-10" onClick={() => theme === "dark"? setTheme("light") : setTheme('dark')}>
            {theme === "dark" && <Sun className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />}
            {theme === "light" && <Moon className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />}
            <span className="sr-only">Toggle theme</span>
        </Button>
    )
}