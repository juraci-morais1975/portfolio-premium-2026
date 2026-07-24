import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, Image as ImageIcon, Play, X } from 'lucide-react'
import type { ProjectMedia } from '../../project-details/types/ProjectDetail'

interface ProjectMediaGalleryProps {
  items: ProjectMedia[]
  projectTitle: string
  compact?: boolean
}

export function ProjectMediaGallery({ items, projectTitle, compact = false }: ProjectMediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const active = items[activeIndex]

  const select = useCallback((index: number) => setActiveIndex((index + items.length) % items.length), [items.length])

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
      if (event.key === 'ArrowLeft') select(activeIndex - 1)
      if (event.key === 'ArrowRight') select(activeIndex + 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, isOpen, select])

  if (!active) {
    return <div className="media-gallery-empty"><ImageIcon size={26} /><p>Mídias em preparação.</p></div>
  }

  const media = (item: ProjectMedia, modal = false) => item.type === 'video' ? (
    <video className="project-media-element" controls={modal} poster={item.poster} preload="metadata" aria-label={item.alt}>
      <source src={item.src} />
    </video>
  ) : <img className="project-media-element" src={item.src} alt={item.alt} loading={modal ? 'eager' : 'lazy'} />

  return (
    <div className={`project-media-gallery${compact ? ' is-compact' : ''}`}>
      <div className="project-media-stage">
        <button type="button" className="project-media-open" onClick={() => setIsOpen(true)} aria-label={`Ampliar ${active.title}`}>
          {media(active)}
          <span><Expand size={17} /> Ampliar</span>
          {active.type === 'video' && <i><Play size={20} /></i>}
        </button>
        {items.length > 1 && <>
          <button type="button" className="project-media-arrow is-left" onClick={() => select(activeIndex - 1)} aria-label="Mídia anterior"><ChevronLeft /></button>
          <button type="button" className="project-media-arrow is-right" onClick={() => select(activeIndex + 1)} aria-label="Próxima mídia"><ChevronRight /></button>
        </>}
      </div>
      <div className="project-media-meta"><span>{String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span><div><h3>{active.title}</h3><p>{active.caption}</p></div></div>
      {items.length > 1 && <div className="project-media-thumbnails" aria-label={`Galeria de ${projectTitle}`}>
        {items.map((item, index) => <button type="button" className={index === activeIndex ? 'is-active' : ''} onClick={() => select(index)} key={item.id} aria-label={`Selecionar ${item.title}`} aria-current={index === activeIndex ? 'true' : undefined}>
          {item.type === 'video' ? <><img src={item.poster || item.thumbnail || item.src} alt="" /><Play size={15} /></> : <img src={item.thumbnail || item.src} alt="" />}
        </button>)}
      </div>}

      {isOpen && <div className="project-lightbox" role="dialog" aria-modal="true" aria-label={`Visualização ampliada de ${active.title}`} onMouseDown={(event) => { if (event.currentTarget === event.target) setIsOpen(false) }}>
        <button type="button" className="project-lightbox-close" onClick={() => setIsOpen(false)} aria-label="Fechar galeria"><X /></button>
        <div className="project-lightbox-content">{media(active, true)}<footer><span>{projectTitle}</span><h2>{active.title}</h2><p>{active.caption}</p></footer></div>
        {items.length > 1 && <><button type="button" className="project-lightbox-arrow is-left" onClick={() => select(activeIndex - 1)} aria-label="Mídia anterior"><ChevronLeft /></button><button type="button" className="project-lightbox-arrow is-right" onClick={() => select(activeIndex + 1)} aria-label="Próxima mídia"><ChevronRight /></button></>}
      </div>}
    </div>
  )
}
