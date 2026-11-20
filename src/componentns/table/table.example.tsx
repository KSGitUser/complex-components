import { COLUMNS, datasource } from './table.data'
import { Table } from './table.react'

export function TableExample() {
  return (
    <section>
      <h3>Stocks</h3>
      <Table columns={COLUMNS} datasource={datasource} />
    </section>
  )
}
