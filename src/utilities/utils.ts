import {
  EventsEnum,
  type TBaseEventName,
  type TComponentEventName,
} from './consts.js'

export type TComponentConfig<T extends object> = T & {
    root: HTMLElement
    className?: string[]
    listeners?: Array<TBaseEventName>
    tag?: keyof HTMLElementTagNameMap
}

const DEFAULT_CONFIG  = {
    className: [],
    listeners: [],
    tag: 'div',
} satisfies Partial<TComponentConfig<any>>

type AbstractClass<T extends object> = {
    [K in keyof T as K extends TBaseEventName ?  TComponentEventName<K> : K]:
    K extends TBaseEventName ? (event: keyof GlobalEventHandlersEventMap[K]) => void : T[K]
}

const getEventName = <K extends TBaseEventName>(
  type: K,
): (typeof EventsEnum)[K] | null => {
  return Object.hasOwn(EventsEnum, type) ? EventsEnum[type] : null
}

export abstract class AbstractComponent<T extends AbstractClass<T>> {
    container: HTMLElement | null = null
    config: TComponentConfig<T>
    events: Array<{type: string; callback: EventListenerOrEventListenerObject}> = []

    constructor(config: TComponentConfig<T>) {
        this.config = { ...DEFAULT_CONFIG, ...config}
    }

    init() {
        this.container = document.createElement(this.config.tag as keyof HTMLElementTagNameMap)
        if (this.config.className) {
            for (const className of this.config.className) {
                this.container.classList.add(className)
            }
        }

        this.events = (this.config.listeners || []).map((type) => {
            const event = getEventName(type)
            // @ts-expect-error - we need to handle both native and custom events - event handler is not defined
            let callback: any = this[event]
            if (!callback) {
                throw Error(`handler ${event} for ${type} is not implemented`)
            }
            callback = callback.bind(this)
            if (!this.container) {
                throw Error(`container was not initialized`)
            }
            this.container.addEventListener(type, callback)
            return { type, callback }
        })
    }

    /**
     * Returns the component's HTML template string.
     */
    toHTML(): string {
        return ``
    }

    /**
     * Removes the component from the DOM and cleans up event listeners.
     */
    destroy() {
        this.events.forEach(({ type, callback }) => {
            if (!this.container) {
                throw Error(`container was not initialized`)
            }
            this.container.removeEventListener(type, callback)
        })
        this.events = []
        if (!this.container) {
            throw Error(`container was not initialized`)
        }
        this.container.remove()
    }

    /**
     * Lifecycle hook invoked after the component is attached to the DOM.
     */
    afterRender() {}

    render() {
        if (this.container) this.destroy()
        this.init()
        if (!this.container) {
            throw Error(`container was not initialized`)
        }
        this.container.innerHTML = this.toHTML()
        this.config.root.appendChild(this.container!)
        this.afterRender()
    }
}
