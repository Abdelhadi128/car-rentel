import type { User } from "@/types"
import { createContext, type Dispatch, type SetStateAction } from "react"

type GlobalContextProps = {
    user: User,
    setUser: Dispatch<SetStateAction<User | null>>
}

export const GlobalContext = createContext<GlobalContextProps>(undefined!)