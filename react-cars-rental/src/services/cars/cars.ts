import { type CreateCarData } from '@/types/car';
import type { UpdateCarData } from "@/types/car";
import api from "../api"
import { data } from 'react-router-dom';

export const CarsService = {
    getAllCars : async ()=> {
        const res = await api.get('/api/cars');
        return res.data
    },
    updateCar: async(id: number, data:UpdateCarData)=>{
        const res = await api.put(`/api/cars/${id}`, data)
        return res.data
    },
    deleteCar: async(id:number)=>{
        const res = await api.delete(`/api/cars/${id}`)
        return res.data
    },
    createCar: async(data:CreateCarData)=>{
        const formData = new FormData()

        formData.append('license_plate', data.license_plate)
        formData.append('car_type', data.car_type)
        formData.append('transmission_type', data.transmission_type)
        formData.append('seats', String(data.seats))
        formData.append('name', data.name)
        formData.append('price_per_day', String(data.price_per_day))
        formData.append('status', data.status)
        formData.append('image', data.image as File)
        if(data.image){
            formData.append('image', data.image)
        }

        const res = await api.post('/api/cars', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        })
        return res.data
    }
}