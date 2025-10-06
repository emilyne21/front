import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Page } from '../../components/common/Page'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { Badge } from '../../components/ui/badge'
import { ArrowLeft, Plus, X, Package } from 'lucide-react'
import { crearProducto, upsertProducto, getProducto } from '../../api/catalogo'
import { toast } from 'sonner'
import type { ProductoFormData, ProductoVariante } from '../../types'

export const ProductoForm: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const isEditing = !!id && id !== 'nuevo'

  const [formData, setFormData] = useState<ProductoFormData>({
    nombre: '',
    codigo_atc: '',
    requiere_receta: false,
    habilitado: true,
    keywords: []
  })

  const [variantes, setVariantes] = useState<ProductoVariante[]>([])
  const [newKeyword, setNewKeyword] = useState('')

  // Fetch existing product if editing
  const { data: existingProduct, isLoading: loadingProduct } = useQuery({
    queryKey: ['producto', id],
    queryFn: () => getProducto(id!),
    enabled: isEditing
  })

  // Create mutation
  const createMutation = useMutation({
    mutationFn: crearProducto,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['productos'] })
      toast.success('Producto creado exitosamente')
      navigate(`/catalogo/${data._id}`)
    },
    onError: (error) => {
      toast.error('Error al crear producto')
      console.error(error)
    }
  })

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: ProductoFormData }) => 
      upsertProducto(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productos'] })
      queryClient.invalidateQueries({ queryKey: ['producto', id] })
      toast.success('Producto actualizado exitosamente')
      navigate(`/catalogo/${id}`)
    },
    onError: (error) => {
      toast.error('Error al actualizar producto')
      console.error(error)
    }
  })

  // Load existing product data
  useEffect(() => {
    if (existingProduct) {
      setFormData({
        nombre: existingProduct.nombre,
        codigo_atc: existingProduct.codigo_atc || '',
        requiere_receta: existingProduct.requiere_receta || false,
        habilitado: existingProduct.habilitado || true,
        keywords: existingProduct.keywords || []
      })
      setVariantes(existingProduct.variantes || [])
    }
  }, [existingProduct])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const submitData = {
      ...formData,
      variantes: variantes.length > 0 ? variantes : undefined
    }

    if (isEditing) {
      updateMutation.mutate({ id: id!, data: submitData })
    } else {
      createMutation.mutate(submitData)
    }
  }

  const handleChange = (field: keyof ProductoFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const value = e.target.type === 'checkbox' 
      ? (e.target as HTMLInputElement).checked
      : e.target.value

    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const addKeyword = () => {
    if (newKeyword.trim() && !formData.keywords?.includes(newKeyword.trim())) {
      setFormData(prev => ({
        ...prev,
        keywords: [...(prev.keywords || []), newKeyword.trim()]
      }))
      setNewKeyword('')
    }
  }

  const removeKeyword = (keyword: string) => {
    setFormData(prev => ({
      ...prev,
      keywords: prev.keywords?.filter(k => k !== keyword) || []
    }))
  }

  const addVariante = () => {
    setVariantes(prev => [...prev, {
      codigo_barras: '',
      forma_farmaceutica: '',
      concentracion_dosis: '',
      unidades_por_paquete: 0
    }])
  }

  const updateVariante = (index: number, field: keyof ProductoVariante, value: any) => {
    setVariantes(prev => prev.map((v, i) => 
      i === index ? { ...v, [field]: value } : v
    ))
  }

  const removeVariante = (index: number) => {
    setVariantes(prev => prev.filter((_, i) => i !== index))
  }

  if (loadingProduct) {
    return (
      <Page title="Cargando..." description="Obteniendo información del producto">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
      </Page>
    )
  }

  return (
    <Page 
      title={isEditing ? 'Editar Producto' : 'Nuevo Producto'}
      description={isEditing ? 'Modificar información del producto' : 'Crear un nuevo producto'}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button 
            variant="outline" 
            onClick={() => navigate('/catalogo')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al Catálogo
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Package className="h-5 w-5" />
                <span>Información Básica</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="nombre">Nombre del Producto *</Label>
                  <Input
                    id="nombre"
                    value={formData.nombre}
                    onChange={handleChange('nombre')}
                    placeholder="Nombre del producto"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="codigo_atc">Código ATC</Label>
                  <Input
                    id="codigo_atc"
                    value={formData.codigo_atc}
                    onChange={handleChange('codigo_atc')}
                    placeholder="Código ATC (opcional)"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="requiere_receta"
                    checked={formData.requiere_receta}
                    onChange={handleChange('requiere_receta')}
                    className="rounded"
                  />
                  <Label htmlFor="requiere_receta">Requiere Receta</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="habilitado"
                    checked={formData.habilitado}
                    onChange={handleChange('habilitado')}
                    className="rounded"
                  />
                  <Label htmlFor="habilitado">Habilitado</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Keywords */}
          <Card>
            <CardHeader>
              <CardTitle>Keywords</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex space-x-2">
                <Input
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  placeholder="Agregar keyword"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
                />
                <Button type="button" onClick={addKeyword}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              
              {formData.keywords && formData.keywords.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.keywords.map((keyword, index) => (
                    <Badge key={index} variant="outline" className="flex items-center space-x-1">
                      <span>{keyword}</span>
                      <button
                        type="button"
                        onClick={() => removeKeyword(keyword)}
                        className="ml-1 hover:text-red-600"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Variantes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Variantes del Producto</span>
                <Button type="button" onClick={addVariante}>
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Variante
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {variantes.map((variante, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-medium">Variante {index + 1}</h4>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeVariante(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <Label>Código de Barras *</Label>
                      <Input
                        value={variante.codigo_barras}
                        onChange={(e) => updateVariante(index, 'codigo_barras', e.target.value)}
                        placeholder="Código de barras"
                        required
                      />
                    </div>
                    <div>
                      <Label>Forma Farmacéutica</Label>
                      <Input
                        value={variante.forma_farmaceutica || ''}
                        onChange={(e) => updateVariante(index, 'forma_farmaceutica', e.target.value)}
                        placeholder="Tableta, Cápsula, etc."
                      />
                    </div>
                    <div>
                      <Label>Concentración/Dosis</Label>
                      <Input
                        value={variante.concentracion_dosis || ''}
                        onChange={(e) => updateVariante(index, 'concentracion_dosis', e.target.value)}
                        placeholder="500mg, 10ml, etc."
                      />
                    </div>
                    <div>
                      <Label>Unidades por Paquete</Label>
                      <Input
                        type="number"
                        value={variante.unidades_por_paquete || ''}
                        onChange={(e) => updateVariante(index, 'unidades_por_paquete', Number(e.target.value))}
                        placeholder="30"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex justify-end space-x-4">
            <Button type="button" variant="outline" onClick={() => navigate('/catalogo')}>
              Cancelar
            </Button>
            <Button 
              type="submit" 
              disabled={createMutation.isPending || updateMutation.isPending}
            >
              {createMutation.isPending || updateMutation.isPending 
                ? 'Guardando...' 
                : (isEditing ? 'Actualizar Producto' : 'Crear Producto')
              }
            </Button>
          </div>
        </form>
      </div>
    </Page>
  )
}
