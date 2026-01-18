import type { User } from "@/types"
import { useState, type JSX } from "react"
import { GlobalContext } from "./GlobalContex"
import { getUserFromLS } from "@/actions"
import { Outlet } from "react-router-dom"

export const GlobalProvider = ({children = <Outlet/>}: Props) => {
    const [user, setUser] = useState<User | null>(getUserFromLS)

    return (
        <GlobalContext.Provider value={{ user, setUser }}>
            {children}
        </GlobalContext.Provider>
    )
}

type Props = {
    children?: JSX.Element
}