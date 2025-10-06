import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface KpiCardProps {
  title: string
  value: string | number
  description?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  status?: 'success' | 'warning' | 'error' | 'neutral'
  icon?: React.ReactNode
  className?: string
}

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  description,
  trend,
  trendValue,
  status = 'neutral',
  icon,
  className = ''
}) => {
  const getStatusColor = () => {
    switch (status) {
      case 'success':
        return 'text-green-600 bg-green-100'
      case 'warning':
        return 'text-yellow-600 bg-yellow-100'
      case 'error':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <Card className={`${className}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
        {trend && trendValue && (
          <div className="flex items-center mt-2">
            {getTrendIcon()}
            <span className="text-xs text-muted-foreground ml-1">
              {trendValue}
            </span>
          </div>
        )}
        {status !== 'neutral' && (
          <div className="mt-2">
            <Badge className={getStatusColor()}>
              {status === 'success' && 'OK'}
              {status === 'warning' && 'Advertencia'}
              {status === 'error' && 'Error'}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
