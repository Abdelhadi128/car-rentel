import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { useEffect } from "react";

type LoadingProps = {
  className?: string
}

export default function Loading({className}:LoadingProps) {
  // const {loading} = useAuth()

  // useEffect(() => {
  //   if (loading) {
  //     document.body.style.overflowY = 'hidden';
  //   } else {
  //     document.body.style.overflowY = '';
  //   }

  //   return () => {
  //     document.body.style.overflowY = '';
  //   };
  // }, [loading]);
  return (
    <div className={cn('absolute inset-0 flex flex-col justify-center items-center z-40 bg-primary-100 dark:bg-neutral-950 overflow-y-hidden', className)}>
      <Spinner className="size-16 text-primary " />
    </div>
  )
}
