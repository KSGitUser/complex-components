import './reset.css'

import { lazy, Suspense, useState } from 'react'
import css from './app.module.css'
import { SquareGameExample } from '@/componentns/square-game/square-game.example'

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
const PortfolioVisualizerExample = lazy(
  () =>
    import('@/componentns/portfolio-visualizer/portfolio-visualizer.example'),
)
const Markdown = lazy(() => import('@/componentns/markdown/markdown.example'))

const COMPONENTS = [
  {
    id: 'dialog',
    name: 'Dialog',
    header: 'Dialog component on vanilla JS',
    component: <VanillaDialogExample />,
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    header: 'Tooltip component on vanilla JS',
    component: <TooltipVanillaExample />,
  },
  {
    id: 'toast',
    name: 'Toast',
    header: 'Toast component on vanilla JS',
    component: <VanillaToastExample />,
  },
  {
    id: 'table',
    name: 'Table',
    header: 'Table component on React',
    component: <TableExample />,
  },
  {
    id: 'gallery',
    name: 'Gallery',
    header: 'Gallery component on React',
    component: <GalleryExample />,
  },
  {
    id: 'calculator',
    name: 'Calculator',
    header: 'Calculator on React',
    component: <CalculatorExample />,
  },
  {
    id: 'SquareGame',
    name: 'Square Game',
    header: 'Square game on React',
    component: <SquareGameExample />,
  },
  {
    id: 'PortfolioVisualizer',
    name: 'Financial portfolio visualizer',
    header: 'Financial portfolio visualizer',
    component: <PortfolioVisualizerExample />,
  },
  {
    id: 'Markdown',
    name: 'Markdown component on React',
    header: 'Markdown component on React',
    component: <Markdown />,
  },
]

export default function App() {
  const [selected, setSelected] = useState(() => {
    const id = new URLSearchParams(window.location.search).get('example')
    return COMPONENTS.find((item) => item.id === id) ?? COMPONENTS[0]
  })

  function selectComponent(item: (typeof COMPONENTS)[number]) {
    const url = new URL(window.location.href)
    url.searchParams.set('example', item.id)
    window.history.replaceState(window.history.state, '', url)
    setSelected(item)
  }

  return (
    <main className={css.layout}>
      <h1 className={css.title}>UI components</h1>
      <nav className={css.sidebar} aria-label="Components">
        <ul className={css.menu}>
          {COMPONENTS.map((item) => (
            <li key={item.id}>
              <button
                className={css.menuButton}
                type="button"
                aria-current={selected.id === item.id}
                onClick={() => selectComponent(item)}
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <section className={css.preview} aria-labelledby="preview-title">
        <h2 id="preview-title">{selected.header}</h2>
        <Suspense
          key={selected.id}
          fallback={<p role="status">Loading {selected.name}…</p>}
        >
          {selected.component}
        </Suspense>
      </section>
    </main>
  )
}
