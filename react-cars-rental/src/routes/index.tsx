import HomePage from "@/app/pages/home-page";
import AboutPage from "@/app/pages/about-page";
import DashboardPage from "@/app/pages/dashboard-page";
import LoginPage from "@/app/auth/login-page";
import ProfilePage from "@/app/pages/profile-page";
import ReservationPage from "@/app/pages/reservation-page";
import GuestRoute from "@/components/guards/guest-route";
import CarsPage from "@/app/pages/admin/cars_page";
import { H1 } from "@/components/ui/typography";
import UsersPage from "@/app/pages/admin/users-page";


export const PUBLIC_ROUTES = [
    {
        path: '/',
        element: <HomePage/>
    },
    {
        path: '/about',
        element: <AboutPage/>
    },
    {
        path: '/contact',
        element: <AboutPage/>
    },
];

export const AUTH_ROUTES = [
    {
        path: '/login',
        element: (
            <GuestRoute >
                <LoginPage authType="login"/>
            </GuestRoute>
        )
    },
    {
        path: '/register',
        element: (
            <GuestRoute>
                <LoginPage authType="register"/>
            </GuestRoute>
        )
    },
];

export const PROTECTED_ROUTES = [
    {
        path: '/dashboard',
        element: <DashboardPage/>
    },
    {
        path: '/profile',
        element: <ProfilePage/>
    },
    {
        path: '/reservation/:id',
        element: <ReservationPage/>
    }
]

export const ADMIN_ROUTES= [
  {
    path: '/admin/cars',
    element: <CarsPage />,
  },
  {
    path: '/admin/users',
    element: <UsersPage/>,
  },
  {
    path: '/admin/reservations',
    element: <H1 className="mt-20">Reservations Page</H1>,
  },
  {
    path: '/admin/car_maintenance',
    element: <H1 className="mt-20">Car Maintenance Page</H1>,
  },
  {
    path: '/admin',
    element: <H1 className="mt-20">Dashboard Page</H1>,
  },
];
