import { SquareGame } from './square-game.react'
import flex from '@/utilities/styles.module.css'
import { cx } from '@/utilities/utility'

// One move away from winning: just swap 8 and null
const NEAR_WIN_STATE = [
  [1, 2, 3],
  [4, 5, 6],
  [7, null, 8],
]

// React: Near win + Fully random
export const SquareGameExample = () => {
  return (
    <div className={cx(flex.flexColumnGap32)}>
      <div>
        <h3>Near Win (1 move)</h3>
        <SquareGame initState={NEAR_WIN_STATE} />
      </div>
      <div>
        <h3>Fully Random</h3>
        <SquareGame />
      </div>
    </div>
  )
}
