import { Button } from "@/components/ui/button";
import { H2 } from "@/components/ui/typography";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

export default function ReservationPage() {

  type ErrorsState = {
    startDate: string,
    endDate: string,
    price: number
  }

  const {id} = useParams();
  const startDateRef = useRef<HTMLInputElement>(null);
  const endDtateRef = useRef<HTMLInputElement>(null);
  // const priceRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<ErrorsState>({startDate: '', endDate: '', price: 0});
  const[ carPrice, setCarPrice] = useState<number>(0);

  useEffect(()=>{
    const fetchCarDetails = async (carId: number)=>{
      try{
        const response = await axios.get(`http://localhost:8000/api/cars/${carId}`);
        setCarPrice(response.data.car.price_per_day);
        console.log('Car Details:',   response.data.car);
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
    // const price = priceRef.current;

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
      user_id: 1, // Replace with actual user ID
      car_id: id,
      start_date: startDate?.value,
      end_date: endDate?.value,
      total_price: carPrice
    }

    const response = await axios.post(`http://localhost:8000/api/reservations`, reservationData);
    console.log('Reservation Response:', response);
    
  }
  return (
    <section className="w-full h-screen bg-neutral-950/20 flex flex-col items-center justify-center relative">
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
      <div className="absolute inset-0 bg-black/40 dark:bg-neutral-950/70 z-10 pointer-events-none transition-colors duration-300"></div>
      <div className="w-1/2 relative z-10 bg-white dark:bg-neutral-950/50 p-6 rounded-2xl  shadow-lg">
        <H2 className="mb-4 text-center">Make a Reservation</H2>
        <form className="w-full grid grid-1 lg:grid-3">
          <div className="flex flex-col">
            <label className="">Start date</label> 
            <input ref={startDateRef} type="date" className="w-full border border-gray-300 rounded-md p-2 mt-1"/>
            <div>
              {errors.startDate && <p className="text-sm text-red-500 mt-1">{errors.startDate}</p>}
            </div>
          </div>
          <div className="flex flex-col">
            <label className="">End date</label>
            <input ref={endDtateRef} type="date" className="w-full border border-gray-300 rounded-md p-2 mt-1"/>
            <div>
              {errors.endDate && <p className="text-sm text-red-500 mt-1">{errors.endDate}</p>}
            </div>
          </div>
          <div className="flex flex-col">
            <label className="">Total price</label>
            <input type="number" value={carPrice} className="w-full border border-gray-300 rounded-md p-2 mt-1 disabled" readOnly/>
          </div>
          <Button className="mt-4" onClick={(e)=>handleSublit(e)}>Book Now</Button>
        </form>
      </div>
    </section>
  )
}