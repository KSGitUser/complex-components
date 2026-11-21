import css from './toast.module.css'
import { AbstractComponent, type TComponentConfig } from '@/utilities/utils'
type TToastItem = {
  id: string
  text: string
  timeout?: number
}
/**
 * Expected usage:
 *   const toast = new Toast({ root: containerElement })
 *   toast.render()
 *   toast.toast({ id: '1', text: 'Hello' })
 *
 * Toast item: { id: '1', text: 'Vanilla Toast: 1' }
 */

export class Toast extends AbstractComponent<object> {
  private static _id = 0
  static timeout = 3_000
  id = Toast._id++
  listElement: HTMLUListElement | null = null

  constructor(config: TComponentConfig<object>) {
    super({
      ...config,
      listeners: ['animationend'],
    })
  }
  toHTML() {
    return `<ul aria-live="polite" aria-relevant="additions removals" id="toast-instance-${this.id}">

    </ul>`
  }

  getToastItem(item: TToastItem) {
    return `<li class="${css.toast}" data-removed="false" id="${item.id}" role="status">
                <p>
                    ${item.text}        
                </p>
           </li>`
  }

  onAnimationend({ target }: { target: unknown }) {
    if (target instanceof HTMLElement && target.dataset.removed === 'true') {
      target.remove()
    }
  }

  afterRender() {
    this.listElement = document.getElementById(
      `toast-instance-${this.id}`,
    ) as HTMLUListElement
  }

  toast({ id, text, timeout }: TToastItem) {
    const wrapper = document.createElement('div')
    wrapper.innerHTML = this.getToastItem({ id, text })
    const element = wrapper.firstElementChild
    if (element && element instanceof HTMLElement) {
      this.listElement?.appendChild(element)
      element.classList.add(`${css.fadeIn}`)
      setTimeout(() => {
        element.classList.remove(`${css.fadeIn}`)
        element.classList.add(`${css.fadeOut}`)
        element.dataset.removed = 'true'
      }, timeout ?? Toast.timeout)
    }
  }
}
