import type { CreateReservationData, Reservation } from "@/types/reservations";
import api from "../api";

export const reservationService = {
    /**
    * Create new reservation
    */
    createReservation : async (data: CreateReservationData): Promise<Reservation>=>{
        const res = await api.post('/api/reservation', data)
        return res.data.data 
    },

    /**
     * Calculate total price
    */
   calculateTotalPrice: (startDate: string, endDate: string, pricePerDay:number): number => {
    const start = new Date(startDate);
    const end = new Date(endDate);  
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
    return days > 0 ? days * pricePerDay : 0
   },

    /**
    * Calculate number of days
    */
  calculateDays: (startDate: string, endDate: string): number => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  },
}