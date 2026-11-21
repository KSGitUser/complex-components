import css from './gallery.module.css'
import flex from '@/utilities/styles.module.css'
import { cx } from '@/utilities/utility'
import { useState, useEffect, useCallback } from 'react'

type TGalleryProps = {
  images: string[]
}

/**
 * Expected input:
 * <Gallery images={['url1.jpg', 'url2.jpg', 'url3.jpg']} />
 */
export const Gallery = ({ images }: TGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const prev = () => setCurrentIndex(currentIndex - 1)
  const next = () => setCurrentIndex(currentIndex + 1)

  if (images.length === 0) {
    return <div>Nothing to display</div>
  }

  const style = {
    transform: `translateX(-${currentIndex * 100}%`,
  }

  return (
    <section className={cx(flex.pRel, css.gallery)}>
      <button
        className={css.button}
        disabled={currentIndex === 0}
        onClick={prev}
      >
        Prev
      </button>
      <ul style={style} className={cx(css.image__list)}>
        {images.map((image, index) => (
          <li key={index} className={css.image}>
            <img src={image} alt={`Image ${index + 1}`} loading="lazy" />`
          </li>
        ))}
      </ul>
      <button
        className={css.button}
        disabled={currentIndex === images.length - 1}
        onClick={next}
      >
        Next
      </button>
    </section>
  )
}
