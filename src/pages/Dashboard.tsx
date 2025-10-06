import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { Page } from '../components/common/Page'
import { KpiCard } from '../components/common/KpiCard'
import { DataTable } from '../components/common/DataTable'
import { Loading } from '../components/common/Loading'
import { ErrorState } from '../components/common/ErrorState'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Badge } from '../components/ui/badge'
import { 
  getHealth as getInventarioHealth,
  listSucursales 
} from '../api/inventario'
import { 
  health as getRecetasHealth,
  listarRecetas 
} from '../api/recetas'
import { 
  health as getCatalogoHealth 
} from '../api/catalogo'
import { 
  health as getOrquestadorHealth 
} from '../api/orquestador'
import { 
  health as getAnaliticoHealth 
} from '../api/analitico'
import { 
  Activity, 
  Package, 
  FileText, 
  Search, 
  Settings, 
  BarChart3,
  CheckCircle,
  XCircle
} from 'lucide-react'
import { formatDate } from '../lib/utils'

export const Dashboard: React.FC = () => {
  // Health checks for all services
  const { data: inventarioHealth, isLoading: inventarioLoading } = useQuery({
    queryKey: ['inventario-health'],
    queryFn: getInventarioHealth,
    refetchInterval: 30000
  })
  
  const { data: recetasHealth, isLoading: recetasLoading } = useQuery({
    queryKey: ['recetas-health'],
    queryFn: getRecetasHealth,
    refetchInterval: 30000
  })
  
  const { data: catalogoHealth, isLoading: catalogoLoading } = useQuery({
    queryKey: ['catalogo-health'],
    queryFn: getCatalogoHealth,
    refetchInterval: 30000
  })
  
  const { data: orquestadorHealth, isLoading: orquestadorLoading } = useQuery({
    queryKey: ['orquestador-health'],
    queryFn: getOrquestadorHealth,
    refetchInterval: 30000
  })
  
  const { data: analiticoHealth, isLoading: analiticoLoading } = useQuery({
    queryKey: ['analitico-health'],
    queryFn: getAnaliticoHealth,
    refetchInterval: 30000
  })

  // Recent data
  const { data: sucursales, isLoading: sucursalesLoading } = useQuery({
    queryKey: ['sucursales-recent'],
    queryFn: () => listSucursales(),
    select: (data) => data.slice(0, 5) // Get only first 5
  })

  const { data: recetas, isLoading: recetasDataLoading } = useQuery({
    queryKey: ['recetas-recent'],
    queryFn: () => listarRecetas(),
    select: (data) => data.slice(0, 5) // Get only first 5
  })

  const getServiceStatus = (health: any, loading: boolean) => {
    if (loading) return { status: 'loading', color: 'text-gray-600 bg-gray-100' }
    if (!health) return { status: 'error', color: 'text-red-600 bg-red-100' }
    return health.status === 'OK' 
      ? { status: 'success', color: 'text-green-600 bg-green-100' }
      : { status: 'error', color: 'text-red-600 bg-red-100' }
  }

  const services = [
    { name: 'Inventario', health: inventarioHealth, loading: inventarioLoading, icon: Package },
    { name: 'Recetas', health: recetasHealth, loading: recetasLoading, icon: FileText },
    { name: 'Catálogo', health: catalogoHealth, loading: catalogoLoading, icon: Search },
    { name: 'Orquestador', health: orquestadorHealth, loading: orquestadorLoading, icon: Settings },
    { name: 'Analítico', health: analiticoHealth, loading: analiticoLoading, icon: BarChart3 }
  ]

  const allServicesHealthy = services.every(service => 
    !service.loading && service.health?.status === 'OK'
  )

  return (
    <Page 
      title="Dashboard" 
      description="Panel de control de PharmaTrack - Monitoreo de servicios y datos recientes"
    >
      <div className="space-y-6">
        {/* Service Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {services.map((service) => {
            const Icon = service.icon
            const status = getServiceStatus(service.health, service.loading)
            
            return (
              <KpiCard
                key={service.name}
                title={service.name}
                value={status.status === 'loading' ? '...' : status.status === 'success' ? 'OK' : 'Error'}
                status={status.status as any}
                icon={<Icon className="h-4 w-4" />}
                className="text-center"
              />
            )
          })}
        </div>

        {/* Overall Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Estado General del Sistema</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              {allServicesHealthy ? (
                <>
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-green-600 font-medium">Todos los servicios operativos</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 text-red-600" />
                  <span className="text-red-600 font-medium">Algunos servicios presentan problemas</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Sucursales */}
          <Card>
            <CardHeader>
              <CardTitle>Últimas Sucursales</CardTitle>
            </CardHeader>
            <CardContent>
              {sucursalesLoading ? (
                <Loading message="Cargando sucursales..." />
              ) : sucursales ? (
                <DataTable
                  data={sucursales}
                  columns={[
                    { key: 'nombre', label: 'Nombre' },
                    { key: 'distrito', label: 'Distrito' },
                    { 
                      key: 'id_sucursal', 
                      label: 'ID',
                      render: (value) => <Badge variant="outline">{value}</Badge>
                    }
                  ]}
                />
              ) : (
                <ErrorState message="No se pudieron cargar las sucursales" />
              )}
            </CardContent>
          </Card>

          {/* Recent Recetas */}
          <Card>
            <CardHeader>
              <CardTitle>Últimas Recetas</CardTitle>
            </CardHeader>
            <CardContent>
              {recetasDataLoading ? (
                <Loading message="Cargando recetas..." />
              ) : recetas ? (
                <DataTable
                  data={recetas}
                  columns={[
                    { key: 'id_receta', label: 'ID' },
                    { key: 'nombre_paciente', label: 'Paciente' },
                    { 
                      key: 'estado', 
                      label: 'Estado',
                      render: (value) => (
                        <Badge className={value === 'ACTIVA' ? 'text-green-600 bg-green-100' : 'text-gray-600 bg-gray-100'}>
                          {value}
                        </Badge>
                      )
                    },
                    { 
                      key: 'fecha_receta', 
                      label: 'Fecha',
                      render: (value) => formatDate(value)
                    }
                  ]}
                />
              ) : (
                <ErrorState message="No se pudieron cargar las recetas" />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Page>
  )
}
