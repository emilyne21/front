import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Page } from '../../components/common/Page'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { Badge } from '../../components/ui/badge'
import { DataTable } from '../../components/common/DataTable'
import { obtenerReceta, agregarDetalle } from '../../api/recetas'
import { getSucursales } from '../../services/inventoryApi'
import { ArrowLeft, Plus, FileText, User, Calendar, MapPin, Package } from 'lucide-react'
import { toast } from 'sonner'
import { formatDate } from '../../lib/utils'
import type { IRecipeDetailLine } from '../../types/recipes'

export const RecetaDetalle: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  
  const [isAddingDetalle, setIsAddingDetalle] = useState(false)
  const [detalleForm, setDetalleForm] = useState<IRecipeDetailLine>({
    id_producto: '',
    cantidad: 0
  })

  // Fetch receta
  const { data: receta, isLoading, error } = useQuery({
    queryKey: ['receta', id],
    queryFn: () => obtenerReceta(Number(id!)),
    enabled: !!id
  })

  // Fetch sucursales for context
  const { data: sucursales } = useQuery({
    queryKey: ['sucursales-for-receta-detail'],
    queryFn: () => getSucursales()
  })

  // Add detalle mutation
  const addDetalleMutation = useMutation({
    mutationFn: ({ id_receta, data }: { id_receta: number; data: IRecipeDetailLine }) => 
      agregarDetalle(id_receta, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['receta', id] })
      toast.success('Producto agregado a la receta')
      setIsAddingDetalle(false)
      setDetalleForm({ id_producto: '', cantidad: 0 })
    },
    onError: (error) => {
      toast.error('Error al agregar producto')
      console.error(error)
    }
  })

  const getSucursalNombre = (id: number) => {
    return sucursales?.find(s => s.id_sucursal === id)?.nombre || `Sucursal ${id}`
  }

  const getEstadoColor = (estado: string) => {
    switch (estado.toUpperCase()) {
      case 'ACTIVA':
        return 'text-green-600 bg-green-100'
      case 'COMPLETADA':
        return 'text-blue-600 bg-blue-100'
      case 'CANCELADA':
        return 'text-red-600 bg-red-100'
      case 'PENDIENTE':
        return 'text-yellow-600 bg-yellow-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const handleAddDetalle = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!detalleForm.id_producto.trim() || detalleForm.cantidad <= 0) {
      toast.error('Por favor complete todos los campos correctamente')
      return
    }

    addDetalleMutation.mutate({ 
      id_receta: Number(id!), 
      data: detalleForm 
    })
  }

  if (isLoading) {
    return (
      <Page title="Cargando..." description="Obteniendo información de la receta">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
      </Page>
    )
  }

  if (error || !receta) {
    return (
      <Page title="Error" description="No se pudo cargar la receta">
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-red-600 mb-4">Error al cargar la receta</p>
            <Button onClick={() => navigate('/recetas')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver a Recetas
            </Button>
          </CardContent>
        </Card>
      </Page>
    )
  }

  return (
    <Page 
      title={`Receta #${receta.id_receta}`}
      description="Detalles de la receta médica"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button 
            variant="outline" 
            onClick={() => navigate('/recetas')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver a Recetas
          </Button>
        </div>

        {/* Receta Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Información de la Receta</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">ID de Receta</label>
                    <p className="text-lg font-mono">#{receta.id_receta}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Estado</label>
                    <div className="mt-1">
                      <Badge className={getEstadoColor(receta.estado || '')}>
                        {receta.estado}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Sucursal</label>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span>{getSucursalNombre(receta.id_sucursal)}</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Fecha</label>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span>{formatDate(receta.fecha_receta || '')}</span>
                    </div>
                  </div>
                </div>

                {receta.paciente && (
                  <div>
                    <label className="text-sm font-medium text-gray-700">Paciente</label>
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-500" />
                      <span className="text-lg">{receta.paciente}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Detalles de la Receta */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <Package className="h-5 w-5" />
                    <span>Productos en la Receta</span>
                  </span>
                  {receta.estado === 'ACTIVA' && (
                    <Button 
                      onClick={() => setIsAddingDetalle(true)}
                      size="sm"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Agregar Producto
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {receta.detalles && receta.detalles.length > 0 ? (
                  <DataTable
                    data={receta.detalles}
                    columns={[
                      { 
                        key: 'id_producto', 
                        label: 'Producto',
                        render: (value) => (
                          <div className="flex items-center space-x-2">
                            <Package className="h-4 w-4 text-gray-500" />
                            <span className="font-mono">{value}</span>
                          </div>
                        )
                      },
                      { 
                        key: 'cantidad', 
                        label: 'Cantidad',
                        render: (value) => (
                          <Badge variant="outline">{value}</Badge>
                        )
                      }
                    ]}
                  />
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No hay productos en esta receta</p>
                    {receta.estado === 'ACTIVA' && (
                      <Button 
                        onClick={() => setIsAddingDetalle(true)}
                        className="mt-4"
                        variant="outline"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Agregar Primer Producto
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Acciones</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {receta.estado === 'ACTIVA' && (
                  <Button 
                    className="w-full" 
                    onClick={() => setIsAddingDetalle(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Agregar Producto
                  </Button>
                )}
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => navigate('/orquestador/validacion', { 
                    state: { id_receta: receta.id_receta || '' } 
                  })}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Validar Receta
                </Button>
              </CardContent>
            </Card>

            {/* Receta Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Estadísticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Productos:</span>
                  <span className="font-medium">{receta.detalles?.length || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Estado:</span>
                  <Badge className={getEstadoColor(receta.estado || '')}>
                    {receta.estado}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Add Detalle Modal */}
        {isAddingDetalle && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Agregar Producto a la Receta</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddDetalle} className="space-y-4">
                  <div>
                    <Label htmlFor="id_producto">ID del Producto *</Label>
                    <Input
                      id="id_producto"
                      value={detalleForm.id_producto}
                      onChange={(e) => setDetalleForm(prev => ({ ...prev, id_producto: e.target.value }))}
                      placeholder="ID del producto"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="cantidad">Cantidad *</Label>
                    <Input
                      id="cantidad"
                      type="number"
                      min="1"
                      value={detalleForm.cantidad}
                      onChange={(e) => setDetalleForm(prev => ({ ...prev, cantidad: Number(e.target.value) }))}
                      placeholder="Cantidad"
                      required
                    />
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => {
                        setIsAddingDetalle(false)
                        setDetalleForm({ id_producto: '', cantidad: 0 })
                      }}
                    >
                      Cancelar
                    </Button>
                    <Button 
                      type="submit" 
                      disabled={addDetalleMutation.isPending}
                    >
                      {addDetalleMutation.isPending ? 'Agregando...' : 'Agregar'}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </Page>
  )
}
