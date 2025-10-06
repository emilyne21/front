import React, { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { Page } from '../../components/common/Page'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { crearReceta } from '../../api/recetas'
import { listSucursales } from '../../api/inventario'
import { FileText, ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import type { RecetaFormData } from '../../types'

export const NuevaReceta: React.FC = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  
  const [formData, setFormData] = useState<RecetaFormData>({
    id_sucursal: 0,
    nombre_paciente: ''
  })

  // Fetch sucursales for dropdown
  const { data: sucursales, isLoading: loadingSucursales } = useQuery({
    queryKey: ['sucursales-for-receta'],
    queryFn: () => listSucursales()
  })

  // Create receta mutation
  const createMutation = useMutation({
    mutationFn: crearReceta,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['recetas'] })
      toast.success('Receta creada exitosamente')
      navigate(`/recetas/${data.id_receta}`)
    },
    onError: (error) => {
      toast.error('Error al crear receta')
      console.error(error)
    }
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (formData.id_sucursal === 0) {
      toast.error('Por favor seleccione una sucursal')
      return
    }

    createMutation.mutate(formData)
  }

  const handleChange = (field: keyof RecetaFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const value = field === 'id_sucursal' 
      ? Number(e.target.value)
      : e.target.value

    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <Page 
      title="Nueva Receta" 
      description="Crear una nueva receta médica"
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

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Información de la Receta</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="id_sucursal">Sucursal *</Label>
                  {loadingSucursales ? (
                    <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                  ) : (
                    <select
                      id="id_sucursal"
                      value={formData.id_sucursal}
                      onChange={handleChange('id_sucursal')}
                      className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm"
                      required
                    >
                      <option value={0}>Seleccionar sucursal</option>
                      {sucursales?.map(sucursal => (
                        <option key={sucursal.id_sucursal} value={sucursal.id_sucursal}>
                          {sucursal.nombre} - {sucursal.distrito}
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                <div>
                  <Label htmlFor="nombre_paciente">Nombre del Paciente</Label>
                  <Input
                    id="nombre_paciente"
                    value={formData.nombre_paciente}
                    onChange={handleChange('nombre_paciente')}
                    placeholder="Nombre completo del paciente (opcional)"
                  />
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Información Importante</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• La receta se creará en estado "ACTIVA"</li>
                  <li>• Podrá agregar productos después de crear la receta</li>
                  <li>• El nombre del paciente es opcional pero recomendado</li>
                </ul>
              </div>

              <div className="flex justify-end space-x-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => navigate('/recetas')}
                >
                  Cancelar
                </Button>
                <Button 
                  type="submit" 
                  disabled={createMutation.isPending || formData.id_sucursal === 0}
                >
                  {createMutation.isPending ? 'Creando...' : 'Crear Receta'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </Page>
  )
}
