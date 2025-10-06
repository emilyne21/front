import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Page } from '../../components/common/Page'
import { DataTable } from '../../components/common/DataTable'
// SearchBar not used in this component
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { listMovimientos, listSucursales } from '../../api/inventario'
import { History, TrendingUp, TrendingDown, Package } from 'lucide-react'
import { formatDate, formatNumber, getTipoMovimientoColor } from '../../lib/utils'
import type { Movimiento, MovimientoFilters } from '../../types'

export const MovimientosList: React.FC = () => {
  const [filters, setFilters] = useState<MovimientoFilters>({})

  // Fetch movimientos
  const { data: movimientos, isLoading, error } = useQuery({
    queryKey: ['movimientos', filters],
    queryFn: () => listMovimientos(filters)
  })

  // Fetch sucursales for filter
  const { data: sucursales } = useQuery({
    queryKey: ['sucursales-for-movimientos'],
    queryFn: () => listSucursales()
  })

  const getSucursalNombre = (id: number) => {
    return sucursales?.find(s => s.id_sucursal === id)?.nombre || `Sucursal ${id}`
  }

  const getMovimientoIcon = (tipo: string) => {
    return tipo === 'ENTRADA' ? TrendingUp : TrendingDown
  }

  return (
    <Page 
      title="Historial de Movimientos" 
      description="Consultar el historial de movimientos de inventario"
    >
      <div className="space-y-6">
        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <History className="h-5 w-5" />
              <span>Filtros de Búsqueda</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="producto_id">ID Producto</Label>
                <Input
                  id="producto_id"
                  value={filters.producto_id || ''}
                  onChange={(e) => setFilters(prev => ({ ...prev, producto_id: e.target.value || undefined }))}
                  placeholder="Buscar por ID de producto"
                />
              </div>
              
              <div>
                <Label htmlFor="sucursal_id">Sucursal</Label>
                <select
                  id="sucursal_id"
                  value={filters.sucursal_id || ''}
                  onChange={(e) => setFilters(prev => ({ 
                    ...prev, 
                    sucursal_id: e.target.value ? Number(e.target.value) : undefined 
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
            </div>
          </CardContent>
        </Card>

        {/* Movimientos Table */}
        <Card>
          <CardHeader>
            <CardTitle>Historial de Movimientos ({movimientos?.length || 0} registros)</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              data={movimientos || []}
              columns={[
                { 
                  key: 'id', 
                  label: 'ID',
                  render: (value) => <Badge variant="outline">#{value}</Badge>
                },
                { 
                  key: 'id_producto', 
                  label: 'Producto',
                  render: (value) => (
                    <div className="flex items-center space-x-2">
                      <Package className="h-4 w-4 text-gray-500" />
                      <span className="font-medium">{value}</span>
                    </div>
                  )
                },
                { 
                  key: 'id_sucursal', 
                  label: 'Sucursal',
                  render: (value) => getSucursalNombre(value)
                },
                { 
                  key: 'tipo_movimiento', 
                  label: 'Tipo',
                  render: (value) => {
                    const Icon = getMovimientoIcon(value)
                    return (
                      <Badge className={getTipoMovimientoColor(value)}>
                        <Icon className="h-3 w-3 mr-1" />
                        {value}
                      </Badge>
                    )
                  }
                },
                { 
                  key: 'cantidad', 
                  label: 'Cantidad',
                  render: (value, item) => {
                    const movimiento = item as Movimiento
                    const isEntrada = movimiento.tipo_movimiento === 'ENTRADA'
                    return (
                      <div className={`flex items-center space-x-1 ${isEntrada ? 'text-green-600' : 'text-red-600'}`}>
                        {isEntrada ? '+' : '-'}{formatNumber(Math.abs(value))}
                      </div>
                    )
                  }
                },
                { 
                  key: 'motivo', 
                  label: 'Motivo',
                  render: (value) => value || '-'
                },
                { 
                  key: 'fecha_movimiento', 
                  label: 'Fecha',
                  render: (value) => formatDate(value)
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
