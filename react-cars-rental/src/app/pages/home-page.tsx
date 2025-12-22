import { ModeToggle } from '@/components/layouts/mode-toggle'

export default function HomePage() {
  return (
    <div>
        <div className="w-screen h-screen relative flex flex-col justify-center items-center dark:bg-neutral-900">
            <ModeToggle/>
        </div>
    </div>
  )
}
