// bun test src/problems/41-calculator/test/calculator.utils.test.ts
import { useState } from 'react'
import css from './calculator.module.css'
import flex from '@course/styles'
import cx from '@course/cx'
import { BUTTONS, INVALID_VALUE } from './calculator.utils'

export const Calculator = () => {
  const [state, setState] = useState(0)
  return (
    <section className={css.calculator}>
      <output>{state}</output>
      {BUTTONS.values().map((button) => {
        return (
          <button key={button.label} daya-operator={button.label}>
            {button.label}
          </button>
        )
      })}
    </section>
  )
}
