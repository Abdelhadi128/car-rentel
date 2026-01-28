// context/CarsContext.tsx
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { type Car} from '@/types/car'
import toast from 'react-hot-toast';
import { CarsService } from '@/services/cars/cars';

interface CarsContextType {
  cars: Car[];
  loading: boolean;
  error: string | null;
  getCarById: (id: number) => Car | undefined;
  fetchCars: () => Promise<void>;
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
      setCars(response);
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

  return (
    <CarsContext.Provider
      value={{
        cars,
        loading,
        error,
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