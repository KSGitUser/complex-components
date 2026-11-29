import css from './portfolio-visualizer.module.css'
import { cx } from '@/utilities/utility'
// import cx from '@course/cx'
import styles from '@/utilities/styles.module.css'

export type TPortfolioNode = {
  id: string
  name: string
  value: number
  children?: TPortfolioNode[]
}

type TPortfolioVisualizerProps = {
  data: TPortfolioNode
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

function PortfolioNode({
  id,
  name,
  value,
  children,
  total,
}: TPortfolioNode & { total: number }) {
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
        {children?.map((item: TPortfolioNode) => (
          <li key={item.id}>
            <PortfolioNode
              id={item.id}
              name={item.name}
              value={item.value}
              total={total}
              children={item.children}
            />
          </li>
        ))}
      </ul>
    </details>
  )
}

export function PortfolioVisualizer({ data }: TPortfolioVisualizerProps) {
  return <PortfolioNode {...data} total={data.value} />
}
