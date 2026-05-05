import CarCard from "@/components/screens/admin-screens/car-card"
import CreateNewCar from "@/components/screens/admin-screens/create-new-car"
import NavbarSearch from "@/components/ui/navbar-search"
import { useCars } from "@/context/carContext"
import { CircleX } from "lucide-react"

export default function CarsPage() {
  const {cars, filteredCars} = useCars()
  const list = filteredCars ?? cars
  return (
    <div className="p-4 mt-24">
        <div className="flex flex-col items-center">
          <div className="container flex justify-between mb-6">
            <div className="hidden md:flex items-center w-full">
              <NavbarSearch />
            </div>
            <div>
              <CreateNewCar/>
            </div>
          </div>
        </div>
        {list.length > 0 ?
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              
                {list.map((car)=>(
                    <CarCard key={car.id} car={car} />
                ))}
          </div> 
          :
          <div className="flex-1 min-h-screen flex flex-col justify-center items-center">
            <CircleX size={70}/>
          </div>
        }
    </div>
  )
}
