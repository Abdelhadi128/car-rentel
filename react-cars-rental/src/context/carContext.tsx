// context/CarsContext.tsx
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { type Car, type UpdateCarData} from '@/types/car'
import toast from 'react-hot-toast';
import { CarsService } from '@/services/cars/cars';

interface CarsContextType {
  cars: Car[];
  setCars: React.Dispatch<React.SetStateAction<Car[]>>;
  loading: boolean;
  error: string | null;
  getCarById: (id: number) => Car | undefined;
  fetchCars: () => Promise<void>;
  deleteCar: (id: number)=> Promise<{success: boolean, message?: string}>;
  updateCar: (id: number, data: UpdateCarData)=> Promise<{success:boolean, messag?: string, car?: Car}>
}

const CarsContext = createContext<CarsContextType | undefined>(undefined);

export const CarsProvider = ({ children }: { children: ReactNode }) => {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCars = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await CarsService.getAllCars();
      setCars(response.cars.data);
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to load cars';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch cars on mount
  useEffect(() => {
    fetchCars();
  }, []);

  const getCarById = (id: number): Car | undefined => {
    return cars.find((car) => car.id === id);
  };

  const deleteCar = async (id : number)=>{
    try{
      await CarsService.deleteCar(id)
      toast.success('Car deleted successfully')
      const newCarsList = cars.filter((car)=> car.id !== id)
      setCars(newCarsList)
      return {success: true}
    }catch(error){
      const message = error?.response?.data?.message
      return {success: false, message: message}
    }
  }

  const updateCar = async (id: number, data: UpdateCarData)=>{
    try{
      const res = await CarsService.updateCar(id, data)

      if(res.success){
        cars.map((car)=>{
          if(car.id == id){
            return res.data
          }
        })
      }
      return {success: true, car: res.data}
    }catch(error){
      const message = error?.responde?.data?.message
      return {success: false, message: message}
    }
  }

  return (
    <CarsContext.Provider
      value={{
        cars,
        loading,
        error,
        setCars,
        deleteCar,
        updateCar,
        getCarById,
        fetchCars,
      }}
    >
      {children}
    </CarsContext.Provider>
  );
};

export const useCars = () => {
  const context = useContext(CarsContext);
  if (!context) {
    throw new Error('useCars must be used within CarsProvider');
  }
  return context;
};