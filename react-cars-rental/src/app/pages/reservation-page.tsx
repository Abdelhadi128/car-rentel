import { Button } from "@/components/ui/button";
import { H2 } from "@/components/ui/typography";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Calendar, Gauge, Tag, Clock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import type {   ReservationErrors, ReservationFormData } from "@/types/reservations";
import toast from "react-hot-toast";
import { useCars } from "@/context/carContext";
import { useReservation } from "@/hooks/useReservation";
import { reservationService } from "@/services/reservation/reservationService";
import { validateDateRange } from "@/utils/dateHelper";
import Loading from "@/components/screens/loading";
import { Input } from "@/components/ui/input";

export default function ReservationPage() {
  const {user} = useAuth()
  const navigate = useNavigate()
  const {id} = useParams<{id:string}>();

  const {getCarById, loading: carsLoading} = useCars()
  const {submitting, createReservation} = useReservation()

  // get the car from context
  const car = id ? getCarById(parseInt(id)) : undefined

  const [formData, setFormData] = useState<ReservationFormData>({
    startDate: '',
    endDate: '' ,
  })

  const [errors, setErrors] = useState<ReservationErrors>({startDate: '', endDate: ''});

  useEffect(()=>{
    if(!user){
      toast.error('Please login to make a reservation')
      navigate('/login', {state: {from: `/reservation/${id}`}})
    }
  }, [user, navigate, id])

  useEffect(()=>{
    if(!carsLoading && !car ){
        toast.error('Car not found')
        navigate('/')
    }
  }, [car, carsLoading, navigate])

    const days = car
    ? reservationService.calculateDays(formData.startDate, formData.endDate)
    : 0;

  const totalPrice = car ? reservationService.calculateTotalPrice( formData.startDate, formData.endDate, car.price_per_day) : 0

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=> {
    const {name, value} = e.target
    console.log(name, value)
    setFormData((prev)=> ({...prev, [name]: value}))

    setErrors((prev)=>({
      ...prev, [name]: ""
    }))
  }

   const validateForm = (): boolean => {
    const newErrors: ReservationErrors = {
      startDate: '',
      endDate: '',
    };

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }

    if (formData.startDate && formData.endDate) {
      const dateError = validateDateRange(formData.startDate, formData.endDate);
      if (dateError) {
        newErrors.general = dateError;
        toast.error(dateError);
      }
    }

    setErrors(newErrors);
    return !newErrors.startDate && !newErrors.endDate && !newErrors.general;
  };

  const handleSublit = async (e: React.FormEvent)=>{
    e.preventDefault();

   if(!validateForm()){
      return;
   }
   const data = {
    car_id: car.id,
    start_date: formData.startDate,
    end_date: formData.endDate,
    total_price: totalPrice 
   }
   const result = await createReservation(data)
   if(result.success){
    navigate('/')
   }
  }

  if(carsLoading){
    <Loading/>
  }
  
  return (
    <section className="w-full mt-17 min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Video Background */}
      <video 
        autoPlay 
        muted 
        loop 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover -z-20"
      >
        <source src="/video-bg.webm" type="video/webm"/>
        Your browser does not support the video tag.
      </video>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 dark:bg-neutral-950/70 z-10 pointer-events-none transition-colors duration-300"></div>

      {/* Main Card Container */}
      <div className="w-full max-w-5xl relative z-20 px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 bg-white/95 dark:bg-neutral-900/90 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-border/40">
          
          {/* LEFT: Car Summary & Visuals */}
          <div className="p-0 relative flex flex-col">
            <div className="relative h-64 md:h-full min-h-100 bg-neutral-100 dark:bg-neutral-800">
              {car && (
                <img 
                  src='/images/mercedess.png' 
                  alt={car.name} 
                  className="w-full h-full object-cover"
                />
              )}
              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent md:bg-linear-to-r" />
              
              {/* Car Info Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-6 md:p-8">
                <H2 className="text-white text-3xl font-bold mb-2 shadow-sm">
                  {car ? car.name : "Loading..."}
                </H2>
                <div className="flex flex-wrap gap-3 text-white/90 text-sm font-medium">
                  <span className="flex items-center gap-1"><Tag className="w-4 h-4" /> {car?.car_type}</span>
                  <span className="flex items-center gap-1"><Gauge className="w-4 h-4" /> {car?.transmission_type}</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Booking Form */}
          <div className="p-6 md:p-10 flex flex-col justify-center">
            <div className="mb-8">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Complete Booking</h2>
              <p className="text-muted-foreground">Select your dates to reserve this vehicle.</p>
            </div>

            <form className="space-y-6" onSubmit={handleSublit}>
              {/* Date Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" /> Start Date
                  </label>
                  <Input 
                    disabled={submitting}
                    onChange={handleChange}
                    name="startDate"
                    // onSelect={handleChange}
                    type="date" 
                    className={`w-full h-11 px-3 rounded-lg border border-input bg-background ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all ${errors.startDate ? 'border-red-500' : ''}`}
                  />
                  {errors.startDate && <p className="text-xs text-red-500 font-medium mt-1">{errors.startDate}</p>}
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" /> End Date
                  </label>
                  <Input 
                    disabled={submitting}
                    onChange={handleChange} 
                    name="endDate"
                    type="date" 
                    className={`w-full h-11 px-3 rounded-lg border border-input bg-background ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all ${errors.endDate ? 'border-red-500' : ''}`}
                  />
                  {errors.endDate && <p className="text-xs text-red-500 font-medium mt-1">{errors.endDate}</p>}
                </div>
              </div>

              {/* Price Preview Card */}
              <div className="p-4 rounded-xl bg-neutral-100 dark:bg-neutral-800/50 border border-border flex justify-between items-center">
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Rate Per Day</p>
                  <p className="text-sm text-muted-foreground">Excludes taxes</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-primary">{car?.price_per_day}</span>
                  <span className="text-sm font-bold text-muted-foreground"> DH</span>
                </div>
              </div>

              {/* Duration */}
              {days > 0 && (
                <div className="flex justify-between items-center text-sm px-1">
                  <span className="text-muted-foreground font-medium">Duration:</span>
                  <span className="font-bold">{days} day{days > 1 ? 's' : ''}</span>
                </div>
              )}

              {totalPrice > 0 && (
                <div className="flex justify-between items-center text-sm px-1">
                  <span className="text-muted-foreground font-medium">Total price:</span>
                  <span className="font-bold">{totalPrice}</span>
                </div>
              )}

              {/* Submit Button */}
              <Button 
                disabled={submitting}
                type="submit" // Changed to button to prevent default form submission if not handled by submit event
                className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all transform hover:scale-[1.01]" 
              >
                Confirm Reservation
              </Button>

              <p className="text-xs text-center text-muted-foreground mt-2">
                By clicking confirm, you agree to our terms and conditions.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}