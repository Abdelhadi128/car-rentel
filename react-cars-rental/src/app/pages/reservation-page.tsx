import { Button } from "@/components/ui/button";
import { H2 } from "@/components/ui/typography";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { Calendar, Gauge, Tag, MapPin, Clock } from "lucide-react";

export default function ReservationPage() {

  type ErrorsState = {
    startDate: string,
    endDate: string,
    price: number
  }

  const {id} = useParams();
  const startDateRef = useRef<HTMLInputElement>(null);
  const endDtateRef = useRef<HTMLInputElement>(null);
  
  const [errors, setErrors] = useState<ErrorsState>({startDate: '', endDate: '', price: 0});
  
  // Updated State: Now storing the full car object to display image/name
  const [car, setCar] = useState<any>(null);
  const [carPrice, setCarPrice] = useState<number>(0);

  useEffect(()=>{
    const fetchCarDetails = async (carId: number)=>{
      try{
        const response = await axios.get(`http://localhost:8000/api/cars/${carId}`);
        const carData = response.data.car;
        
        // Update both the price and the full car object
        setCar(carData); 
        setCarPrice(carData.price_per_day);
        
        console.log('Car Details:', carData);
      }catch(error){
        console.error('Error fetching car details:', error);
      }
    }
    if(id){
      fetchCarDetails(parseInt(id));
    }
  }, [id])

  const handleSublit = async (e: React.FormEvent)=>{
    e.preventDefault();
    const startDate = startDateRef.current;
    const endDate = endDtateRef.current;

    if(!startDate?.value ){
      setErrors((prev)=> ({...prev, startDate: 'Start Date is required'}))
      return;
    }else{
      setErrors((prev)=> ({...prev, startDate: ''}))
    }
    if(!endDate?.value){
      setErrors((prev)=> ({...prev, endDate: 'End Date is required'}))
      return;
    }else{
      setErrors((prev)=> ({...prev, endDate: ''}))
    }

    const reservationData = {
      user_id: 1, 
      car_id: id,
      start_date: startDate?.value,
      end_date: endDate?.value,
      total_price: carPrice // Note: This logic calculates price per day, not total. You may want to calculate (End - Start) * Price here.
    }

    const response = await axios.post(`http://localhost:8000/api/reservations`, reservationData);
    console.log('Reservation Response:', response);
    
  }

  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      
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
            <div className="relative h-64 md:h-full min-h-[300px] bg-neutral-100 dark:bg-neutral-800">
              {car && (
                <img 
                  src='/images/mercedess.png' 
                  alt={car.name} 
                  className="w-full h-full object-cover"
                />
              )}
              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent md:bg-gradient-to-r" />
              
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

            <form className="space-y-6">
              {/* Date Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" /> Start Date
                  </label>
                  <input 
                    ref={startDateRef} 
                    type="date" 
                    className={`w-full h-11 px-3 rounded-lg border border-input bg-background ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all ${errors.startDate ? 'border-red-500' : ''}`}
                  />
                  {errors.startDate && <p className="text-xs text-red-500 font-medium mt-1">{errors.startDate}</p>}
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" /> End Date
                  </label>
                  <input 
                    ref={endDtateRef} 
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
                  <span className="text-2xl font-black text-primary">{carPrice}</span>
                  <span className="text-sm font-bold text-muted-foreground"> DH</span>
                </div>
              </div>

              {/* Submit Button */}
              <Button 
                type="button" // Changed to button to prevent default form submission if not handled by submit event
                className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all transform hover:scale-[1.01]" 
                onClick={(e)=>handleSublit(e)}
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