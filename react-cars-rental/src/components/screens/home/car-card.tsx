import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { P } from "@/components/ui/typography"
import { Cog, Tag, CalendarCheck } from "lucide-react"
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const carsList = [
  {
    id: 2,
    license_plate: "MA-67890",
    image: "https://autohub.ma/dacia/duster/",
    car_type: "SUV",
    transmission_type: "Manual",
    seats: 5,
    name: "Dacia Duster",
    price_per_day: 450,
    status: "available",
  },
  {
    id: 3,
    license_plate: "MA-11223",
    image: "https://www.peugeot.ma/nos-modeles/new-208.html",
    car_type: "Hatchback",
    transmission_type: "Manual",
    seats: 5,
    name: "Peugeot 208",
    price_per_day: 300,
    status: "available",
  },
  {
    id: 4,
    license_plate: "MA-44556",
    image: "https://neuf.kifal.ma/VOLKSWAGEN/Golf",
    car_type: "Hatchback",
    transmission_type: "Automatic",
    seats: 5,
    name: "Volkswagen Golf",
    price_per_day: 400,
    status: "maintenance",
  },
  {
    id: 5,
    license_plate: "MA-77889",
    image: "/images/hyundai.png",
    car_type: "SUV",
    transmission_type: "Automatic",
    seats: 5,
    name: "Hyundai Tucson",
    price_per_day: 550,
    status: "available",
  },
  {
    id: 6,
    license_plate: "MA-99001",
    image: "/images/mercedess.png",
    car_type: "Sedan",
    transmission_type: "Automatic",
    seats: 5,
    name: "Mercedes-Benz C200",
    price_per_day: 800,
    status: "rented",
  },
  {
    id: 7,
    license_plate: "MA-22334",
    image: "https://motorvillage.ma/fiat-500-start/",
    car_type: "Compact",
    transmission_type: "Manual",
    seats: 4,
    name: "Fiat 500",
    price_per_day: 280,
    status: "available",
  },
  {
    id: 8,
    license_plate: "MA-55667",
    image: "https://www.kiamagog.com/vehicules-neufs/kia-sportage-hev-phev-2025/?srsltid=AfmBOopLPAHCOzqU0i_JblAbYwfzBJdNO8mzdTptF-rokLiKBZGEbhBS",
    car_type: "SUV",
    transmission_type: "Automatic",
    seats: 5,
    name: "Kia Sportage",
    price_per_day: 520,
    status: "available",
  },
  {
    id: 9,
    license_plate: "MA-88990",
    image: "https://www.pngplay.com/image/427230",
    car_type: "Sedan",
    transmission_type: "Automatic",
    seats: 5,
    name: "BMW 320i",
    price_per_day: 900,
    status: "rented",
  },
  {
    id: 1,
    license_plate: "MA-12345",
    image: "/images/toyota.png",
    car_type: "Sedan",
    transmission_type: "Automatic",
    seats: 5,
    name: "Toyota Corolla",
    price_per_day: 350,
    status: "available",
  },
];
export default function CarCard({ car, key, carsList }: { car: any, key: number }) {
  const navigate = useNavigate()
  // Determine status styles dynamically
  const statusStyles = car.status === 'available' 
    ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20' 
    : 'bg-rose-500/10 text-rose-700 border-rose-500/20';


  return (
    <Card className="relative w-full max-w-sm cursor-pointer hover:shadow-xl transition-all duration-300 border-border/50 overflow-hidden group flex flex-col justify-between">
      {/* <div className="absolute bg-white/20"></div> */}
      {/* Status Badge */}
      <div className={`absolute top-4 right-4 z-20 px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider backdrop-blur-md border ${statusStyles}`}>
        {car.status}
      </div>

      {/* Image Section */}
      <div className="w-full h-48 overflow-hidden bg-muted">
        <img 
          src={`${carsList.image ? carsList?.image : 'https://tse1.mm.bing.net/th/id/OIP.rkNVgUktHOOnzYM2C35_IwHaHa?w=1200&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3'}`}
          alt={car.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
        />
      </div>

      <CardContent className="p-5">
        {/* Header Section */}
        <CardHeader className="p-0 mb-4">
          <CardTitle className="text-xl font-bold leading-tight truncate">{carsList.name}</CardTitle>
        </CardHeader>

        {/* Specifications Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="p-1.5 bg-primary/10 rounded-md text-primary">
              <Cog className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-foreground">{carsList.transmission_type}</span>
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="p-1.5 bg-primary/10 rounded-md text-primary">
              <Tag className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-foreground">{carsList.car_type}</span>
          </div>
        </div>

        {/* Price Section */}
        <div className="flex items-end justify-between border-t pt-4 mt-2 mb-4">
          <P className="text-sm text-muted-foreground mb-1">Daily Price</P>
          <div className="text-right">
            <P className="text-2xl font-bold text-primary">{carsList.price_per_day}</P>
            <P className="text-xs text-muted-foreground font-normal">DH / Day</P>
          </div>
        </div>

        {/* 
          Reservation "Static" Button 
          Note: Using a 'div' styled as a button to avoid invalid HTML nesting 
          since the parent CarsDrawer component wraps this Card in a <button>.
        */}
        <div className="mt-2">
          <Button  className="w-full h-10 z-50" onClick={()=>navigate(`reservation/${car.id}`)}>
            <CalendarCheck className="mr-2 h-4 w-4" />
            Reserve Now
          </Button>
        </div>

      </CardContent>
    </Card>
  )
}