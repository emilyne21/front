import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Dashboard } from './pages/Dashboard'
import { SucursalesList } from './pages/Inventario/SucursalesList'
import { StockList } from './pages/Inventario/StockList'
import { MovimientosList } from './pages/Inventario/MovimientosList'
import { ProductosSearch } from './pages/Catalogo/ProductosSearch'
import { ProductoDetalle } from './pages/Catalogo/ProductoDetalle'
import { ProductoForm } from './pages/Catalogo/ProductoForm'
import { NuevaReceta } from './pages/Recetas/NuevaReceta'
import { ListaRecetas } from './pages/Recetas/ListaRecetas'
import { RecetaDetalle } from './pages/Recetas/RecetaDetalle'
import { Disponibilidad } from './pages/Orquestador/Disponibilidad'
import { ValidacionReceta } from './pages/Orquestador/ValidacionReceta'
import { PanelKPIs } from './pages/Analitico/PanelKPIs'
import { About } from './pages/About'
import { TestAPI } from './pages/TestAPI'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />
      },
      {
        path: 'inventario',
        children: [
          {
            path: 'sucursales',
            element: <SucursalesList />
          },
          {
            path: 'stock',
            element: <StockList />
          },
          {
            path: 'movimientos',
            element: <MovimientosList />
          }
        ]
      },
      {
        path: 'catalogo',
        children: [
          {
            index: true,
            element: <ProductosSearch />
          },
          {
            path: ':id',
            element: <ProductoDetalle />
          },
          {
            path: 'nuevo',
            element: <ProductoForm />
          },
          {
            path: ':id/editar',
            element: <ProductoForm />
          }
        ]
      },
      {
        path: 'recetas',
        children: [
          {
            path: 'nueva',
            element: <NuevaReceta />
          },
          {
            index: true,
            element: <ListaRecetas />
          },
          {
            path: ':id',
            element: <RecetaDetalle />
          }
        ]
      },
      {
        path: 'orquestador',
        children: [
          {
            path: 'disponibilidad',
            element: <Disponibilidad />
          },
          {
            path: 'validacion',
            element: <ValidacionReceta />
          }
        ]
      },
      {
        path: 'analitica',
        element: <PanelKPIs />
      },
      {
        path: 'test',
        element: <TestAPI />
      },
      {
        path: 'about',
        element: <About />
      }
    ]
  }
])

export const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />
}
