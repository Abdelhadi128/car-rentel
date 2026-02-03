// context/CarsContext.tsx
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { type Car, type CreateCarData, type UpdateCarData} from '@/types/car'
import toast from 'react-hot-toast';
import { CarsService } from '@/services/cars/cars';

interface CarsContextType {
  cars: Car[];
  setCars: React.Dispatch<React.SetStateAction<Car[]>>;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  filteredCars: Car[] | null;
  getCarById: (id: number) => Car | undefined;
  fetchCars: () => Promise<void>;
  deleteCar: (id: number)=> Promise<{success: boolean, message?: string}>;
  updateCar: (id: number, data: UpdateCarData)=> Promise<{success:boolean, message?: string, car?: Car}>
  createNewCar: (data: CreateCarData)=> Promise<{success:boolean, message?: string}>
}

const CarsContext = createContext<CarsContextType | undefined>(undefined);

export const CarsProvider = ({ children }: { children: ReactNode }) => {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCars = React.useMemo(() => {
    if (!searchQuery) return null;
    const q = searchQuery.toLowerCase();
    return cars.filter((car) => car.name.toLowerCase().includes(q));
  }, [cars, searchQuery]);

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
        cars.map((car)=>(setCars((prev)=>([...prev, car.id === id ? res.data : car]))))
      }
      return {success: true, car: res.data}
    }catch(error: any){
      const message = error?.response?.data?.message
      return {success: false, message: message}
    }
  }


  const createNewCar = async (data: CreateCarData)=> {
    // console.log(cars)
    try{
      const res = await CarsService.createCar(data)
      console.log(res.data)
      setCars((prev)=> ([...prev, res.data]))
      return {success: true}
    }catch(error){
      const message = error?.response?.data?.message 
      return {success: false, message}
    }
  }

  return (
    <CarsContext.Provider
      value={{
        cars,
        loading,
        error,
        setCars,
        searchQuery,
        setSearchQuery,
        filteredCars,
        deleteCar,
        updateCar,
        getCarById,
        fetchCars,
        createNewCar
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