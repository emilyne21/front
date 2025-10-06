import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { X } from 'lucide-react'
import type { Sucursal, SucursalFormData } from '../../types'

interface SucursalFormProps {
  sucursal?: Sucursal | null
  onSubmit: (data: SucursalFormData) => void
  onCancel: () => void
  isLoading?: boolean
}

export const SucursalForm: React.FC<SucursalFormProps> = ({
  sucursal,
  onSubmit,
  onCancel,
  isLoading = false
}) => {
  const [formData, setFormData] = useState<SucursalFormData>({
    nombre: '',
    distrito: '',
    direccion: ''
  })

  useEffect(() => {
    if (sucursal) {
      setFormData({
        nombre: sucursal.nombre,
        distrito: sucursal.distrito,
        direccion: sucursal.direccion || ''
      })
    }
  }, [sucursal])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleChange = (field: keyof SucursalFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }))
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>
            {sucursal ? 'Editar Sucursal' : 'Nueva Sucursal'}
          </CardTitle>
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="nombre">Nombre *</Label>
              <Input
                id="nombre"
                value={formData.nombre}
                onChange={handleChange('nombre')}
                placeholder="Nombre de la sucursal"
                required
              />
            </div>

            <div>
              <Label htmlFor="distrito">Distrito *</Label>
              <Input
                id="distrito"
                value={formData.distrito}
                onChange={handleChange('distrito')}
                placeholder="Distrito"
                required
              />
            </div>

            <div>
              <Label htmlFor="direccion">Dirección</Label>
              <Input
                id="direccion"
                value={formData.direccion}
                onChange={handleChange('direccion')}
                placeholder="Dirección completa (opcional)"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Guardando...' : (sucursal ? 'Actualizar' : 'Crear')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
