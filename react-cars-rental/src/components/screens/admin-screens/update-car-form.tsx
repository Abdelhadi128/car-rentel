import { Button } from "@/components/ui/button";
import { DialogContent, Dialog, DialogTrigger, DialogHeader, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { Car, UpdateCarData } from "@/types/car";
import { DialogTitle } from "@radix-ui/react-dialog";
import { Label } from "@radix-ui/react-select";
import { useState } from "react";

export default function UpdateCarForm({car}: {car: Car}) {
    const [form, setForm] = useState<UpdateCarData>({
        license_id: "",
        car_type: "",
        transmission_type: "",
        seats: null,
        name: "",
        price_per_day: null,
        status: "",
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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const {value, name, type} = e.target

        setForm((prev)=> ({...prev, [name]: type == 'number' ? value : value.trim()}))
        
        setErrors((prev)=> ({...prev, [name]: ""}))
    }

    const handleValidation = ()=>{
        const newErrors: any = {}

        if(!form.license_id) newErrors.license_id = "Name is required";
        if(!form.car_type) newErrors.car_type = "License ID is required";
        if(!form.transmission_type) newErrors.transmission_type = "Transmission type is required";
        if(!form.seats) newErrors.seats = "Seats is required";
        if(!form.name) newErrors.name = "Name is required";
        if(!form.price_per_day) newErrors.price_per_day = "price_per_day is required";

        if(Object.keys(newErrors).length > 0) {
            setErrors((prev)=> ({...prev, ...newErrors}))
            return
        }
    }

    const handleSubmit = (e: React.FormEvent)=>{
        e.preventDefault()

        handleValidation()

        
    }
  return (
    <Dialog>
        <form onSubmit={handleSubmit}>
            <DialogTrigger asChild>
                <Button className="bg-blue-600" variant="outline">Edit</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit {car.name}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4">
                    <div className="grid gap-1">
                        <Label>License ID</Label>
                        <Input
                            id="license_id"
                            name="license_id"
                            defaultValue={car.license_id}
                            onChange={handleChange}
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
                            defaultValue={car.car_type}
                            onChange={handleChange}
                        />
                        {errors.car_type && (
                            <p className="text-sm text-red-500">{errors.car_type}</p>
                        )}
                    </div>

                    <div className="grid gap-1">
                        <Label>Car Type</Label>
                        <Input
                            id="car_type"
                            name="car_type"
                            defaultValue={car.car_type}
                            onChange={handleChange}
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
                            defaultValue={car.transmission_type}
                            onChange={handleChange}
                        />
                        {errors.transmission_type && (
                            <p className="text-sm text-red-500">{errors.transmission_type}</p>
                        )}
                    </div>

                    <div className="grid gap-1">
                        <Label>Seats</Label>
                        <Input
                            id="seats"
                            name="seats"
                            type="number"
                            defaultValue={car.seats}
                            onChange={handleChange}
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
                            defaultValue={car.price_per_day}
                            onChange={handleChange}
                        />
                        {errors.price_per_day && (
                            <p className="text-sm text-red-500">{errors.price_per_day}</p>
                        )}
                    </div>

                    <div className="grid gap-1">
                        <Label>Status</Label>
                        <Input
                            id="status"
                            name="status"
                            defaultValue={car.status}
                            onChange={handleChange}
                        />
                        {errors.status && (
                            <p className="text-sm text-red-500">{errors.status}</p>
                        )}
                    </div>

                    {/* <div className="grid gap-1">
                        <Label>Image</Label>
                        <Input
                            id="image"
                            name="image"
                            type="file"
                            onChange={handleChange}
                        />
                        {errors.image && (
                            <p className="text-sm text-red-500">{errors.image}</p>
                        )}
                    </div> */}
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Save changes</Button>
                </DialogFooter>
            </DialogContent>
        </form>
    </Dialog>
  )
}
