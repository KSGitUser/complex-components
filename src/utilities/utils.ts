import { EventsEnum, type TBaseEventName } from './consts.js'

export type TComponentConfig<T extends object> = T & {
  root: HTMLElement
  className?: string[]
  listeners?: TBaseEventName[]
  tag?: keyof HTMLElementTagNameMap
}

const DEFAULT_TAG = 'div' as const

/**
 * Base class for DOM components with lifecycle hooks and event handlers.
 * Configured events resolve to instance methods such as `onClick`.
 */
export abstract class AbstractComponent<T extends object> {
  container: HTMLElement | null = null
  config: TComponentConfig<T>
  private events: Array<{ type: string; callback: EventListener }> = []

  protected constructor(config: TComponentConfig<T>) {
    this.config = {
      ...config,
      className: config.className ?? [],
      listeners: config.listeners ?? [],
      tag: config.tag ?? DEFAULT_TAG,
    }
  }

  /** Creates the detached container and attaches its event listeners. */
  init() {
    if (this.container) return

    const { root, className, listeners, tag } = this.config
    const events: typeof this.events = []
    for (const type of new Set(listeners)) {
      this.addEvent(events, type)
    }

    const container = root.ownerDocument.createElement(tag ?? DEFAULT_TAG)
    for (const name of className ?? []) {
      container.classList.add(name)
    }
    for (const { type, callback } of events) {
      container.addEventListener(type, callback)
    }

    this.container = container
    this.events = events
  }

  /**
   * Adds a listener entry with its handler bound to this component.
   *
   * @param events - The array of listener entries being prepared for registration.
   * @param type - The event type used to resolve the component handler.
   * @throws If the event type is unsupported or its handler is not a function.
   */
  private addEvent(events: typeof this.events, type: TBaseEventName) {
    if (!Object.hasOwn(EventsEnum, type)) {
      throw new Error(`Unsupported event type: ${type}`)
    }

    const event = EventsEnum[type]
    const handler: unknown = Reflect.get(this, event)
    if (typeof handler !== 'function') {
      throw new Error(`Handler ${event} for ${type} must be a function`)
    }

    const callback: EventListener = handler.bind(this)
    events.push({ type, callback })
  }

  /**
   * Returns trusted HTML. Escape dynamic values for their HTML context.
   */
  toHTML(): string {
    return ''
  }

  /**
   * Removes the component from the DOM and cleans up event listeners.
   */
  destroy() {
    const container = this.container
    if (!container) return

    for (const { type, callback } of this.events) {
      container.removeEventListener(type, callback)
    }
    this.events = []
    this.container = null
    container.remove()
  }

  /**
   * Lifecycle hook invoked after the component is attached to the DOM.
   */
  afterRender() {}

  /** Mounts the component, replacing its previous container if present. */
  render() {
    if (this.container) this.destroy()
    this.init()

    const container = this.container
    if (!container) {
      throw new Error('Container was not initialized')
    }

    try {
      container.innerHTML = this.toHTML()
      this.config.root.appendChild(container)
      this.afterRender()
    } catch (error) {
      if (this.container === container) this.destroy()
      throw error
    }
  }
}
