import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Page } from '../../components/common/Page'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Button } from '../../components/ui/button'
import { getProducto } from '../../api/catalogo'
import { ArrowLeft, Edit, Package, Pill, AlertCircle, Barcode } from 'lucide-react'
import type { Producto } from '../../types'

export const ProductoDetalle: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const { data: producto, isLoading, error } = useQuery({
    queryKey: ['producto', id],
    queryFn: () => getProducto(id!),
    enabled: !!id
  })

  if (isLoading) {
    return (
      <Page title="Cargando..." description="Obteniendo información del producto">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
      </Page>
    )
  }

  if (error || !producto) {
    return (
      <Page title="Error" description="No se pudo cargar el producto">
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-red-600 mb-4">Error al cargar el producto</p>
            <Button onClick={() => navigate('/catalogo')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver al Catálogo
            </Button>
          </CardContent>
        </Card>
      </Page>
    )
  }

  const getStatusInfo = (producto: Producto) => {
    if (!producto.habilitado) {
      return { 
        status: 'Deshabilitado', 
        color: 'text-red-600 bg-red-100', 
        icon: AlertCircle 
      }
    }
    if (producto.requiere_receta) {
      return { 
        status: 'Requiere Receta', 
        color: 'text-blue-600 bg-blue-100', 
        icon: Pill 
      }
    }
    return { 
      status: 'Activo', 
      color: 'text-green-600 bg-green-100', 
      icon: Package 
    }
  }

  const statusInfo = getStatusInfo(producto)
  const StatusIcon = statusInfo.icon

  return (
    <Page 
      title={producto.nombre}
      description="Detalles del producto"
    >
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex items-center justify-between">
          <Button 
            variant="outline" 
            onClick={() => navigate('/catalogo')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al Catálogo
          </Button>
          <Button onClick={() => navigate(`/catalogo/${id}/editar`)}>
            <Edit className="h-4 w-4 mr-2" />
            Editar Producto
          </Button>
        </div>

        {/* Product Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <StatusIcon className="h-5 w-5" />
                  <span>Información General</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">ID del Producto</label>
                    <p className="text-lg font-mono">{producto._id}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Estado</label>
                    <div className="mt-1">
                      <Badge className={statusInfo.color}>
                        {statusInfo.status}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Código ATC</label>
                    <p className="text-lg">{producto.codigo_atc || 'No especificado'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Requiere Receta</label>
                    <p className="text-lg">{producto.requiere_receta ? 'Sí' : 'No'}</p>
                  </div>
                </div>

                {producto.keywords && producto.keywords.length > 0 && (
                  <div>
                    <label className="text-sm font-medium text-gray-700">Keywords</label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {producto.keywords.map((keyword, index) => (
                        <Badge key={index} variant="outline">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Variantes */}
            {producto.variantes && producto.variantes.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Barcode className="h-5 w-5" />
                    <span>Variantes del Producto</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {producto.variantes.map((variante, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                          <div>
                            <label className="text-sm font-medium text-gray-700">Código de Barras</label>
                            <p className="font-mono text-sm">{variante.codigo_barras}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Forma Farmacéutica</label>
                            <p className="text-sm">{variante.forma_farmaceutica || 'No especificado'}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Concentración/Dosis</label>
                            <p className="text-sm">{variante.concentracion_dosis || 'No especificado'}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Unidades por Paquete</label>
                            <p className="text-sm">{variante.unidades_por_paquete || 'No especificado'}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button 
                  className="w-full" 
                  onClick={() => navigate(`/catalogo/${id}/editar`)}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Editar Producto
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => navigate('/orquestador/disponibilidad', { 
                    state: { producto: producto._id } 
                  })}
                >
                  <Package className="h-4 w-4 mr-2" />
                  Ver Disponibilidad
                </Button>
              </CardContent>
            </Card>

            {/* Product Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Estadísticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Variantes:</span>
                  <span className="font-medium">{producto.variantes?.length || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Keywords:</span>
                  <span className="font-medium">{producto.keywords?.length || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Código ATC:</span>
                  <span className="font-medium">{producto.codigo_atc ? 'Sí' : 'No'}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Page>
  )
}
