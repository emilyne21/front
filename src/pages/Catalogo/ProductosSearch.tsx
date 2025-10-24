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
import { buscarProductos } from '../../api/catalogo'
import { Search, Plus, Edit, Eye, Package, Pill, AlertCircle } from 'lucide-react'
// formatNumber utility not used in this component
import type { IProduct, IProductFilters } from '../../types/catalog'

export const ProductosSearch: React.FC = () => {
  const navigate = useNavigate()
  const [filters, setFilters] = useState<IProductFilters>({
    keyword: '',
    tamano_pagina: 20,
    pagina: 1
  })
  const [currentPage, setCurrentPage] = useState(1)

  // Fetch productos
  const { data: response, isLoading, error } = useQuery({
    queryKey: ['productos', filters],
    queryFn: () => buscarProductos(filters)
  })

  const productos = response?.items || []
  const totalPages = Math.ceil((response?.total || 0) / (filters.tamano_pagina || 20))

  const handleSearch = () => {
    setFilters(prev => ({ ...prev, pagina: 1 }))
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, pagina: page }))
    setCurrentPage(page)
  }

  const handleView = (id: string) => {
    navigate(`/catalogo/${id}`)
  }

  const handleEdit = (id: string) => {
    navigate(`/catalogo/${id}/editar`)
  }

  const handleCreate = () => {
    navigate('/catalogo/nuevo')
  }

  const getProductoStatus = (producto: IProduct) => {
    if (!producto.activo) return { status: 'disabled', color: 'text-red-600 bg-red-100' }
    if (producto.requiere_receta) return { status: 'prescription', color: 'text-blue-600 bg-blue-100' }
    return { status: 'active', color: 'text-green-600 bg-green-100' }
  }

  const getStatusIcon = (producto: IProduct) => {
    if (!producto.activo) return AlertCircle
    if (producto.requiere_receta) return Pill
    return Package
  }

  return (
    <Page 
      title="Catálogo de Productos" 
      description="Buscar y gestionar productos del catálogo"
    >
      <div className="space-y-6">
        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <Search className="h-5 w-5" />
                <span>Búsqueda y Filtros</span>
              </span>
              <Button onClick={handleCreate}>
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Producto
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <SearchBar
                    value={filters.keyword || ''}
                    onChange={(value) => setFilters(prev => ({ ...prev, keyword: value }))}
                    onSearch={handleSearch}
                    placeholder="Buscar productos por nombre o código..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="codigo_atc">Código ATC</Label>
                  <Input
                    id="codigo_atc"
                    value={filters.codigo_atc || ''}
                    onChange={(e) => setFilters(prev => ({ ...prev, codigo_atc: e.target.value || undefined }))}
                    placeholder="Código ATC"
                  />
                </div>

                <div>
                  <Label htmlFor="requiere_receta">Requiere Receta</Label>
                  <select
                    id="requiere_receta"
                    value={filters.requiere_receta === undefined ? '' : String(filters.requiere_receta)}
                    onChange={(e) => setFilters(prev => ({ 
                      ...prev, 
                      requiere_receta: e.target.value === '' ? undefined : e.target.value === 'true'
                    }))}
                    className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm"
                  >
                    <option value="">Todos</option>
                    <option value="true">Sí</option>
                    <option value="false">No</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="activo">Estado</Label>
                  <select
                    id="activo"
                    value={filters.activo === undefined ? '' : String(filters.activo)}
                    onChange={(e) => setFilters(prev => ({ 
                      ...prev, 
                      activo: e.target.value === '' ? undefined : e.target.value === 'true'
                    }))}
                    className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm"
                  >
                    <option value="">Todos</option>
                    <option value="true">Activo</option>
                    <option value="false">Inactivo</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="tamano_pagina">Por Página</Label>
                  <select
                    id="tamano_pagina"
                    value={filters.tamano_pagina || 20}
                    onChange={(e) => setFilters(prev => ({ 
                      ...prev, 
                      tamano_pagina: Number(e.target.value),
                      pagina: 1
                    }))}
                    className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm"
                  >
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </select>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <Card>
          <CardHeader>
            <CardTitle>
              Resultados ({response?.total || 0} productos)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              data={productos}
              columns={[
                { 
                  key: '_id', 
                  label: 'ID',
                  render: (value) => <Badge variant="outline">{value}</Badge>
                },
                { 
                  key: 'nombre', 
                  label: 'Nombre',
                  render: (value, item) => {
                    const producto = item as IProduct
                    const status = getProductoStatus(producto)
                    const Icon = getStatusIcon(producto)
                    return (
                      <div className="flex items-center space-x-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="font-medium">{value}</span>
                        <Badge className={status.color}>
                          {status.status === 'disabled' ? 'Inactivo' : 
                           status.status === 'prescription' ? 'Con Receta' : 'Activo'}
                        </Badge>
                      </div>
                    )
                  }
                },
                { 
                  key: 'codigo_atc', 
                  label: 'Código ATC',
                  render: (value) => value || '-'
                },
                { 
                  key: 'variantes', 
                  label: 'Variantes',
                  render: (value) => Array.isArray(value) ? value.length : 0
                },
                { 
                  key: 'keywords', 
                  label: 'Keywords',
                  render: (value) => Array.isArray(value) ? value.slice(0, 2).join(', ') : '-'
                },
                { 
                  key: '_id', 
                  label: 'Acciones',
                  render: (value) => (
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleView(value)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(value)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  )
                }
              ]}
              loading={isLoading}
              error={error?.message}
              pagination={{
                currentPage,
                totalPages,
                onPageChange: handlePageChange
              }}
            />
          </CardContent>
        </Card>
      </div>
    </Page>
  )
}
