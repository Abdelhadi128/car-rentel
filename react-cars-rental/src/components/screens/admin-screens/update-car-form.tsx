import { Button } from "@/components/ui/button";
import { DialogContent, Dialog, DialogTrigger, DialogHeader, DialogFooter, DialogClose, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCars } from "@/context/carContext";
import type { Car, UpdateCarData } from "@/types/car";
import { DialogTitle } from "@radix-ui/react-dialog";
import { useState } from "react";
import toast from "react-hot-toast";

export default function UpdateCarForm({car}: {car: Car}) {
    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false)

    const [form, setForm] = useState<UpdateCarData>({
        license_plate: car.license_plate,
        car_type: car.car_type,
        transmission_type: car.transmission_type,
        seats: car.seats,
        name: car.name,
        price_per_day: car.price_per_day,
        status: car.status,
    })

    const [errors, setErrors] = useState({
        license_id: "",
        car_type: "",
        transmission_type: "",
        seats: null,
        name: "",
        price_per_day: null,
        status: "",
        image: ""
    })

    const {updateCar} = useCars()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const {value, name, type} = e.target

        setForm((prev)=> ({...prev, [name]: type == 'number' ? value : value.trim()}))
        
        setErrors((prev)=> ({...prev, [name]: ""}))
    }

    const handleValidation = ()=>{
        const newErrors: any = {}

        if(!form.license_plate) newErrors.license_plate = "License plate is required";
        if(!form.car_type) newErrors.car_type = "Car type is required";
        if(!form.transmission_type) newErrors.transmission_type = "Transmission type is required";
        if(!form.seats) newErrors.seats = "Seats is required";
        if(!form.name) newErrors.name = "Name is required";
        if(!form.price_per_day) newErrors.price_per_day = "price_per_day is required";

        if(Object.keys(newErrors).length > 0) {
            setErrors((prev)=> ({...prev, ...newErrors}))
            return
        }
    }

    const handleUpdate = async (e: React.FormEvent)=>{
        e.preventDefault()
        setLoading(true)
        handleValidation()

        const result = await updateCar(car.id, form)
        if(result.success){
            toast.success('Car updated successfully')
        }else{
            toast.error(result.message as string)
        }
        setLoading(false)
        setOpen(false)
    }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    className="bg-blue-600 w-full text-white"
                    disabled={loading}
                >
                    Update
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-107">
                <DialogHeader>
                    <DialogTitle>update {car.name}</DialogTitle>

                    <div className="grid gap-4">
                        <div className="grid gap-1">
                            <Label>Name</Label>
                            <Input
                                id="name"
                                name="name"
                                defaultValue={form.name}
                                onChange={handleChange}
                                disabled={loading}
                            />
                            {errors.name && (
                                <p className="text-sm text-red-500">{errors.name}</p>
                            )}
                        </div>
                        <div className="grid gap-1">
                            <Label>License plate</Label>
                            <Input
                                id="license_id"
                                name="license_plate"
                                defaultValue={form.license_plate}
                                onChange={handleChange}
                                disabled={loading}
                            />
                            {errors.license_id && (
                                <p className="text-sm text-red-500">{errors.license_id}</p>
                            )}
                        </div>

                        <div className="grid gap-1">
                            <Label>Car Type</Label>
                            <Input
                                id="car_type"
                                name="car_type"
                                defaultValue={form.car_type}
                                onChange={handleChange}
                                disabled={loading}
                            />
                            {errors.car_type && (
                                <p className="text-sm text-red-500">{errors.car_type}</p>
                            )}
                        </div>

                        <div className="grid gap-1">
                            <Label>Transmission Type</Label>
                            <Input
                                id="transmission_type"
                                name="transmission_type"
                                defaultValue={form.transmission_type}
                                onChange={handleChange}
                                disabled={loading}
                            />
                            {errors.transmission_type && (
                                <p className="text-sm text-red-500">
                                {errors.transmission_type}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-1">
                            <Label>Seats</Label>
                            <Input
                                id="seats"
                                name="seats"
                                type="number"
                                defaultValue={form?.seats}
                                onChange={handleChange}
                                disabled={loading}
                            />
                            {errors.seats && (
                                <p className="text-sm text-red-500">{errors.seats}</p>
                            )}
                        </div>

                        <div className="grid gap-1">
                            <Label>Price per Day</Label>
                            <Input
                                id="price_per_day"
                                name="price_per_day"
                                type="number"
                                defaultValue={form.price_per_day}
                                onChange={handleChange}
                                disabled={loading}
                            />
                            {errors.price_per_day && (
                                <p className="text-sm text-red-500">
                                {errors.price_per_day}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-1">
                            <Label>Status</Label>
                            <Input
                                id="status"
                                name="status"
                                defaultValue={form.status}
                                onChange={handleChange}
                                disabled={loading}
                            />
                            {errors.status && (
                                <p className="text-sm text-red-500">{errors.status}</p>
                            )}
                        </div>
                    </div>
                </DialogHeader>

                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline"  disabled={loading} onClick={()=>setOpen(false)}>
                            Cancel
                        </Button>
                    </DialogClose>

                    <Button type="submit" disabled={loading} onClick={(e)=> handleUpdate(e)}>
                        {loading ? "Updating..." : "Save changes"}
                    </Button>
                </DialogFooter>
            </DialogContent>
    </Dialog>
  )
}
