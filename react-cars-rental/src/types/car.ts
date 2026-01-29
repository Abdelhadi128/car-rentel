export type Car = {
    id: number;
    license_id: string;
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
    license_id: string;
    image: string;
    car_type: string;
    transmission_type: string;
    seats: number;
    name: string;
    price_per_day: number;
    status: string;
}

export interface UpdateCarData  {
    license_id: string;
    car_type: string;
    transmission_type: string;
    seats: number | null;
    name: string;
    price_per_day: number | null;
    status: string;
}