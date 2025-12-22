import { Route, Routes } from 'react-router-dom'
import { PROTECTED_ROUTES, PUBLIC_ROUTES } from '@/routes'
import ProtectedRoute from '@/components/guards/protected-route'
import Layout from './_layout'

export default function App() {

    return (
        <Routes>
            <Route path='/' element={<Layout/>}>
                {
                    PUBLIC_ROUTES.map(({path, element})=>(
                        path === '/' ? 
                            <Route index path={path} element={element}/>:
                            <Route path={path} element={element}/>
                    ))
                }

                {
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
            </Route>
        </Routes>
    )
}
