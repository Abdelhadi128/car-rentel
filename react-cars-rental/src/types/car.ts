export type Car = {
    id: number;
    license_plate: string;
    image: string;
    image_url: string;
    car_type: string;
    transmission_type: string;
    seats: number;
    name: string;
    price_per_day: number;
    status: string;
    create_at: Date;
    updated_at: Date
}

export interface CreateCarData  {
    license_plate: string;
    image: null | File;
    car_type: string;
    transmission_type: string;
    seats: number | null;
    name: string;
    price_per_day: number | null;
    status: string;
}

export interface UpdateCarData  {
    license_plate: string;
    car_type: string;
    transmission_type: string;
    seats: number | null;
    name: string;
    price_per_day: number | null;
    status: string;
}