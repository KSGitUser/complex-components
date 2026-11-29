import css from './portfolio-visualizer.module.css'
import { cx } from '@/utilities/utility'
// import cx from '@course/cx'
import styles from '@/utilities/styles.module.css'
import { KeyboardEventHandler, useState } from 'react'

export type TPortfolioNode = {
  id: string
  name: string
  value: number
  children?: TPortfolioNode[]
}

type TPortfolioVisualizerProps = {
  data: TPortfolioNode
}

type TPortfolioStateNode = Omit<TPortfolioNode, 'children'> & {
  parentID: string | null
  children: string[]
}

/**
 * Expected data:
 * {
 *   id: 'root', name: 'Portfolio', value: 1000,
 *   children: [
 *     { id: 'stocks', name: 'Stocks', value: 600, children: [
 *       { id: 'aapl', name: 'AAPL', value: 300 },
 *       { id: 'goog', name: 'GOOG', value: 300 },
 *     ]},
 *     { id: 'bonds', name: 'Bonds', value: 400 },
 *   ]
 * }
 */

function process(data: TPortfolioNode) {
  const store = new Map<string, TPortfolioStateNode>()
  function walk(node: TPortfolioNode, parentID: string | null) {
    const newNode = {
      parentID,
      id: node.id,
      value: node.value,
      name: node.name,
      children: (node.children || []).map((child: TPortfolioNode) => child.id),
    }
    store.set(node.id, newNode)
    for (const child of node.children || []) {
      walk(child, node.id)
    }
  }
  walk(data, null)
  return store
}

function PortfolioNode({
  id,
  total,
  store,
}: {
  id: string
  total: number
  store: Map<string, TPortfolioStateNode>
}) {
  if (id == null) {
    return null
  }

  const { name, value, children } = store.get(id) ?? {}

  if (!name || !value) {
    return null
  }

  const percentage = ((value / total) * 100).toFixed(2)

  return (
    <details open={true}>
      <summary className={cx(styles.paddingVer8, styles.flexRowBetween)}>
        <strong>{name}</strong>
        <div>
          <input type="text" data-node-id={id} defaultValue={value} />
          <output>{`${percentage}%`}</output>
        </div>
      </summary>
      <ul className={cx(styles.paddingLeft16)}>
        {children?.map((item) => (
          <li key={item}>
            {store.get(item) ? (
              <PortfolioNode
                total={total}
                {...store.get(item)!}
                store={store}
              />
            ) : null}
          </li>
        ))}
      </ul>
    </details>
  )
}

export function PortfolioVisualizer({ data }: TPortfolioVisualizerProps) {
  const [state, setState] = useState<ReturnType<typeof process>>(() =>
    process(data),
  )

  const onNodeUpdate: KeyboardEventHandler = ({ target, key }) => {
    if (key !== 'Enter') {
      return
    }

    if (!(target instanceof HTMLInputElement)) {
      return
    }

    if (!target.dataset.nodeId) {
      return
    }

    const node = state.get(target.dataset.nodeId)
    if (node == null) {
      return
    }

    const newValue = +target.value

    if (Number.isNaN(newValue)) {
      target.value = `${node.value}`
      return
    }

    const childrenSum = node.children.reduce(
      (sum, id) => sum + (state.get(id)?.value ?? 0),
      0,
    )

    if (node.value < childrenSum) {
      target.value = `${node.value}`
      return
    }

    const unallocatedCash = childrenSum - node.value

    if (unallocatedCash < newValue) {
      target.value = `${node.value}`
      return
    }

    const newNode = {
      ...node,
      value: newValue,
    }

    const clone = new Map()
    clone.set(node.id, newNode)

    setState(clone)
  }

  const root = state.values().find((n) => n.parentID === null)

  if (!root) {
    return null
  }

  return (
    <div
      onKeyDown={onNodeUpdate}
      className={cx(
        styles.w600px,
        styles.b4,
        styles.bgBlack1,
        styles.padding16,
      )}
    >
      <PortfolioNode {...root} total={root.value} store={state} />
    </div>
  )
}
