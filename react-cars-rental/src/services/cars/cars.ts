import type { UpdateCarData } from "@/types/car";
import api from "../api"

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
    }
}