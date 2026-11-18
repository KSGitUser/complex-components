import { cx } from '@/utilities/utility'
import { AbstractComponent, type TComponentConfig } from '@/utilities/utils'
import css from './dialog.module.css'
import styles from '@/utilities/styles.module.css';

export type TDialogProps = {
    content: string
    onConfirm: () => void
    onCancel: () => void
}
export class Dialog extends AbstractComponent<TDialogProps> {
    #dialogElement: HTMLDialogElement | null = null

    constructor(config: TComponentConfig<TDialogProps>) {
        super({
            ...config,
            listeners: ['click', 'close'],
        })
    }

    toHTML(): string {
        return `<dialog class="${cx(css.container, styles.padding16)}">
                    <section>${this.config.content}</section>
                    <div class="${styles.flexRowGap8}">
                      <button data-action="confirm">Confirm</button>
                      <button data-action="cancel">Cancel</button>
                    </div>
                </dialog>`
    }

    afterRender(): void {
        this.#dialogElement = this.container?.querySelector('dialog') ?? null
    }

    onClose(): void {
    }

    onClick(event: PointerEvent): void {
        if (event.target instanceof HTMLElement && event.target.dataset.action) {
            const { action } = event.target.dataset;

            if (action === 'confirm') {
                this.config.onConfirm()
            } else if (action === 'cancel') {
                this.config.onCancel()
            }
            this.close()
        }
    }


    open(): void {
        this.#dialogElement?.showModal()
    }

    close(): void {
        this.#dialogElement?.close()
    }
}
