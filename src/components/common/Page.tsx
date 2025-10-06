import React from 'react'
import { Card, CardContent } from '../ui/card'

interface PageProps {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
}

export const Page: React.FC<PageProps> = ({ 
  title, 
  description, 
  children, 
  className = '' 
}) => {
  return (
    <div className={`container mx-auto p-6 ${className}`}>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
        {description && (
          <p className="text-gray-600 mt-2">{description}</p>
        )}
      </div>
      {children}
    </div>
  )
}

export const PageCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ 
  children, 
  className = '' 
}) => {
  return (
    <Card className={`${className}`}>
      <CardContent className="p-6">
        {children}
      </CardContent>
    </Card>
  )
}
