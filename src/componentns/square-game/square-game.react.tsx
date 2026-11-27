import { useRef, useState } from 'react'
import styles from './square-game.module.css'

type TGameMatrix = Array<Array<number | null>>

type TSquareGameProps = {
  initState?: TGameMatrix
}

const GAME_SIZE = 3

/**
 * Expected data:
 * state = [
 *   [7, 6, 4],
 *   [5, 8, 2],
 *   [3, 1, null]
 * ]
 * - 2D array of numbers and one null (empty cell)
 * - Click a cell adjacent to null to swap them
 */
function createGameState(): TGameMatrix {
  const state: Array<number | null> = Array.from(
    { length: GAME_SIZE ** 2 - 1 },
    (_, i) => i + 1,
  )
  state.sort(() => Math.random() - 0.5)

  // Check that game can be solved
  let inversions = 0
  for (let i = 0; i < state.length; i++) {
    for (let j = i + 1; j < state.length; j++) {
      if (state[i]! > state[j]!) {
        inversions++
      }
    }
  }

  if (inversions % 2 !== 0) {
    ;[state[0], state[1]] = [state[1], state[0]]
  }

  state.push(null)

  return Array.from({ length: GAME_SIZE }, (_, index) =>
    state.slice(GAME_SIZE * index, (index + 1) * GAME_SIZE),
  )
}

function isWin(state: TGameMatrix) {
  return state.flat().every((value, index) => {
    if (value === null) {
      return index === GAME_SIZE ** 2 - 1
    }
    return index + 1 === value
  })
}

function validate(
  [x1, y1]: [number, number],
  [x2, y2]: [number, number],
): boolean {
  const isValidVertMove = x1 === x2 && (y1 === y2 - 1 || y1 === y2 + 1)
  const isValidHorizonMove = y1 === y2 && (x1 === x2 - 1 || x1 === x2 + 1)

  return isValidVertMove || isValidHorizonMove
}

const buttons = Array.from({ length: GAME_SIZE ** 2 }, (_, index) => {})

export const SquareGame = ({ initState }: TSquareGameProps = {}) => {
  const [state, setState] = useState<TGameMatrix>(
    initState ?? createGameState(),
  )

  const emptyRef = useRef<HTMLDivElement | null>(null)

  const handleCellClick: React.MouseEventHandler = ({ target }) => {
    if (target instanceof HTMLDivElement) {
      const { row, col } = target.dataset
      const { row: emptyRow, col: emptyCol } = emptyRef.current?.dataset ?? {}
      if (row && col && emptyCol && emptyRow) {
        const [x1, y1] = [+emptyRow, +emptyCol]
        const [x2, y2] = [+row, +col]

        const clone = structuredClone(state)
        if (validate([x1, y1], [x2, y2])) {
          ;[clone[x1][y1], clone[x2][y2]] = [clone[x2][y2], clone[x1][y1]]
          setState(clone)
        }
      }
    }
  }

  const handleWinClick = () => {
    setState(createGameState())
  }

  return (
    <div className={styles.wrapper}>
      {isWin(state) && (
        <div className={styles.win} onClick={handleWinClick}>
          You win!
        </div>
      )}
      <div className={styles.grid} onClick={handleCellClick}>
        {state.map((row, rowIndex) => {
          return row.map((col, colIndex) => {
            return (
              <div
                ref={col === null ? emptyRef : undefined}
                key={col ?? 'null'}
                data-row={rowIndex}
                data-col={colIndex}
                data-empty={col === null}
                className={styles.grid__cell}
              >
                {col === null ? '' : col}
              </div>
            )
          })
        })}
      </div>
    </div>
  )
}
