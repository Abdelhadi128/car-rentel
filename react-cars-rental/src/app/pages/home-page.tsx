import { Button } from "@/components/ui/button"
import axios from "axios"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useEffect, useState } from "react"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import CarsDrawer from "@/components/screens/home/cars-drawer"
import Loading from "@/components/screens/loading"
import { useCars } from "@/context/carContext"

export default function HomePage() {
  // const [cars, setCars] = useState([])
  const [currentPage , setCurrentPage] = useState(1);
  // const [lastPage , setLastPage] = useState(1);
  // const [total, setTotal] = useState(0)
  // const [loading, setLoading] = useState(false);

  const {loading, cars} = useCars()
  // console.log('CARS',cars)

  // useEffect(()=>{
  //   const fetchCars = async() =>{
  //     setLoading(true);
  //     try{
  //       const res = await axios.get(`http://localhost:8000/api/car?page=${currentPage}`);
  //       const {data} = res;
  //       console.log(data.cars);
  //       setCars(data.cars.data);
  //       setCurrentPage(data.cars.current_page)
  //       setLastPage(data.cars.last_page)
  //       setTotal(data.cars.total)

  //     }catch(err){
  //       console.error(err);
  //     }finally{
  //       setLoading(false)
  //     }
  //   }
  //   fetchCars();
  //   console.log(cars)
  // }, [currentPage])

  // const handlePageChange = (page:number) =>{
  //   if(page >= 1 && page <= lastPage){
  //     setCurrentPage(page);
  //     window.scrollTo({top:0, behavior:'smooth'})
  //   }
  // }

  // const getPageNumbers = () => {
  //   const pages = []
  //   const maxPagesToShow = 5
    
  //   if (lastPage <= maxPagesToShow) {
  //     for (let i = 1; i <= lastPage; i++) {
  //       pages.push(i)
  //     }
  //   } else {
  //     if (currentPage <= 3) {
  //       for (let i = 1; i <= 4; i++) pages.push(i)
  //       pages.push('ellipsis')
  //       pages.push(lastPage)
  //     } else if (currentPage >= lastPage - 2) {
  //       pages.push(1)
  //       pages.push('ellipsis')
  //       for (let i = lastPage - 3; i <= lastPage; i++) pages.push(i)
  //     } else {
  //       pages.push(1)
  //       pages.push('ellipsis')
  //       for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i)
  //       pages.push('ellipsis')
  //       pages.push(lastPage)
  //     }
  //   }
    
  //   return pages
  // }

  return (
    <main className="flex w-full min-h-screen flex-col items-center">
        {/* Hero Section */}
        <div className='relative w-full h-screen flex items-center justify-center overflow-hidden'>
           
           {/* Video Background */}
           <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover -z-20"
           >
            <source src="/video-bg.webm" type="video/webm"/>
            Your browser does not support the video tag.
           </video>

           {/* Overlay: Adapts opacity/color for Light vs Dark mode */}
           <div className="absolute inset-0 bg-black/40 dark:bg-neutral-950/70 z-10 pointer-events-none transition-colors duration-300"></div>

           {/* Title Section */}
           <div className="absolute top-[20%] left-1/2 -translate-x-1/2 z-20 text-center px-4 w-full">
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 drop-shadow-sm dark:drop-shadow-2xl bg-linear-to-r from-primary-500 to-primary-600 dark:from-primary-400 dark:to-primary-600 bg-clip-text text-transparent">
                Find Your Dream Car
              </h1>
              <p className="text-lg md:text-2xl text-white/60 dark:text-primary-100/90 font-medium max-w-2xl mx-auto drop-shadow-sm transition-colors">
                Experience the ultimate drive with our premium collection.
              </p>
           </div>

           {/* Search Form Container - Fully Adaptive */}
           <form className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 bg-white/40 dark:bg-neutral-900/60 backdrop-blur-xl border border-neutral-300 dark:border-white/10 hover:border-primary/50 transition-all duration-300 p-6 rounded-3xl shadow-xl dark:shadow-2xl w-11/12 max-w-4xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-6">
                
                {/* Type Select */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="type" className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">Type</label>
                  <Select>
                    <SelectTrigger className="w-full bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white border-neutral-300 dark:border-white/20 focus:border-primary hover:border-primary/80 transition-colors">
                      <SelectValue placeholder="Select Type" />
                    </SelectTrigger>
                    <SelectContent className="bg-primary-50 dark:bg-neutral-900 border-neutral-200 dark:border-white/10">
                      <SelectItem value="sedan">Sedan</SelectItem>
                      <SelectItem value="suv">SUV</SelectItem>
                      <SelectItem value="coupe">Coupe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Transmission Select */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="transmission" className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">Transmission</label>
                  <Select>
                    <SelectTrigger className="w-full bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white border-neutral-300 dark:border-white/20 focus:border-primary hover:border-primary/80 transition-colors">
                      <SelectValue placeholder="Transmission" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-neutral-900 border-neutral-200 dark:border-white/10">
                      <SelectItem value="automatic">Automatic</SelectItem>
                      <SelectItem value="manual">Manual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Seats Select */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="seats" className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">Seats</label>
                  <Select>
                    <SelectTrigger className="w-full bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white border-neutral-300 dark:border-white/20 focus:border-primary hover:border-primary/80 transition-colors">
                      <SelectValue placeholder="Seats" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-neutral-900 border-neutral-200 dark:border-white/10">
                      <SelectItem value="2">2 Seats</SelectItem>
                      <SelectItem value="4">4 Seats</SelectItem>
                      <SelectItem value="5">5 Seats</SelectItem>
                      <SelectItem value="7">7+ Seats</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

              </div>
              {/* Primary Button */}
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 text-lg shadow-[0_4px_20px_rgba(160,84,241,0.3)] dark:shadow-[0_0_20px_rgba(160,84,241,0.5)] transition-all hover:scale-[1.01]">
                Search Cars
              </Button>
           </form>
        </div>

        {/* Content Section */}
        <div className="w-full h-full p-10 bg-white dark:bg-neutral-950 transition-colors duration-300">
          {loading ? (
              <Loading/>
          ):(
            <>
              <CarsDrawer />
            
              {/* Shadcn Pagination */}
              {/* {lastPage > 1 && (
                <div className="mt-8 flex justify-center">
                    <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious 
                          onClick={() => handlePageChange(currentPage - 1)}
                          className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                      </PaginationItem>

                      {getPageNumbers().map((page, index) => (
                        page === 'ellipsis' ? (
                          <PaginationItem key={`ellipsis-${index}`}>
                            <PaginationEllipsis />
                          </PaginationItem>
                        ) : (
                          <PaginationItem key={page}>
                            <PaginationLink
                              onClick={() => handlePageChange(page)}
                              isActive={currentPage === page}
                              className="cursor-pointer"
                            >
                              {page}
                            </PaginationLink>
                          </PaginationItem>
                        )
                      ))}

                      <PaginationItem>
                        <PaginationNext 
                          onClick={() => handlePageChange(currentPage + 1)}
                          className={currentPage === lastPage ? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination> */}
                {/* </div>
              )} */}
          </>
          )}
        </div>
    </main>
  )
}