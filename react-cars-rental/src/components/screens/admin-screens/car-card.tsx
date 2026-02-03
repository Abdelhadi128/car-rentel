import { Button } from "@/components/ui/button";
import ConfirmDeleteDialog from "@/components/ui/confirm-delete-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCars } from "@/context/carContext";
import type { Car } from "@/types/car";
import toast from "react-hot-toast";
import UpdateCarForm from "./update-car-form";
import { cn } from "@/lib/utils";
export default function CarCard({car, className}: {car: Car, className?: string}) {
    const {deleteCar} = useCars()
    const handleDeleteEvent = async (id: number)=> {
        const result = await deleteCar(id)
        if(!result.success){
            toast.error(result.message || 'Failed to delete car')
        }else{
            toast.success('Car deleted successfully')
        }
    }

    // const handleUpdateEvent = ()=>{
    //     return <UpdateCarForm car={car} />
    // }
  return (
    <Card className={cn("w-full cursor-pointer transition-all duration-300 border-border/40 hover:border-primary/50 hover:shadow-[0_10px_40px_-10px_rgba(160,84,241,0.2)] hover:-translate-y-1 overflow-hidden group rounded-3xl bg-white dark:bg-neutral-900", className)}>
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-auto">
                <ConfirmDeleteDialog
                    trigger={<Button className="bg-red-500 text-white">Delete</Button>}
                    title="Delete car"
                    description="Are you sure you want to delete this car? This action cannot be undone."
                    confirmText="Delete"
                    cancelText="Cancel"
                    onConfirm={() => handleDeleteEvent(car.id)}
                />
                <UpdateCarForm car={car} />
            </div>
        </CardContent>
    </Card>
  )
}
