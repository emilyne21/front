import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Page } from '../../components/common/Page'
import { DataTable } from '../../components/common/DataTable'
import { SearchBar } from '../../components/common/SearchBar'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { 
  listSucursales, 
  createSucursal, 
  updateSucursal 
} from '../../api/inventario'
import { SucursalForm } from './SucursalForm'
import { Plus, Edit, MapPin } from 'lucide-react'
import { toast } from 'sonner'
import type { Sucursal, SucursalFormData } from '../../types'

export const SucursalesList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDistrito, setSelectedDistrito] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingSucursal, setEditingSucursal] = useState<Sucursal | null>(null)
  const queryClient = useQueryClient()

  // Fetch sucursales
  const { data: sucursales, isLoading, error } = useQuery({
    queryKey: ['sucursales', selectedDistrito],
    queryFn: () => listSucursales({ distrito: selectedDistrito || undefined })
  })

  // Create mutation
  const createMutation = useMutation({
    mutationFn: createSucursal,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sucursales'] })
      toast.success('Sucursal creada exitosamente')
      setIsFormOpen(false)
    },
    onError: (error) => {
      toast.error('Error al crear sucursal')
      console.error(error)
    }
  })

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: SucursalFormData }) => 
      updateSucursal(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sucursales'] })
      toast.success('Sucursal actualizada exitosamente')
      setIsFormOpen(false)
      setEditingSucursal(null)
    },
    onError: (error) => {
      toast.error('Error al actualizar sucursal')
      console.error(error)
    }
  })

  // Filter sucursales by search term
  const filteredSucursales = sucursales?.filter(sucursal =>
    sucursal.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sucursal.distrito.toLowerCase().includes(searchTerm.toLowerCase())
  ) || []

  // Get unique distritos for filter
  const distritos = [...new Set(sucursales?.map(s => s.distrito) || [])]

  const handleCreate = (data: SucursalFormData) => {
    createMutation.mutate(data)
  }

  const handleUpdate = (data: SucursalFormData) => {
    if (editingSucursal) {
      updateMutation.mutate({ id: editingSucursal.id_sucursal, data })
    }
  }

  const handleEdit = (sucursal: Sucursal) => {
    setEditingSucursal(sucursal)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingSucursal(null)
  }

  return (
    <Page 
      title="Gestión de Sucursales" 
      description="Administrar sucursales del sistema de inventario"
    >
      <div className="space-y-6">
        {/* Filters and Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>Filtros y Búsqueda</span>
              </span>
              <Button onClick={() => setIsFormOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Nueva Sucursal
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <SearchBar
                  value={searchTerm}
                  onChange={setSearchTerm}
                  placeholder="Buscar por nombre o distrito..."
                />
              </div>
              <div className="w-full sm:w-48">
                <select
                  value={selectedDistrito}
                  onChange={(e) => setSelectedDistrito(e.target.value)}
                  className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm"
                >
                  <option value="">Todos los distritos</option>
                  {distritos.map(distrito => (
                    <option key={distrito} value={distrito}>
                      {distrito}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sucursales Table */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Sucursales ({filteredSucursales.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              data={filteredSucursales}
              columns={[
                { 
                  key: 'id_sucursal', 
                  label: 'ID',
                  render: (value) => <Badge variant="outline">{value}</Badge>
                },
                { key: 'nombre', label: 'Nombre' },
                { 
                  key: 'distrito', 
                  label: 'Distrito',
                  render: (value) => <Badge>{value}</Badge>
                },
                { key: 'direccion', label: 'Dirección' },
                { 
                  key: 'id_sucursal', 
                  label: 'Acciones',
                  render: (_, item) => (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(item as Sucursal)}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Editar
                    </Button>
                  )
                }
              ]}
              loading={isLoading}
              error={error?.message}
              onRetry={() => queryClient.invalidateQueries({ queryKey: ['sucursales'] })}
            />
          </CardContent>
        </Card>

        {/* Form Modal */}
        {isFormOpen && (
          <SucursalForm
            sucursal={editingSucursal}
            onSubmit={editingSucursal ? handleUpdate : handleCreate}
            onCancel={handleCloseForm}
            isLoading={createMutation.isPending || updateMutation.isPending}
          />
        )}
      </div>
    </Page>
  )
}
