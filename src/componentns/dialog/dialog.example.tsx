import {FC, useEffect, useRef} from 'react';
import { type Dialog as VanillaDialogType} from '@/componentns/dialog/dialog.vanila';

export const VanillaDialogExample:FC = () =>  {
    const dialogRef = useRef<VanillaDialogType | null>(null)
    
    const initDialogRef = (instance:HTMLDivElement) => {
        if (!instance || dialogRef.current) {
            return
        }
        
        import('@/componentns/dialog/dialog.vanila').then(({ Dialog}) => {
            dialogRef.current = new Dialog({
                root: instance,
                content: `
                      <h2>Confirm Action</h2>
                      <p>Are you sure you want to proceed?</p>
                     `,
                onConfirm: () => alert('Confirmed'),
                onCancel: () => alert('Cancelled'),
            })
            dialogRef.current.render()
        })
    }

    useEffect(() => {
            return () => {
                dialogRef.current?.destroy()
                dialogRef.current = null;
            }
    })

    
    const handleOpen = () => {
        dialogRef.current?.open();
    } 
    
    return (
        <div>
            <button onClick={handleOpen}>Open Dialog</button>
            <div ref={initDialogRef}></div>
        </div>
    )
}
