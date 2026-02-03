import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ThemeProvider } from './providers/theme-provide.tsx'
import App from '@/app/index.tsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.tsx'
import { CarsProvider } from './context/carContext.tsx'
import { UsersProvider } from './providers/users-provider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <CarsProvider>
        <UsersProvider>
          <BrowserRouter>
            <ThemeProvider defaultTheme='light' storageKey='vite-ui-theme'>
              <App/>
            </ThemeProvider>
          </BrowserRouter>
        </UsersProvider>
      </CarsProvider>
    </AuthProvider>
  </StrictMode>
)
