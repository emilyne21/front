import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { Page } from '../../components/common/Page'
import { DataTable } from '../../components/common/DataTable'
import { SearchBar } from '../../components/common/SearchBar'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { listarRecetas } from '../../api/recetas'
import { listSucursales as getSucursales } from '../../api/inventario'
import { FileText, Plus, Eye, Calendar, User } from 'lucide-react'
import { formatDate } from '../../lib/utils'
import type { RecetaFilters } from '../../types'

export const ListaRecetas: React.FC = () => {
  const navigate = useNavigate()
  const [filters, setFilters] = useState<RecetaFilters>({})
  // currentPage state removed as it's not used

  // Fetch recetas
  const { data: recetas, isLoading, error } = useQuery({
    queryKey: ['recetas', filters],
    queryFn: () => listarRecetas(filters)
  })

  // Fetch sucursales for filter
  const { data: sucursales } = useQuery({
    queryKey: ['sucursales-for-recetas'],
    queryFn: () => getSucursales()
  })

  const handleSearch = () => {
    // Trigger refetch by updating filters
    setFilters(prev => ({ ...prev }))
  }

  const handleView = (id: number) => {
    navigate(`/recetas/${id}`)
  }

  const handleCreate = () => {
    navigate('/recetas/nueva')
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

  const getSucursalNombre = (id: number) => {
    return sucursales?.find(s => s.id_sucursal === id)?.nombre || `Sucursal ${id}`
  }

  return (
    <Page 
      title="Gestión de Recetas" 
      description="Administrar recetas médicas del sistema"
    >
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold">Recetas</h1>
          </div>
          <Button onClick={handleCreate}>
            <Plus className="h-4 w-4 mr-2" />
            Nueva Receta
          </Button>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Filtros de Búsqueda</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <SearchBar
                    value={filters.busqueda || ''}
                    onChange={(value) => setFilters(prev => ({ ...prev, busqueda: value }))}
                    onSearch={handleSearch}
                    placeholder="Buscar por nombre de paciente..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="estado">Estado</Label>
                  <select
                    id="estado"
                    value={filters.estado || ''}
                    onChange={(e) => setFilters(prev => ({ ...prev, estado: e.target.value || undefined }))}
                    className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm"
                  >
                    <option value="">Todos los estados</option>
                    <option value="ACTIVA">Activa</option>
                    <option value="COMPLETADA">Completada</option>
                    <option value="CANCELADA">Cancelada</option>
                    <option value="PENDIENTE">Pendiente</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="desde">Desde</Label>
                  <Input
                    id="desde"
                    type="date"
                    value={filters.desde || ''}
                    onChange={(e) => setFilters(prev => ({ ...prev, desde: e.target.value || undefined }))}
                  />
                </div>

                <div>
                  <Label htmlFor="hasta">Hasta</Label>
                  <Input
                    id="hasta"
                    type="date"
                    value={filters.hasta || ''}
                    onChange={(e) => setFilters(prev => ({ ...prev, hasta: e.target.value || undefined }))}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recetas Table */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Recetas ({recetas?.length || 0})</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              data={recetas || []}
              columns={[
                { 
                  key: 'id_receta', 
                  label: 'ID',
                  render: (value) => <Badge variant="outline">#{value}</Badge>
                },
                { 
                  key: 'id_sucursal', 
                  label: 'Sucursal',
                  render: (value) => getSucursalNombre(value)
                },
                { 
                  key: 'nombre_paciente', 
                  label: 'Paciente',
                  render: (value) => (
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-500" />
                      <span>{value || 'No especificado'}</span>
                    </div>
                  )
                },
                { 
                  key: 'estado', 
                  label: 'Estado',
                  render: (value) => (
                    <Badge className={getEstadoColor(value)}>
                      {value}
                    </Badge>
                  )
                },
                { 
                  key: 'fecha_receta', 
                  label: 'Fecha',
                  render: (value) => (
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span>{formatDate(value)}</span>
                    </div>
                  )
                },
                { 
                  key: 'id_receta', 
                  label: 'Acciones',
                  render: (value) => (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleView(value)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      Ver
                    </Button>
                  )
                }
              ]}
              loading={isLoading}
              error={error?.message}
            />
          </CardContent>
        </Card>
      </div>
    </Page>
  )
}
