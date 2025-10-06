import React from 'react'
import { Alert, AlertDescription, AlertTitle } from '../ui/alert'
import { Button } from '../ui/button'
import { AlertCircle, RefreshCw } from 'lucide-react'

interface ErrorStateProps {
  title?: string
  message?: string
  onRetry?: () => void
  className?: string
}

export const ErrorState: React.FC<ErrorStateProps> = ({ 
  title = 'Error',
  message = 'Ocurrió un error inesperado. Por favor, intente nuevamente.',
  onRetry,
  className = ''
}) => {
  return (
    <div className={`flex items-center justify-center p-8 ${className}`}>
      <Alert className="w-full max-w-md" variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription className="mt-2">
          {message}
        </AlertDescription>
        {onRetry && (
          <div className="mt-4">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onRetry}
              className="w-full"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Reintentar
            </Button>
          </div>
        )}
      </Alert>
    </div>
  )
}

export const EmptyState: React.FC<{ 
  title: string
  message: string
  action?: React.ReactNode
  className?: string
}> = ({ title, message, action, className = '' }) => {
  return (
    <div className={`flex items-center justify-center p-8 ${className}`}>
      <div className="text-center">
        <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{message}</p>
        {action}
      </div>
    </div>
  )
}
