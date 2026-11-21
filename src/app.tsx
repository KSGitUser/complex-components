import { VanillaDialogExample } from '@/componentns/dialog/dialog.example'
import { TooltipVanillaExample } from '@/componentns/tooltip/tooltip.example'
import { TableExample } from '@/componentns/table/table.example'

export default function App() {
  return (
    <main>
      <h1>List of UI components</h1>
      <h2>Dialog component on vanilla JS</h2>
      <VanillaDialogExample />
      <hr />
      <h2>Tooltip component on vanilla JS</h2>
      <TooltipVanillaExample />
      <hr />
      <h2>Table component on React</h2>
      <TableExample />
    </main>
  )
}
