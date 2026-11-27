import { useReducer, useState } from 'react'
import flex from '@course/styles'
import cx from '@course/cx'
import styles from './square-game.module.css'

type TGameMatrix = Array<Array<number | null>>

type TSquareGameProps = {
  initState?: Array<Array<number | null>>
}

const GAME_SIZE = 3

/**
 * Expected data:
 * state = [
 *   [1, 2, 3],
 *   [4, null, 5],
 *   [7, 8, 6]
 * ]
 * - 2D array of numbers and one null (empty cell)
 * - Click a cell adjacent to null to swap them
 */
function createGameState(): TGameMatrix {
  const state = Array.from({ length: GAME_SIZE ** 2 }, (_, index) =>
    index === GAME_SIZE ** 2 - 1 ? null : index + 1,
  )

  state.sort(() => Math.random() - 0.5)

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
  // Step 1: State — useState initialized with initState ?? getGameState(GAME_SIZE)
  const [state, setState] = useState(initState ?? createGameState())
  // Step 2: handleCellClick — event delegation handler:
  //   - Read data-row and data-col from clicked element
  //   - Find empty position with getEmptyPosition(state)
  //   - Validate move with validate([row, col], [emptyRow, emptyCol])
  //   - If valid, structuredClone state, swap cells, setState
  // Step 3: Render:
  //   - Display win status using isWin(state)
  //   - Board div with onClickCapture, map state rows and cells
  //   - Each cell div has data-row, data-col, conditional styling for null vs filled
  return (
    <div>
      {state.map((row, rowIndex) => {
        return row.map((col, colIndex) => {
          return (
            <div data-row={rowIndex} data-col={colIndex}>
              {col === null ? '' : col}
            </div>
          )
        })
      })}
    </div>
  )
}
