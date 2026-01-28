import HomePage from "@/app/pages/home-page";
import AboutPage from "@/app/pages/about-page";
import DashboardPage from "@/app/pages/dashboard-page";
import LoginPage from "@/app/auth/login-page";
import ProfilePage from "@/app/pages/profile-page";
import ReservationPage from "@/app/pages/reservation-page";
import GuestRoute from "@/components/guards/guest-route";
import ReservationHistoriquePage from "@/app/pages/reservation-historique-page";
// import ReservationSection from "@/app/pages/reservation-page";

// interface RouteConfig {
//   path: string;
//   element: JSX.Element;
//   isIndex?: boolean;
//   requiresAuth?: boolean;
//   roles?: string[];
// }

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
            <GuestRoute redirectTo='/'>
                <LoginPage authType="login"/>
            </GuestRoute>
        )
    },
    {
        path: '/register',
        element: (
            <GuestRoute redirectTo='/'>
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

// export const ADMIN_ROUTES= [
//   {
//     path: '/admin',
//     element: <AdminPage />,
//     requiresAuth: true,
//     roles: ['admin', 'super_admin'],
//   },
// ];
