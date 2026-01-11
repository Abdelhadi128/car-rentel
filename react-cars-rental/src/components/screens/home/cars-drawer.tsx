import CarCard from "./car-card";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge"; 
import { Users, Settings, Tag, ArrowRight } from "lucide-react";

const carsList = [
    { id: 2, license_plate: "MA-67890", image: "https://autohub.ma/wp-content/uploads/2025/02/dacia-duster-2025.png", car_type: "SUV", transmission_type: "Manual", seats: 5, name: "Dacia Duster", price_per_day: 450, status: "available" },
    { id: 3, license_plate: "MA-11223", image: "https://autohub.ma/wp-content/uploads/2024/05/peugeot-208-1.webp", car_type: "Hatchback", transmission_type: "Manual", seats: 5, name: "Peugeot 208", price_per_day: 300, status: "available" },
    { id: 7, license_plate: "MA-22334", image: "https://autohub.ma/wp-content/uploads/2024/05/fiat-500c.png", car_type: "Compact", transmission_type: "Manual", seats: 4, name: "Fiat 500", price_per_day: 280, status: "available" },
    { id: 8, license_plate: "MA-55667", image: "https://autohub.ma/wp-content/uploads/2024/06/kia-sportage-maroc.webp", car_type: "SUV", transmission_type: "Automatic", seats: 5, name: "Kia Sportage", price_per_day: 520, status: "available" },
    { id: 9, license_plate: "MA-88990", image: "https://autohub.ma/wp-content/uploads/2024/07/bmw-serie-3-maroc-768x398.png", car_type: "Sedan", transmission_type: "Automatic", seats: 5, name: "BMW 320i", price_per_day: 900, status: "rented" },
    { id: 4, license_plate: "MA-44556", image: "https://autohub.ma/wp-content/uploads/2024/06/volkswagen-golf-maroc-1.webp", car_type: "Hatchback", transmission_type: "Automatic", seats: 5, name: "Volkswagen Golf", price_per_day: 750, status: "maintenance" },
    { id: 5, license_plate: "MA-77889", image: "/images/hyundai.png", car_type: "SUV", transmission_type: "Automatic", seats: 5, name: "Hyundai Tucson", price_per_day: 550, status: "available" },
    { id: 6, license_plate: "MA-99001", image: "/images/mercedess.png", car_type: "Sedan", transmission_type: "Automatic", seats: 5, name: "Mercedes-Benz C200", price_per_day: 800, status: "rented" },
    { id: 1, license_plate: "MA-12345", image: "/images/toyota.png", car_type: "Sedan", transmission_type: "Automatic", seats: 5, name: "Toyota Corolla", price_per_day: 350, status: "available" },
  ];

export default function CarsDrawer({ cars }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full h-full">
      {cars.map((car, key: number) => (
        <Drawer key={key} direction="left">
          <DrawerTrigger asChild>
            <button className="min-w-full h-full p-0 m-0 rounded-2xl border-0 bg-transparent">
              <CarCard key={key} car={car} carsList={carsList[key]} />
            </button>
          </DrawerTrigger>

          <DrawerContent className="md:w-2/5! md:max-w-none! h-full bg-white dark:bg-neutral-900 border-l border-border dark:border-white/10 shadow-2xl flex flex-col">
            <div className="mx-auto w-full h-full flex flex-col">
              
              {/* Header */}
              <DrawerHeader className="border-b border-border/50 dark:border-white/5 pb-6 bg-neutral-50/50 dark:bg-neutral-900/50">
                <div className="flex justify-between items-start">
                  <div>
                    <DrawerTitle className="text-3xl font-extrabold tracking-tight text-foreground dark:text-white">{car.name}</DrawerTitle>
                    <DrawerDescription className="mt-2 text-base text-muted-foreground font-medium">
                      {car.car_type} • {car.transmission_type}
                    </DrawerDescription>
                  </div>
                  {/* Dynamic Status Badge */}
                  <Badge className={`
                    px-3 py-1.5 text-xs font-bold tracking-wide border
                    ${car.status === 'available' 
                      ? 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20' 
                      : 'bg-rose-100 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-500/20'}
                  `}>
                    {car.status}
                  </Badge>
                </div>
              </DrawerHeader>

              {/* Content */}
              <div className="p-6 md:p-8 flex-1 overflow-y-auto">
                
                {/* Hero Image */}
                <div className="w-full h-72 rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800 mb-8 shadow-lg border border-border dark:border-white/5">
                  <img 
                    src={carsList[key]?.image || 'https://tse1.mm.bing.net/th/id/OIP.rkNVgUktHOOnzYM2C35_IwHaHa?w=1200&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3'}
                    alt={car.name} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out" 
                  />
                </div>

                {/* Specifications Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  
                  <div className="flex flex-col gap-2 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-border dark:border-white/5">
                    <div className="flex items-center gap-2 text-primary">
                       <Settings className="w-4 h-4" />
                       <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Transmission</span>
                    </div>
                    <span className="text-lg font-bold text-foreground dark:text-white">{car.transmission_type}</span>
                  </div>
                  
                  <div className="flex flex-col gap-2 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-border dark:border-white/5">
                    <div className="flex items-center gap-2 text-primary">
                       <Users className="w-4 h-4" />
                       <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Seats</span>
                    </div>
                    <span className="text-lg font-bold text-foreground dark:text-white">{car.seats} Seats</span>
                  </div>

                  <div className="flex flex-col gap-2 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-border dark:border-white/5 sm:col-span-1">
                    <div className="flex items-center gap-2 text-primary">
                       <Tag className="w-4 h-4" />
                       <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Category</span>
                    </div>
                    <span className="text-lg font-bold text-foreground dark:text-white">{car.car_type}</span>
                  </div>
                </div>

                {/* Pricing Section - Fixed Gradient Class */}
                <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent dark:from-primary/10 dark:to-transparent border border-primary/10 dark:border-primary/20 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
                  <div className="text-center sm:text-left">
                    <p className="text-sm font-semibold text-muted-foreground mb-1">Total Price</p>
                    <p className="text-xs text-muted-foreground">Includes taxes and fees</p>
                  </div>
                  <div className="text-center sm:text-right">
                    <span className="text-3xl font-black text-primary tracking-tight">{carsList[key]?.price_per_day}</span>
                    <span className="text-sm font-bold text-muted-foreground"> / day</span>
                  </div>
                </div>

              </div>

              {/* Footer Actions */}
              <DrawerFooter className="border-t border-border/50 dark:border-white/5 pt-6 dark:bg-neutral-900/50 px-6 pb-6 gap-3">
                <Button className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 shadow-[0_4px_14px_0_rgba(160,84,241,0.39)] transition-all dark:shadow-[0_4px_20px_rgba(160,84,241,0.5)]">
                  Book Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <DrawerClose asChild>
                  <Button variant="outline" className="w-full h-12 text-base font-medium border-border/50 hover:bg-neutral-100 dark:text-white dark:border-white/10 dark:hover:bg-neutral-800">
                    Close
                  </Button>
                </DrawerClose>
              </DrawerFooter>

            </div>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}