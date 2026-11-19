import { AbstractComponent, TComponentConfig } from '@/utilities/utils'
import css from './tooltip.module.css'
import type { TBaseEventName } from '@/utilities/consts'

type TPositionType = 'top' | 'bottom' | 'left' | 'right' | 'auto'

type TCandidate = {
  position: 'top' | 'bottom' | 'left' | 'right'
  x: number
  y: number
}

type TTooltipProps = {
  position?: TPositionType
  children?: HTMLElement
  content: string
  boundary?: HTMLElement //viewport
}

const positions: Record<TPositionType, string> = {
  top: css.top,
  bottom: css.bottom,
  left: css.left,
  right: css.right,
  auto: '',
}

/**
 * Helper: determine best position when position='auto'
 * - Get bounding rects for tooltip and container
 * - Check candidates (top, right, bottom, left) against boundary
 * - Return first position that fits, or 'top' as fallback
 */
function getAutoPosition(
  tooltip: HTMLElement,
  container: HTMLElement,
  boundaryElement: HTMLElement,
): Exclude<TPositionType, 'auto'> {
  const [t, c, b] = [tooltip, container, boundaryElement].map((el) =>
    el.getBoundingClientRect(),
  )

  const candidates: TCandidate[] = [
    { position: 'top', x: c.left, y: c.top - t.height },
    { position: 'right', x: c.right, y: c.top },
    { position: 'bottom', x: c.left, y: c.bottom },
    { position: 'left', x: c.left - t.width, y: c.top },
  ]

  const fit = ({ x, y }: TCandidate) => {
    const isFitHor = x >= b.left && x + t.width <= b.right
    const isFitVert = y >= b.top && y + t.height <= b.bottom
    return isFitHor && isFitVert
  }

  const candidate = candidates.find(fit)
  return candidate?.position ?? 'top'
}

export class Tooltip extends AbstractComponent<TTooltipProps> {
  private static _id = 0
  id = `${Tooltip._id++}`
  tooltip: HTMLElement | null = null

  constructor(config: TComponentConfig<TTooltipProps>) {
    super({
      ...config,
      className: [...(config.className || []), ...css.container],
      listeners: [
        ...(config.listeners || []),
        ...([
          'mouseenter',
          'mouseleave',
          'focusin',
          'focusout',
          'keydown',
        ] as const satisfies TBaseEventName[]),
      ],
    })
  }

  toHTML(): string {
    return `
        <div id="${this.id}" role="tooltip" class="${css.tooltip}">
            ${this.config.content}
        </div>`
  }

  afterRender(): void {
    if (this.config.children) {
      this.container?.appendChild(this.config.children)
      this.container?.classList.add(css.container)
    }
    this.tooltip = document.getElementById(this.id)!
  }

  onMouseenter() {
    this.showTooltip()
  }

  onMouseleave() {
    this.hideTooltip()
  }

  onFocusin() {
    this.showTooltip()
  }

  onFocusout() {
    this.hideTooltip()
  }

  onKeydown(e: KeyboardEvent) {
    // if (e.key === 'Escape') {
    //   this.tooltipElement!.style.display = 'none'
    // }
  }

  showTooltip() {
    const tooltip = this.tooltip
    if (tooltip) {
      tooltip.style.display = 'block'
    }
    const position = this.config.position
    const positionClass =
      position === 'auto' && tooltip && this.container
        ? getAutoPosition(
            tooltip,
            this.container,
            this.config.boundary ?? document.body,
          )
        : (position ?? 'top')
    if (!tooltip) {
      return
    }
    for (const className of Object.values(positions)) {
      if (className) {
        tooltip.classList.remove(className)
      }
    }
    tooltip.classList.add(positions[positionClass])
  }

  hideTooltip() {
    if (this.tooltip) {
      this.tooltip.style.display = 'none'
    }
  }
}
