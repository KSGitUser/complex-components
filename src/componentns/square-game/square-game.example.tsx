import { SquareGame } from './square-game.react'
import flex from '@/utilities/styles.module.css'
import { cx } from '@/utilities/utility'

export const SquareGameExample = () => {
  return (
    <div className={cx(flex.flexColumnGap32)}>
      <div>
        <h3>Fully Random</h3>
        <SquareGame />
      </div>
    </div>
  )
}
