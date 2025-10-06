import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs'
import { Badge } from '../ui/badge'
// Card component not used in this file
import { 
  Home, 
  Package, 
  Search, 
  FileText, 
  Settings, 
  BarChart3, 
  Info,
  Activity
} from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { getHealth as getInventarioHealth } from '../../api/inventario'
import { health as getRecetasHealth } from '../../api/recetas'
import { health as getCatalogoHealth } from '../../api/catalogo'
import { health as getOrquestadorHealth } from '../../api/orquestador'
import { health as getAnaliticoHealth } from '../../api/analitico'

const navigationItems = [
  { path: '/', label: 'Dashboard', icon: Home },
  { path: '/inventario', label: 'Inventario', icon: Package },
  { path: '/catalogo', label: 'Catálogo', icon: Search },
  { path: '/recetas', label: 'Recetas', icon: FileText },
  { path: '/orquestador', label: 'Orquestador', icon: Settings },
  { path: '/analitica', label: 'Analítica', icon: BarChart3 },
  { path: '/test', label: 'Test API', icon: Info },
  { path: '/about', label: 'About', icon: Info }
]

export const Layout: React.FC = () => {
  const location = useLocation()
  
  // Health checks for all services
  const { data: inventarioHealth } = useQuery({
    queryKey: ['inventario-health'],
    queryFn: getInventarioHealth,
    refetchInterval: 30000
  })
  
  const { data: recetasHealth } = useQuery({
    queryKey: ['recetas-health'],
    queryFn: getRecetasHealth,
    refetchInterval: 30000
  })
  
  const { data: catalogoHealth } = useQuery({
    queryKey: ['catalogo-health'],
    queryFn: getCatalogoHealth,
    refetchInterval: 30000
  })
  
  const { data: orquestadorHealth } = useQuery({
    queryKey: ['orquestador-health'],
    queryFn: getOrquestadorHealth,
    refetchInterval: 30000
  })
  
  const { data: analiticoHealth } = useQuery({
    queryKey: ['analitico-health'],
    queryFn: getAnaliticoHealth,
    refetchInterval: 30000
  })

  const getServiceStatus = (health: any) => {
    if (!health) return 'loading'
    return health.status === 'OK' ? 'success' : 'error'
  }

  const getCurrentTab = () => {
    const path = location.pathname
    if (path === '/') return 'dashboard'
    if (path.startsWith('/inventario')) return 'inventario'
    if (path.startsWith('/catalogo')) return 'catalogo'
    if (path.startsWith('/recetas')) return 'recetas'
    if (path.startsWith('/orquestador')) return 'orquestador'
    if (path.startsWith('/analitica')) return 'analitica'
    if (path.startsWith('/about')) return 'about'
    return 'dashboard'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Activity className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold text-gray-900">PharmaTrack</h1>
              </div>
              
              {/* Service Status Indicators */}
              <div className="hidden md:flex items-center space-x-2">
                <Badge variant={getServiceStatus(inventarioHealth) === 'success' ? 'default' : 'destructive'}>
                  Inventario
                </Badge>
                <Badge variant={getServiceStatus(recetasHealth) === 'success' ? 'default' : 'destructive'}>
                  Recetas
                </Badge>
                <Badge variant={getServiceStatus(catalogoHealth) === 'success' ? 'default' : 'destructive'}>
                  Catálogo
                </Badge>
                <Badge variant={getServiceStatus(orquestadorHealth) === 'success' ? 'default' : 'destructive'}>
                  Orquestador
                </Badge>
                <Badge variant={getServiceStatus(analiticoHealth) === 'success' ? 'default' : 'destructive'}>
                  Analítico
                </Badge>
              </div>
            </div>
            
            {/* API Base URL Display */}
            <div className="text-sm text-muted-foreground">
              <span className="font-medium">API:</span> {import.meta.env.VITE_API_BASE_URL || 'No configurado'}
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="container mx-auto px-6">
          <Tabs value={getCurrentTab()} className="w-full">
            <TabsList className="grid w-full grid-cols-7">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <TabsTrigger 
                    key={item.path} 
                    value={item.path === '/' ? 'dashboard' : item.path.split('/')[1]}
                    asChild
                  >
                    <a 
                      href={item.path}
                      className="flex items-center space-x-2 px-4 py-2"
                    >
                      <Icon className="h-4 w-4" />
                      <span className="hidden sm:inline">{item.label}</span>
                    </a>
                  </TabsTrigger>
                )
              })}
            </TabsList>
          </Tabs>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-6">
        <Outlet />
      </main>
    </div>
  )
}
