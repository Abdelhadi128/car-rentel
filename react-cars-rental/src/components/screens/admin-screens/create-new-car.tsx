import { Button } from "@/components/ui/button"
import { DialogFooter, DialogHeader, Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger  } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { H1 } from "@/components/ui/typography"
import { useCars } from "@/context/carContext"
import type { CreateCarData } from "@/types/car"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

export default function CreateNewCar() {
    const [preview, setPreview] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false)
    const [form, setForm] = useState<CreateCarData>({
        license_plate: "",
        car_type: "",
        transmission_type: "",
        seats: null,
        name: "",
        price_per_day: null,
        status: "",
        image: null
    })

    const [errors, setErrors] = useState({
        license_plate: "",
        car_type: "",
        transmission_type: "",
        seats: "",
        name: "",
        price_per_day: "",
        status: "",
        image: ""
    })

    const { createNewCar } = useCars()

    useEffect(()=>{
        if (!preview) return

        return ()=>{
            URL.revokeObjectURL(preview)
        }
    }, [preview])

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=> {
        const {name, value, type} = e.target

        setForm((prev)=> ({...prev, [name]: type == 'number' ? Number(value) : value.trim()}))

        setErrors((prev)=>({...prev, [name]: ""}))
    }

    const handleImageInput = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const file = e.target.files?.[0]
        if(file){
            // Validate Image size
            if(file.size > 2048 * 1024){
                setErrors((prev)=> ({...prev, image: "Image must be less than 2M"}))
                return
            }

            // validate Image Type
            const validType = ["image/png", "image/jpeg", "image/jpg", "image/svg+xml"];
            if(!validType.includes(file.type)){
                setErrors((prev) => ({ ...prev, image: "Invalid file type" }));
                return;
            }

            setForm((prev)=>({...prev, image: file}))

            const previewUrl = URL.createObjectURL(file) 
            console.log(previewUrl)
            setPreview(()=>previewUrl)
            setErrors((prev)=>({...prev, image: ""}))
        }else{
            setErrors((prev)=>({...prev, image : "Image is required"}))
        }
    }

    const handleValidate = ()=>{
        const newErrorsState : any = {}

        if (!form.license_plate) newErrorsState.license_plate = "License plate is required"
        if (!form.car_type) newErrorsState.car_type = "Car type is required"
        if (!form.transmission_type) newErrorsState.transmission_type = "Transmission type is required"
        if (!form.price_per_day) newErrorsState.price_per_day = "Price type is required"
        if (!form.seats) newErrorsState.seats = "Seats is required"
        if (!form.name) newErrorsState.name = "Car name is required"
        if (!form.status) newErrorsState.status = "Status is required"
        if (!form.image) newErrorsState.image = "Image is required"
        
        if(Object.keys(newErrorsState).length > 0){
            setErrors((prev)=>({...prev, ...newErrorsState}))
            setLoading(false)
            return
        }
    }

    const handleSubmit = async (e:React.FormEvent)=>{
        e.preventDefault()
        setLoading(true)

        handleValidate()

        const result = await createNewCar(form)
        if(result.success){
            toast.success('New car created successfully')
            setLoading(false)
            setOpen(false)
        }else{
            toast.error(result.message as string)
            setForm({
                license_plate: "",
                car_type: "",
                transmission_type: "",
                seats: null,
                name: "",
                price_per_day: null,
                status: "",
                image: null
            })
            setLoading(false)
        }
    }
  return (
    <Dialog open={open} onOpenChange={setOpen} >
        <DialogTrigger asChild>
            <Button className="bg-green-600 text-white hover:bg-green-600/85">New Car</Button>
        </DialogTrigger>

        <DialogContent className="overflow-y-scroll max-h-screen">
            <DialogHeader>
                <DialogTitle>
                    Create new car
                </DialogTitle>

                <div className="grid gap-4">

                    {preview && 
                        <div className="w-full flex flex-col items-center">
                            <img className="w-24 h-24 rounded-full object-cover bg-gray-500/50" src={preview} alt="Car image"/>
                        </div>
                    }

                    {/* Image */}
                    <div className="grid gap-1">
                        <Label>Image</Label>
                        <input type="file" accept="image/png,image/jpeg,image/jpg,image/svg+xml" onChange={handleImageInput} disabled={loading} />
                        {errors.image && <p className="text-sm text-red-500">{errors.image}</p>}
                    </div>

                    {/* Name */}
                    <div className="grid gap-1">
                        <Label>Car name</Label>
                        <Input name="name" value={form.name} onChange={handleChange} disabled={loading} />
                        {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                    </div>

                    {/* License Plate */}
                    <div className="grid gap-1">
                        <Label>License Plate</Label>
                        <Input name="license_plate" value={form.license_plate} onChange={handleChange} disabled={loading} />
                        {errors.license_plate && <p className="text-sm text-red-500">{errors.license_plate}</p>}
                    </div>

                    {/* Car Type */}
                    <div className="grid gap-1">
                        <Label>Car Type</Label>
                        <Input name="car_type" value={form.car_type} onChange={handleChange} disabled={loading} />
                        {errors.car_type && <p className="text-sm text-red-500">{errors.car_type}</p>}
                    </div>

                    {/* Transmission Type */}
                    <div className="grid gap-1">
                        <Label>Transmission Type</Label>
                        <Input name="transmission_type" value={form.transmission_type} onChange={handleChange} disabled={loading} />
                        {errors.transmission_type && <p className="text-sm text-red-500">{errors.transmission_type}</p>}
                    </div>

                    {/* Seats */}
                    <div className="grid gap-1">
                        <Label>Seats</Label>
                        <Input
                        type="number"
                        name="seats"
                        value={form.seats}
                        onChange={handleChange}
                        disabled={loading}
                        />
                        {errors.seats && <p className="text-sm text-red-500">{errors.seats}</p>}
                    </div>

                    {/* Price per day */}
                    <div className="grid gap-1">
                        <Label>Price / Day</Label>
                        <Input
                        type="number"
                        name="price_per_day"
                        value={form.price_per_day ?? ""}
                        onChange={handleChange}
                        disabled={loading}
                        />
                        {errors.price_per_day && <p className="text-sm text-red-500">{errors.price_per_day}</p>}
                    </div>

                    {/* Status */}
                    <div className="grid gap-1">
                        <Label>Status</Label>
                        <Input name="status" value={form.status} onChange={handleChange} disabled={loading} />
                        {errors.status && <p className="text-sm text-red-500">{errors.status}</p>}
                    </div>
                </div>
            </DialogHeader>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline" disabled={loading} onClick={()=>setOpen(false)} className="flex-1">Cancem</Button>
                </DialogClose>
                <Button className="bg-green-600 text-white flex-1" disabled={loading} onClick={(e)=>handleSubmit(e)}>{loading ? 'Creating...' : 'Create'}</Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
  )
}
