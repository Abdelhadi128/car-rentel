import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCars } from "@/context/carContext";
import { CarsService } from "@/services/cars/cars";
import type { Car } from "@/types/car";
import toast from "react-hot-toast";

export default function CarCard({car}: {car: Car}) {
    const {setCars} = useCars()
    const handleDeleteEvent = async (id: number)=> {
        try{
            await CarsService.deleteCar(id)
            toast.success('Car deleted successfully')
        }catch(error){
            const message = error?.response?.data?.message
            toast.error(message)
        }
    }

    const handleUpdateEvent = (id: number)=>{
        try{
            const res
        }catch(error){
            const message = error?.response?.data?.message
            toast.error(message)
        }
    }
  return (
    <Card className="w-full max-w-sm cursor-pointer transition-all duration-300 border-border/40 hover:border-primary/50 hover:shadow-[0_10px_40px_-10px_rgba(160,84,241,0.2)] hover:-translate-y-1 overflow-hidden group rounded-3xl bg-white dark:bg-neutral-900">
        {/* Image Section - Design Updated (Taller and cleaner) */}
        <div className="w-full h-64 overflow-hidden bg-muted relative">
            <img 
            src={car.image_url}
            alt={car.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            {/* Visual flair: gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
        </div>
        <CardContent className="p-6">
            <CardHeader>
                <CardTitle className="text-xl font-bold leading-tight truncate text-foreground">{car.name}</CardTitle>
                <p className="text-sm text-muted-foreground font-medium mt-1">{car.license_id}</p>
            </CardHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-3">
                <Button className="bg-red-500 text-white" onClick={()=>handleDeleteEvent(car.id)}>Delete</Button>
                <Button className="bg-blue-600 text-white" onClick={()=>{}}>Update</Button>
            </div>
        </CardContent>
    </Card>
  )
}
