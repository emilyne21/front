import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { X, TrendingUp, TrendingDown } from 'lucide-react'
import type { IStockItem } from '../../types/inventory'

interface StockAjusteFormProps {
  stockItem: IStockItem
  onSubmit: (data: { ajuste: number; motivo: string }) => void
  onCancel: () => void
  isLoading?: boolean
}

export const StockAjusteForm: React.FC<StockAjusteFormProps> = ({
  stockItem,
  onSubmit,
  onCancel,
  isLoading = false
}) => {
  const [ajuste, setAjuste] = useState<number>(0)
  const [motivo, setMotivo] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (ajuste !== 0) {
      onSubmit({ ajuste, motivo })
    }
  }

  const getAjusteType = () => {
    if (ajuste > 0) return { type: 'entrada', color: 'text-green-600', icon: TrendingUp }
    if (ajuste < 0) return { type: 'egreso', color: 'text-red-600', icon: TrendingDown }
    return { type: 'neutral', color: 'text-gray-600', icon: TrendingUp }
  }

  const ajusteType = getAjusteType()
  const Icon = ajusteType.icon

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Ajustar Stock</CardTitle>
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="mb-4 p-3 bg-gray-50 rounded-md">
            <h4 className="font-medium text-sm text-gray-700">Producto: {stockItem.id_producto}</h4>
            <p className="text-sm text-gray-600">Sucursal: {stockItem.id_sucursal}</p>
            <p className="text-sm text-gray-600">Stock actual: {stockItem.stock_actual}</p>
            <p className="text-sm text-gray-600">Umbral: {stockItem.umbral_reposicion}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="ajuste">Ajuste de Stock *</Label>
              <div className="flex items-center space-x-2">
                <Input
                  id="ajuste"
                  type="number"
                  value={ajuste || ''}
                  onChange={(e) => setAjuste(Number(e.target.value))}
                  placeholder="Cantidad a ajustar (+/-)"
                  required
                  className="flex-1"
                />
                {ajuste !== 0 && (
                  <div className={`flex items-center space-x-1 ${ajusteType.color}`}>
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-medium">
                      {ajusteType.type === 'entrada' ? 'Entrada' : 'Egreso'}
                    </span>
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Use números positivos para entradas, negativos para egresos
              </p>
            </div>

            <div>
              <Label htmlFor="motivo">Motivo del Ajuste *</Label>
              <Input
                id="motivo"
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
                placeholder="Ej: Reposición, Venta, Pérdida, etc."
                required
              />
            </div>

            {ajuste !== 0 && (
              <div className="p-3 bg-blue-50 rounded-md">
                <p className="text-sm text-blue-800">
                  <strong>Nuevo stock:</strong> {stockItem.stock_actual + ajuste}
                </p>
              </div>
            )}

            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancelar
              </Button>
              <Button 
                type="submit" 
                disabled={isLoading || ajuste === 0 || !motivo.trim()}
              >
                {isLoading ? 'Ajustando...' : 'Ajustar Stock'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
