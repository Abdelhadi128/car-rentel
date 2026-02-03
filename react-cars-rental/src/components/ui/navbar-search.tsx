import { useCars } from "@/context/carContext"
import { Input } from "./input"
import { Button } from "./button"
import { Search } from "lucide-react"

export default function NavbarSearch() {
  const { searchQuery, setSearchQuery } = useCars()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex items-center w-full gap-2">
        <Input value={searchQuery} onChange={handleChange}className="md:w-full p-5" placeholder="Search cars..." />
        {/* <Button type="submit"><Search /></Button>  */}
      </form>
    </div>
  )
}
