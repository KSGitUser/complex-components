// bun test src/problems/41-calculator/test/calculator.utils.test.ts
import { useCallback, useState } from 'react'
import css from './calculator.module.css'
import flex from '@course/styles'
import cx from '@course/cx'
import { BUTTONS, INVALID_VALUE } from './calculator.utils'

export const Calculator = () => {
  const [state, setState] = useState('0')

  const handleButtonClick: React.MouseEventHandler<HTMLButtonElement> = ({
    target,
  }) => {
    if (target instanceof HTMLButtonElement && target.dataset.operator) {
      const { operator } = target.dataset
      const button = BUTTONS.get(operator)
      if (button) {
        setState((prevState) => button.action(prevState, operator))
      }
    }
  }
  return (
    <section className={css.calculator} onClick={handleButtonClick}>
      <output>{state}</output>
      {[...BUTTONS.values()].map((button) => {
        return (
          <button key={button.label} data-operator={button.label}>
            {button.label}
          </button>
        )
      })}
    </section>
  )
}
