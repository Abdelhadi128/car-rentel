import { type CreateReservationData } from './../types/reservations';
import { reservationService } from "@/services/reservation/reservationService"
import { useState } from "react"
import toast from 'react-hot-toast';

export const useReservation = ()=> {
    const [submitting, setSubmiting] = useState(false)
    
    const createReservation = async (data: CreateReservationData) => {
        setSubmiting(true)

        try{
            const reservation = await reservationService.createReservation(data)
            toast.success('Reservation created successfully!')
            return {success: true, reservation}
        }catch(error){
            const message = error?.responce?.date?.message;
            toast.error(message)
            return {success: false, error: message}
        }finally{
            setSubmiting(false) 
        }
    }
    return {
        submitting, 
        createReservation
    }
}