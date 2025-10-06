import React from 'react'
import { Page } from '../components/common/Page'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { 
  ExternalLink, 
  Activity, 
  Database, 
  Server, 
  BarChart3,
  FileText,
  Package,
  Search,
  Settings
} from 'lucide-react'

export const About: React.FC = () => {
  const services = [
    {
      name: 'Inventario',
      description: 'Gestión de sucursales, stock y movimientos',
      technology: 'Java + PostgreSQL',
      icon: Package,
      swaggerUrl: `${import.meta.env.VITE_API_BASE_URL}/inventario/swagger-ui.html`,
      color: 'text-blue-600 bg-blue-100'
    },
    {
      name: 'Recetas',
      description: 'Administración de recetas médicas',
      technology: 'Python + MySQL',
      icon: FileText,
      swaggerUrl: `${import.meta.env.VITE_API_BASE_URL}/recetas/swagger-ui.html`,
      color: 'text-green-600 bg-green-100'
    },
    {
      name: 'Catálogo',
      description: 'Catálogo de productos farmacéuticos',
      technology: 'Node.js + MongoDB',
      icon: Search,
      swaggerUrl: `${import.meta.env.VITE_API_BASE_URL}/catalogo/swagger-ui.html`,
      color: 'text-purple-600 bg-purple-100'
    },
    {
      name: 'Orquestador',
      description: 'Validación y disponibilidad de productos',
      technology: 'Sin base de datos',
      icon: Settings,
      swaggerUrl: `${import.meta.env.VITE_API_BASE_URL}/orquestador/swagger-ui.html`,
      color: 'text-orange-600 bg-orange-100'
    },
    {
      name: 'Analítico',
      description: 'KPIs y análisis de datos',
      technology: 'Python + Athena',
      icon: BarChart3,
      swaggerUrl: `${import.meta.env.VITE_API_BASE_URL}/analitico/swagger-ui.html`,
      color: 'text-red-600 bg-red-100'
    }
  ]

  const features = [
    'Dashboard con monitoreo de servicios en tiempo real',
    'Gestión completa de sucursales e inventario',
    'Catálogo de productos con búsqueda avanzada',
    'Sistema de recetas médicas',
    'Validación de disponibilidad de productos',
    'Panel analítico con KPIs y gráficos',
    'Interfaz responsive y moderna',
    'Integración con 5 microservicios'
  ]

  return (
    <Page 
      title="Acerca de PharmaTrack" 
      description="Sistema integral de gestión farmacéutica"
    >
      <div className="space-y-8">
        {/* Hero Section */}
        <Card>
          <CardContent className="p-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <Activity className="h-16 w-16 text-primary" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">PharmaTrack</h1>
            <p className="text-xl text-gray-600 mb-6">
              Sistema integral de gestión farmacéutica con arquitectura de microservicios
            </p>
            <div className="flex items-center justify-center space-x-4">
              <Badge variant="outline" className="text-lg px-4 py-2">
                Frontend: React + TypeScript
              </Badge>
              <Badge variant="outline" className="text-lg px-4 py-2">
                Backend: Microservicios
              </Badge>
              <Badge variant="outline" className="text-lg px-4 py-2">
                Cloud: AWS
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <Card>
          <CardHeader>
            <CardTitle>Características Principales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Architecture */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Server className="h-5 w-5" />
              <span>Arquitectura del Sistema</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Application Load Balancer (ALB)</h3>
                <p className="text-gray-600 mb-4">
                  <strong>URL Base:</strong> {import.meta.env.VITE_API_BASE_URL || 'No configurado'}
                </p>
                <Badge variant="outline" className="text-sm">
                  Distribuye tráfico a los microservicios por base path
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {services.map((service) => {
                  const Icon = service.icon
                  return (
                    <div key={service.name} className="border rounded-lg p-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <Icon className="h-6 w-6 text-gray-600" />
                        <h4 className="font-semibold">{service.name}</h4>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                      <Badge className={service.color} variant="outline">
                        {service.technology}
                      </Badge>
                    </div>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* API Documentation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Documentación de APIs</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-gray-600">
                Cada microservicio expone su documentación API a través de Swagger UI:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((service) => {
                  const Icon = service.icon
                  return (
                    <div key={service.name} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <Icon className="h-5 w-5 text-gray-600" />
                          <span className="font-medium">{service.name}</span>
                        </div>
                        <Badge className={service.color}>
                          {service.technology}
                        </Badge>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full mt-2"
                        onClick={() => window.open(service.swaggerUrl, '_blank')}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Ver Swagger UI
                      </Button>
                    </div>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technical Stack */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Database className="h-5 w-5" />
              <span>Stack Tecnológico</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-blue-600">Frontend</h4>
                <ul className="space-y-2 text-sm">
                  <li>• React 19 + TypeScript</li>
                  <li>• Vite (Build Tool)</li>
                  <li>• TailwindCSS (Styling)</li>
                  <li>• React Router (Routing)</li>
                  <li>• React Query (State Management)</li>
                  <li>• Axios (HTTP Client)</li>
                  <li>• Recharts (Charts)</li>
                  <li>• shadcn/ui (Components)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-green-600">Backend</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Java + Spring Boot (Inventario)</li>
                  <li>• Python + FastAPI (Recetas)</li>
                  <li>• Node.js + Express (Catálogo)</li>
                  <li>• PostgreSQL (Inventario)</li>
                  <li>• MySQL (Recetas)</li>
                  <li>• MongoDB (Catálogo)</li>
                  <li>• AWS Athena (Analítico)</li>
                  <li>• AWS ALB (Load Balancer)</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Deployment Info */}
        <Card>
          <CardHeader>
            <CardTitle>Información de Despliegue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">AWS Amplify Hosting</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• <strong>Build Command:</strong> npm ci && npm run build</li>
                  <li>• <strong>Artifact Directory:</strong> dist</li>
                  <li>• <strong>Environment Variables:</strong> VITE_API_BASE_URL</li>
                </ul>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Variables de Entorno</h4>
                <div className="text-sm text-green-800 font-mono">
                  VITE_API_BASE_URL=http://lb-prod-carlosalith-1509980544.us-east-1.elb.amazonaws.com
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Page>
  )
}
