import { Route, Routes } from 'react-router-dom'
import { ADMIN_ROUTES, AUTH_ROUTES, PROTECTED_ROUTES, PUBLIC_ROUTES } from '@/routes'
import ProtectedRoute from '@/components/guards/protected-route'
import Layout from './_layout'
import NotFounPage from './pages/not-found-page'
import { Toaster} from 'react-hot-toast'
import { useAuth } from '@/context/AuthContext'
import { UserRole } from '@/types'
export default function App() {
    const {user} = useAuth()
    const isAdmin = user?.role === UserRole.Admin
    return (
        <>
            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 4000,
                    style: {
                        fontSize: '14px',
                    },
                }}
            />
            <Routes>
                <Route path='/' element={<Layout/>}>
                    {!isAdmin && 
                        PUBLIC_ROUTES.map(({path, element})=>(
                            path === '/' ? 
                                <Route index path={path} element={element}/>:
                                <Route path={path} element={element}/>
                        ))
                    }

                    {!isAdmin && 
                        AUTH_ROUTES.map((route) => (
                            <Route key={route.path} path={route.path} element={route.element} />
                        ))
                    }

                    {!isAdmin && 
                        PROTECTED_ROUTES.map(({path, element})=>(
                            <Route 
                                key={path} 
                                path={path} 
                                element={
                                    <ProtectedRoute>
                                    {element}
                                    </ProtectedRoute>
                                }
                            />
                        ))
                    }
                    {isAdmin && 
                        ADMIN_ROUTES.map(({path, element})=>(
                            path === '/admin' ?
                                <Route 
                                    index
                                    key={path}
                                    path={path}
                                    element={
                                        <ProtectedRoute>
                                        {element}
                                        </ProtectedRoute>
                                    }
                                /> :
                                <Route 
                                    key={path}
                                    path={path}
                                    element={
                                        <ProtectedRoute>
                                        {element}
                                        </ProtectedRoute>
                                    }
                                />
                        ))
                    } 
                    <Route path='*' element={<NotFounPage/>}/>
                </Route>
            </Routes>
        </>
    )
}
