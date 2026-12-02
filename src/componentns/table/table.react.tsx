import React, { useEffect, useState } from 'react'
import styles from './table.module.css'

type TSortDir = 'asc' | 'desc' | 'none'

export interface TTableDataSource<T> {
  pageSize: number
  pages: number
  next: (page: number, pageSize: number) => Promise<T[]>
}

export type TTableColumn<T> = {
  id: string
  name: string
  renderer: (item: T) => React.ReactNode
}

type TTableProps<T extends { id: string }> = {
  columns: TTableColumn<T>[]
  datasource: TTableDataSource<T>
  search?: (query: string, data: T[]) => T[]
  comparator?: (
    columnId: keyof T,
    direction: 'asc' | 'desc',
  ) => (a: T, b: T) => number
}

const nextDir = { none: 'asc', asc: 'desc', desc: 'none' } as const

type TSort<T> = {
  id: keyof T
  dir: TSortDir
}

const PAGE_SIZE = 5

export function Table<T extends { id: string; symbol: string }>({
  search,
  columns,
  datasource,
  comparator,
}: TTableProps<T>) {
  const [query, setQuery] = useState('')
  const [loaded, setLoaded] = useState<{
    source: TTableDataSource<T>
    pages: (T[] | null)[]
  }>()
  const [sort, setSort] = useState<TSort<T> | null>(null)
  const [currentPage, setCurrentPage] = useState(0)
  const pages = loaded?.source === datasource ? loaded.pages : undefined
  const page = pages?.[currentPage]
  const isLoading = page === undefined
  const data = pages?.flatMap((items) => items ?? []) ?? []

  useEffect(() => {
    if (!isLoading) return

    let cancelled = false
    const storePage = (items: T[] | null) => {
      if (cancelled) return
      setLoaded((previous) => {
        const pages =
          previous?.source === datasource ? previous.pages.slice() : []
        pages[currentPage] = items
        return { source: datasource, pages }
      })
    }
    void datasource
      .next(currentPage, PAGE_SIZE)
      .then(storePage, () => storePage(null))
    return () => {
      cancelled = true
    }
  }, [datasource, currentPage, isLoading])

  const next = () => {
    setCurrentPage((currPage) => currPage + 1)
  }
  const prev = () => {
    setCurrentPage((currPage) => currPage - 1)
  }

  const searchHandler = (data: T[], query: string): T[] => {
    if (!query) {
      return data
    }
    if (search) {
      return search(query, data)
    } else {
      return data.filter((d) => d.symbol.includes(query))
    }
  }

  //Event delegation
  const onSort: React.MouseEventHandler<HTMLElement> = ({ target }) => {
    if (target instanceof HTMLElement && target.dataset.id) {
      const id = target.dataset.id as keyof T
      setSort({
        id,
        dir: sort ? nextDir[sort.dir] : nextDir.none,
      })
    }
  }

  const compute = (): T[] => {
    const filteredData = searchHandler(data, query)
    const sorted =
      sort && sort.dir !== 'none' && comparator
        ? filteredData.toSorted(comparator(sort.id, sort.dir))
        : filteredData
    return sorted.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE)
  }

  const chunk = compute()

  const content = chunk.map((value) => {
    return (
      <tr>
        {columns.map((column) => {
          return <td>{column.renderer(value)}</td>
        })}
      </tr>
    )
  })

  return (
    <div className={styles.table__wrapper}>
      <table>
        <thead>
          <tr onClick={onSort}>
            {columns.map((column) => (
              <th data-id={column.id}>{column.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>{content}</tbody>
      </table>
      <div role="status">
        {isLoading
          ? 'Loading new data'
          : page === null
            ? 'Could not load data'
            : ''}
      </div>
      <div>
        <button disabled={currentPage === 0} onClick={prev}>
          Prev
        </button>
        <button
          disabled={isLoading || currentPage >= datasource.pages - 1}
          onClick={next}
        >
          Next
        </button>
        <input
          onChange={(event) => setQuery(event.target.value)}
          value={query}
          type="text"
          name="table-search"
        />
      </div>
    </div>
  )
}
