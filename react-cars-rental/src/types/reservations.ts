import { StrictMode } from 'react';
export enum StatusTypes {
    Cancelled= 'cancelled',
    Confirmed = 'confirmed',
    Pending = 'pending'
}

export interface CreateReservationData  {
    car_id: number , 
    start_date: string ,
    end_date: string ,
    total_price: number,
}

export interface ReservationFormData {
    startDate: string,
    endDate: string
}

export interface ReservationErrors {
    startDate: string,
    endDate: string,
    general?: string;
}

export type Reservation = {
    user_id: number,
    car_id: number, 
    status: StatusTypes
    start_date: Date,
    end_date: Date,
    total_price: number,
    created_at: Date,
    updated_at: Date
}