import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Page } from '../../components/common/Page'
import { DataTable } from '../../components/common/DataTable'
// SearchBar not used in this component
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { getStock, patchStock, getSucursales } from '../../services/inventoryApi'
import { StockAjusteForm } from './StockAjusteForm'
import { Package, TrendingUp, AlertTriangle } from 'lucide-react'
import { toast } from 'sonner'
import { formatDate, formatNumber } from '../../lib/utils'
import type { IStockItem, IStockFilters, IStockAdjustment } from '../../types/inventory'

export const StockList: React.FC = () => {
  const [filters, setFilters] = useState<IStockFilters>({})
  const [isAjusteFormOpen, setIsAjusteFormOpen] = useState(false)
  const [selectedStock, setSelectedStock] = useState<IStockItem | null>(null)
  const queryClient = useQueryClient()

  // Fetch stock data
  const { data: stock, isLoading, error } = useQuery({
    queryKey: ['stock', filters],
    queryFn: () => getStock(filters)
  })

  // Fetch sucursales for filter
  const { data: sucursales } = useQuery({
    queryKey: ['sucursales-for-filter'],
    queryFn: () => getSucursales()
  })

  // Stock adjustment mutation
  const ajusteMutation = useMutation({
    mutationFn: patchStock,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stock'] })
      toast.success('Stock ajustado exitosamente')
      setIsAjusteFormOpen(false)
      setSelectedStock(null)
    },
    onError: (error) => {
      toast.error('Error al ajustar stock')
      console.error(error)
    }
  })

  const handleAjustar = (stockItem: IStockItem) => {
    setSelectedStock(stockItem)
    setIsAjusteFormOpen(true)
  }

  const handleAjusteSubmit = (data: Omit<IStockAdjustment, 'id_sucursal' | 'id_producto'>) => {
    if (selectedStock) {
      ajusteMutation.mutate({
        id_sucursal: selectedStock.id_sucursal,
        id_producto: selectedStock.id_producto,
        ...data
      })
    }
  }

  const getStockStatus = (stock: number, umbral: number) => {
    if (stock <= 0) return { status: 'out', color: 'text-red-600 bg-red-100', icon: AlertTriangle }
    if (stock <= umbral) return { status: 'low', color: 'text-yellow-600 bg-yellow-100', icon: AlertTriangle }
    return { status: 'ok', color: 'text-green-600 bg-green-100', icon: Package }
  }

  const getSucursalNombre = (id: number) => {
    return sucursales?.find(s => s.id_sucursal === id)?.nombre || `Sucursal ${id}`
  }

  return (
    <Page 
      title="Gestión de Stock" 
      description="Monitorear y ajustar el inventario de productos"
    >
      <div className="space-y-6">
        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Package className="h-5 w-5" />
              <span>Filtros de Búsqueda</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="id_producto">ID Producto</Label>
                <Input
                  id="id_producto"
                  value={filters.id_producto || ''}
                  onChange={(e) => setFilters(prev => ({ ...prev, id_producto: e.target.value || undefined }))}
                  placeholder="Buscar por ID de producto"
                />
              </div>
              
              <div>
                <Label htmlFor="id_sucursal">Sucursal</Label>
                <select
                  id="id_sucursal"
                  value={filters.id_sucursal || ''}
                  onChange={(e) => setFilters(prev => ({ 
                    ...prev, 
                    id_sucursal: e.target.value ? Number(e.target.value) : undefined 
                  }))}
                  className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm"
                >
                  <option value="">Todas las sucursales</option>
                  {sucursales?.map(sucursal => (
                    <option key={sucursal.id_sucursal} value={sucursal.id_sucursal}>
                      {sucursal.nombre} ({sucursal.distrito})
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <Label htmlFor="distrito">Distrito</Label>
                <Input
                  id="distrito"
                  value={filters.distrito || ''}
                  onChange={(e) => setFilters(prev => ({ ...prev, distrito: e.target.value || undefined }))}
                  placeholder="Filtrar por distrito"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stock Table */}
        <Card>
          <CardHeader>
            <CardTitle>Inventario de Stock ({stock?.length || 0} productos)</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              data={stock || []}
              columns={[
                { 
                  key: 'id_producto', 
                  label: 'Producto',
                  render: (value) => <Badge variant="outline">{value}</Badge>
                },
                { 
                  key: 'id_sucursal', 
                  label: 'Sucursal',
                  render: (value) => getSucursalNombre(value)
                },
                { 
                  key: 'stock_actual', 
                  label: 'Stock Actual',
                  render: (value, item) => {
                    const stockItem = item as IStockItem
                    const status = getStockStatus(value, stockItem.umbral_reposicion)
                    const Icon = status.icon
                    return (
                      <div className="flex items-center space-x-2">
                        <Icon className="h-4 w-4" />
                        <span className="font-medium">{formatNumber(value)}</span>
                      </div>
                    )
                  }
                },
                { 
                  key: 'umbral_reposicion', 
                  label: 'Umbral',
                  render: (value) => formatNumber(value)
                },
                { 
                  key: 'fecha_actualizacion', 
                  label: 'Última Actualización',
                  render: (value) => formatDate(value)
                },
                { 
                  key: 'id_sucursal', 
                  label: 'Acciones',
                  render: (_, item) => (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAjustar(item as IStockItem)}
                    >
                      <TrendingUp className="h-4 w-4 mr-1" />
                      Ajustar
                    </Button>
                  )
                }
              ]}
              loading={isLoading}
              error={error?.message}
              onRetry={() => queryClient.invalidateQueries({ queryKey: ['stock'] })}
            />
          </CardContent>
        </Card>

        {/* Ajuste Form Modal */}
        {isAjusteFormOpen && selectedStock && (
          <StockAjusteForm
            stockItem={selectedStock}
            onSubmit={handleAjusteSubmit}
            onCancel={() => {
              setIsAjusteFormOpen(false)
              setSelectedStock(null)
            }}
            isLoading={ajusteMutation.isPending}
          />
        )}
      </div>
    </Page>
  )
}
