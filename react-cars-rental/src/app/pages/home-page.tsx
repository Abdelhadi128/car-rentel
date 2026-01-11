import { Button } from "@/components/ui/button"
import axios from "axios"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useEffect, useState } from "react"
import { Spinner } from "@/components/ui/spinner"
// import CarCard from "@/components/screens/home/car-card"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import CarsDrawer from "@/components/screens/home/cars-drawer"

export default function HomePage() {
  const [cars, setCars] = useState([])
  const [currentPage , setCurrentPage] = useState(1);
  const [lastPage , setLastPage] = useState(1);
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false);
  // const itemsPerPage = 9; 

  useEffect(()=>{
    const fetchCars = async() =>{

      setLoading(true);
      try{
        const res = await axios.get(`http://localhost:8000/api/cars?page=${currentPage}`);
        const {data} = res;
        console.log(data.cars);
        setCars(data.cars.data);
        setCurrentPage(data.cars.current_page)
        setLastPage(data.cars.last_page)
        setTotal(data.cars.total)

      }catch(err){
        console.error(err);
      }finally{
        setLoading(false)
      }
    }
    fetchCars();
    console.log(cars)
  }, [currentPage])

  const handlePageChange = (page:number) =>{
    if(page >= 1 && page <= lastPage){
      setCurrentPage(page);
      window.scrollTo({top:0, behavior:'smooth'})
    }
  }

  const getPageNumbers = () => {
    const pages = []
    const maxPagesToShow = 5
    
    if (lastPage <= maxPagesToShow) {
      for (let i = 1; i <= lastPage; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i)
        pages.push('ellipsis')
        pages.push(lastPage)
      } else if (currentPage >= lastPage - 2) {
        pages.push(1)
        pages.push('ellipsis')
        for (let i = lastPage - 3; i <= lastPage; i++) pages.push(i)
      } else {
        pages.push(1)
        pages.push('ellipsis')
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i)
        pages.push('ellipsis')
        pages.push(lastPage)
      }
    }
    
    return pages
  }

  return (
    <main className="flex w-full min-h-screen flex-col items-center  ">
        <div className='relative w-full h-96'>
           <img src="/images/homebg.png"  alt=""  className='absolute size-full object-cover'/>
           {/* <video autoPlay muted loop playsInline className="relative">
            <source src="/video-bg.webm" type="video/webm"/>
              <div className="absolute w-full h-full bg-neutral-950/60 z-20"></div>
            Your browser does not support the video tag.
           </video> */}
           <form className="absolute left-1/2 -translate-x-1/2 bottom-5 bg-white/70 dark:bg-neutral-950/70 backdrop-blur-md p-5 rounded-2xl shadow-lg">
           <div className=" grid grid-cols-1 md:grid-cols-3 gap-4  w-full mb-2">
            <div>
              <label htmlFor="">Type</label>
              <Select>
                <SelectTrigger className="w-45">
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="">Transmission type</label>
              <Select>
                <SelectTrigger className="w-45">
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="">Seats</label>
              <Select>
                <SelectTrigger className="w-45">
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
            </div>
            <Button type="submit" className="w-full">Search</Button>
           </form>
        </div>
        <div className="w-full h-full p-10 ">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Spinner/>
            </div>
          ):(
            <>
              {/* {total > 0 && (
                <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                  Showing {((currentPage - 1) * 15) + 1} to {Math.min(currentPage * 15, total)} of {total} cars
                </div>
              )} */}

              <CarsDrawer cars={cars}/>
            {/* Shadcn Pagination */}
            {lastPage > 1 && (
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
              </Pagination>
            )}
          </>
          )}
        </div>
    </main>
  )
}