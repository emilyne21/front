import React, { useState } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { useLocation } from 'react-router-dom'
import { Page } from '../../components/common/Page'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { Badge } from '../../components/ui/badge'
import { DataTable } from '../../components/common/DataTable'
import { validarReceta, verValidacion } from '../../services/orchestratorApi'
import { FileText, Search, CheckCircle, XCircle, AlertTriangle, Package, MapPin } from 'lucide-react'
import { toast } from 'sonner'
import { formatNumber } from '../../lib/utils'
import type { IValidacionRecetaItem } from '../../types/orchestrator'

export const ValidacionReceta: React.FC = () => {
  const location = useLocation()
  const [idReceta, setIdReceta] = useState<string>(location.state?.id_receta?.toString() || '')
  const [idValidacion, setIdValidacion] = useState<string>('')
  const [isValidating, setIsValidating] = useState(false)

  // Validate receta mutation
  const validateMutation = useMutation({
    mutationFn: validarReceta,
    onSuccess: (data) => {
      setIdValidacion(data.id_validacion || '')
      toast.success('Validación iniciada exitosamente')
      setIsValidating(true)
    },
    onError: (error) => {
      toast.error('Error al validar receta')
      console.error(error)
    }
  })

  // Get validation results
  const { data: validacionData, isLoading: loadingValidacion } = useQuery({
    queryKey: ['validacion', idValidacion],
    queryFn: () => verValidacion(idValidacion),
    enabled: !!idValidacion,
    refetchInterval: 2000 // Poll every 2 seconds while validating
  })

  const handleValidate = () => {
    if (!idReceta.trim()) {
      toast.error('Por favor ingrese un ID de receta')
      return
    }

    validateMutation.mutate(Number(idReceta))
  }

  const validacionItems = validacionData?.items || []

  const getValidationStatus = (item: IValidacionRecetaItem) => {
    if (item.ok === true) {
      return { status: 'success', color: 'text-green-600 bg-green-100', icon: CheckCircle }
    } else if (item.ok === false) {
      return { status: 'error', color: 'text-red-600 bg-red-100', icon: XCircle }
    } else {
      return { status: 'pending', color: 'text-yellow-600 bg-yellow-100', icon: AlertTriangle }
    }
  }

  const getOverallStatus = () => {
    if (!validacionItems || validacionItems.length === 0) return 'pending'
    
    const allValid = validacionItems.every(item => item.ok === true)
    const anyInvalid = validacionItems.some(item => item.ok === false)
    
    if (allValid) return 'success'
    if (anyInvalid) return 'error'
    return 'pending'
  }

  const overallStatus = getOverallStatus()
  const isComplete = validacionItems?.every(item => item.ok !== undefined) || false

  return (
    <Page 
      title="Validación de Receta" 
      description="Validar disponibilidad de productos en una receta médica"
    >
      <div className="space-y-6">
        {/* Validation Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Validar Receta</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex space-x-4">
                <div className="flex-1">
                  <Label htmlFor="id_receta">ID de Receta</Label>
                  <Input
                    id="id_receta"
                    value={idReceta}
                    onChange={(e) => setIdReceta(e.target.value)}
                    placeholder="Ingrese el ID de la receta a validar"
                    type="number"
                  />
                </div>
                <div className="flex items-end">
                  <Button 
                    onClick={handleValidate}
                    disabled={validateMutation.isPending || !idReceta.trim()}
                  >
                    <Search className="h-4 w-4 mr-2" />
                    {validateMutation.isPending ? 'Validando...' : 'Validar Receta'}
                  </Button>
                </div>
              </div>

              {idValidacion && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>ID de Validación:</strong> {idValidacion}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Validation Results */}
        {validacionItems && validacionItems.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Resultados de Validación</span>
                <Badge 
                  className={
                    overallStatus === 'success' ? 'text-green-600 bg-green-100' :
                    overallStatus === 'error' ? 'text-red-600 bg-red-100' :
                    'text-yellow-600 bg-yellow-100'
                  }
                >
                  {overallStatus === 'success' ? 'Válida' :
                   overallStatus === 'error' ? 'Inválida' :
                   'Validando...'}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {validacionItems.length}
                    </div>
                    <div className="text-sm text-gray-600">Productos</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {validacionItems.filter(item => item.ok === true).length}
                    </div>
                    <div className="text-sm text-gray-600">Disponibles</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">
                      {validacionItems.filter(item => item.ok === false).length}
                    </div>
                    <div className="text-sm text-gray-600">No Disponibles</div>
                  </div>
                </div>

                {/* Detailed Results */}
                <DataTable
                  data={validacionItems}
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
                      key: 'solicitado', 
                      label: 'Solicitado',
                      render: (value) => (
                        <Badge variant="outline">{formatNumber(value)}</Badge>
                      )
                    },
                    { 
                      key: 'disponible', 
                      label: 'Disponible',
                      render: (value) => (
                        <Badge variant="outline">{formatNumber(value)}</Badge>
                      )
                    },
                    { 
                      key: 'ok', 
                      label: 'Estado',
                      render: (_, item) => {
                        const status = getValidationStatus(item as IValidacionRecetaItem)
                        const StatusIcon = status.icon
                        return (
                          <Badge className={status.color}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {status.status === 'success' ? 'Disponible' :
                             status.status === 'error' ? 'No Disponible' :
                             'Validando...'}
                          </Badge>
                        )
                      }
                    },
                    { 
                      key: 'id_sucursal_sugerida', 
                      label: 'Sucursal Sugerida',
                      render: (value) => (
                        value ? (
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-gray-500" />
                            <span>Sucursal {value}</span>
                          </div>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )
                      )
                    }
                  ]}
                />

                {/* Overall Status Message */}
                {isComplete && (
                  <div className={`p-4 rounded-lg ${
                    overallStatus === 'success' ? 'bg-green-50 border border-green-200' :
                    overallStatus === 'error' ? 'bg-red-50 border border-red-200' :
                    'bg-yellow-50 border border-yellow-200'
                  }`}>
                    <div className="flex items-center space-x-2">
                      {overallStatus === 'success' ? (
                        <>
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <span className="text-green-800 font-medium">
                            ¡Receta válida! Todos los productos están disponibles.
                          </span>
                        </>
                      ) : overallStatus === 'error' ? (
                        <>
                          <XCircle className="h-5 w-5 text-red-600" />
                          <span className="text-red-800 font-medium">
                            Receta inválida. Algunos productos no están disponibles.
                          </span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="h-5 w-5 text-yellow-600" />
                          <span className="text-yellow-800 font-medium">
                            Validación en progreso...
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Loading State */}
        {isValidating && loadingValidacion && (
          <Card>
            <CardContent className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Validando receta...</p>
            </CardContent>
          </Card>
        )}

        {/* Instructions */}
        {!isValidating && !validacionItems && (
          <Card>
            <CardContent className="p-8 text-center">
              <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Validación de Receta</h3>
              <p className="text-gray-600 mb-4">
                Ingrese el ID de una receta para validar la disponibilidad de sus productos.
              </p>
              <div className="text-sm text-gray-500 space-y-1">
                <p>• El sistema verificará la disponibilidad de cada producto</p>
                <p>• Se mostrará el stock disponible en cada sucursal</p>
                <p>• Se sugerirán sucursales alternativas si es necesario</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Page>
  )
}
