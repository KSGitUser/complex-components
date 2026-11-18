import { AbstractComponent, type TComponentConfig } from '../../utilities/utils.js'

export type TDialogProps = {
    content: string
    onConfirm: () => void
    onCancel: () => void
}

/**
 * Expected input:
 * {
 *   "content": "<h2>Confirm Action</h2><p>Are you sure?</p>",
 *   "onConfirm": () => void,
 *   "onCancel": () => void
 * }
 *
 * Step 1: Extend AbstractComponent<TDialogProps>
 * - Call super() with config, adding listeners: ['click', 'close']
 * - Store a private reference for the <dialog> element (#dialogElement)
 */
export class Dialog extends AbstractComponent<TDialogProps> {
    #dialogElement: HTMLDialogElement | null = null

    constructor(config: TComponentConfig<TDialogProps>) {
        super({
            ...config,
            listeners: ['click', 'close'],
        })
    }

    /**
     * Step 2: Implement toHTML
     * - Return a <dialog> element with content section and footer
     * - Footer contains two buttons with data-action="confirm" and data-action="cancel"
     * - Use cx() and styles utilities for layout (padding24, bNone, br8, flexRowBetween, flexGap8)
     */
    toHTML(): string {
        // TODO: implement
        return `<dialog>
                    <section>${this.config.content}</section>
                    <div>
                      <button data-action="confirm">Confirm</button>
                      <button data-action="cancel">Cancel</button>
                    </div>
                </dialog>`
    }

    /**
     * Step 3: Implement afterRender
     * - Query the <dialog> element from this.container and store in #dialogElement
     */
    afterRender(): void {
        this.#dialogElement = this.container?.querySelector('dialog') ?? null
    }

    /**
     * Step 4: Implement onClose
     * - Called when dialog is closed natively (e.g., Escape key)
     * - Call this.config.onCancel()
     */
    onClose(): void {
        // TODO: implement
    }

    /**
     * Step 5: Implement onClick
     * - Read data-action attribute from event.target
     * - If "confirm": call onConfirm() and close()
     * - If "cancel": call onCancel() and close()
     */
    onClick(): void {
        // TODO: implement
    }


    open(): void {
        this.#dialogElement?.showModal()
    }

    close(): void {
        this.#dialogElement?.close()
    }
}
