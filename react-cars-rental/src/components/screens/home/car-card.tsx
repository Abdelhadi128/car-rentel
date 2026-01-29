import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { P } from "@/components/ui/typography"
import type { Car } from "@/types/car";
import { Cog, Tag, CalendarCheck, Heart } from "lucide-react"
// import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// Kept data exactly as you provided
// const carsList = [
//   {
//     id: 2,
//     license_plate: "MA-67890",
//     image: "https://autohub.ma/dacia/duster/",
//     car_type: "SUV",
//     transmission_type: "Manual",
//     seats: 5,
//     name: "Dacia Duster",
//     price_per_day: 450,
//     status: "available",
//   },
//   {
//     id: 3,
//     license_plate: "MA-11223",
//     image: "https://www.peugeot.ma/nos-modeles/new-208.html",
//     car_type: "Hatchback",
//     transmission_type: "Manual",
//     seats: 5,
//     name: "Peugeot 208",
//     price_per_day: 300,
//     status: "available",
//   },
//   {
//     id: 4,
//     license_plate: "MA-44556",
//     image: "https://neuf.kifal.ma/VOLKSWAGEN/Golf",
//     car_type: "Hatchback",
//     transmission_type: "Automatic",
//     seats: 5,
//     name: "Volkswagen Golf",
//     price_per_day: 400,
//     status: "maintenance",
//   },
//   {
//     id: 5,
//     license_plate: "MA-77889",
//     image: "/images/hyundai.png",
//     car_type: "SUV",
//     transmission_type: "Automatic",
//     seats: 5,
//     name: "Hyundai Tucson",
//     price_per_day: 550,
//     status: "available",
//   },
//   {
//     id: 6,
//     license_plate: "MA-99001",
//     image: "/images/mercedess.png",
//     car_type: "Sedan",
//     transmission_type: "Automatic",
//     seats: 5,
//     name: "Mercedes-Benz C200",
//     price_per_day: 800,
//     status: "rented",
//   },
//   {
//     id: 7,
//     license_plate: "MA-22334",
//     image: "https://motorvillage.ma/fiat-500-start/",
//     car_type: "Compact",
//     transmission_type: "Manual",
//     seats: 4,
//     name: "Fiat 500",
//     price_per_day: 280,
//     status: "available",
//   },
//   {
//     id: 8,
//     license_plate: "MA-55667",
//     image: "https://www.kiamagog.com/vehicules-neufs/kia-sportage-hev-phev-2025/?srsltid=AfmBOopLPAHCOzqU0i_JblAbYwfzBJdNO8mzdTptF-rokLiKBZGEbhBS",
//     car_type: "SUV",
//     transmission_type: "Automatic",
//     seats: 5,
//     name: "Kia Sportage",
//     price_per_day: 520,
//     status: "available",
//   },
//   {
//     id: 9,
//     license_plate: "MA-88990",
//     image: "https://www.pngplay.com/image/427230",
//     car_type: "Sedan",
//     transmission_type: "Automatic",
//     seats: 5,
//     name: "BMW 320i",
//     price_per_day: 900,
//     status: "rented",
//   },
//   {
//     id: 1,
//     license_plate: "MA-12345",
//     image: "/images/toyota.png",
//     car_type: "Sedan",
//     transmission_type: "Automatic",
//     seats: 5,
//     name: "Toyota Corolla",
//     price_per_day: 350,
//     status: "available",
//   },
// ];

export default function CarCard({ car }: { car: Car}) {
  const navigate = useNavigate()
  // Logic kept exactly the same
  // const statusStyles = car.status === 'available'
  //   ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20' 
  //   : 'bg-rose-500/10 text-rose-700 border-rose-500/20';


  return (
    <Card className="relative w-full max-w-sm cursor-pointer transition-all duration-300 border-border/40 hover:border-primary/50 hover:shadow-[0_10px_40px_-10px_rgba(160,84,241,0.2)] hover:-translate-y-1 overflow-hidden group rounded-3xl bg-white dark:bg-neutral-900">
      
      {/* Status Badge - Design Updated */}
      {/* <div className={`absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider backdrop-blur-md border shadow-sm ${statusStyles}`}>
        {car.status}
      </div> */}

      {/* Image Section - Design Updated (Taller and cleaner) */}
      <div className="w-full h-64 overflow-hidden bg-muted relative">
        <img 
          src={car.image_url}
          alt={car.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        />
        {/* Visual flair: gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
      </div>

      <CardContent className="p-6">
        {/* Header Section - Design Updated */}
        <CardHeader className="p-0 mb-4 flex flex-row justify-between items-start">
          <div className="flex-1">
            <CardTitle className="text-xl font-bold leading-tight truncate text-foreground">{car.name}</CardTitle>
            {/* <p className="text-sm text-muted-foreground font-medium mt-1">{car.license_id}</p> */}
          </div>
        </CardHeader>

        {/* Specifications Grid - Design Updated (Chips style) */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-xl border border-border/30 hover:bg-muted/60 transition-colors">
            <div className="p-1.5 bg-primary/10 rounded-md text-primary">
              <Cog className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-foreground">{car.transmission_type}</span>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-xl border border-border/30 hover:bg-muted/60 transition-colors">
            <div className="p-1.5 bg-primary/10 rounded-md text-primary">
              <Tag className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-foreground">{car.car_type}</span>
          </div>
        </div>

        {/* Price Section - Design Updated */}
        <div className="flex items-center justify-between mb-5 border-t border-border/50 pt-4">
          <div>
            <P className="text-xs text-muted-foreground font-medium">Daily Price</P>
            <div className="flex items-baseline gap-1">
              <P className="text-2xl font-extrabold text-primary">{car.price_per_day}</P>
              <span className="text-sm text-muted-foreground">DH</span>
            </div>
          </div>
          
          {/* Decorative Icon */}
          <div className="hidden sm:block text-muted-foreground/20">
             <Heart className="w-8 h-8" />
          </div>
        </div>

        {/* Button - Design Updated */}
        <div className="mt-2">
          <Button className="w-full h-11 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl shadow-md transition-all" onClick={()=>navigate(`reservation/${car.id}`)}>
            <CalendarCheck className="mr-2 h-4 w-4" />
            Reserve Now
          </Button>
        </div>

      </CardContent>
    </Card>
  )
}
