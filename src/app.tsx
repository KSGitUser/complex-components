import './reset.css'

import { lazy, Suspense } from 'react'
import css from './app.module.css'

const VanillaDialogExample = lazy(
  () => import('@/componentns/dialog/dialog.example'),
)
const TooltipVanillaExample = lazy(
  () => import('@/componentns/tooltip/tooltip.example'),
)
const VanillaToastExample = lazy(
  () => import('@/componentns/toast/teoast.example'),
)
const TableExample = lazy(() => import('@/componentns/table/table.example'))
const GalleryExample = lazy(
  () => import('@/componentns/gallery/gallery.example'),
)
const CalculatorExample = lazy(
  () => import('@/componentns/calculator/calculator.example'),
)

const COMPONENTS = [
  {
    id: 'dialog',
    header: 'Dialog component on vanilla JS',
    component: <VanillaDialogExample />,
  },
  {
    id: 'tooltip',
    header: 'Tooltip component on vanilla JS',
    component: <TooltipVanillaExample />,
  },
  {
    id: 'toast',
    header: 'Toast component on vanilla JS',
    component: <VanillaToastExample />,
  },
  {
    id: 'table',
    header: 'Table component on React',
    component: <TableExample />,
  },
  {
    id: 'gallery',
    header: 'Table component on React',
    component: <GalleryExample />,
  },
  {
    id: 'calculator',
    header: 'Calculator on React',
    component: <CalculatorExample />,
  },
]

export default function App() {
  return (
    <main>
      <h1>List of UI components</h1>
      {COMPONENTS.map(({ id, header, component }) => (
        <div key={id} className={css['component-wrapper']}>
          <Suspense fallback={<div>{`Loading ${id}...`}</div>}>
            <h2>{header}</h2>
            {component}
          </Suspense>
        </div>
      ))}
    </main>
  )
}
