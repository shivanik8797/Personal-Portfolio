import { useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { safeUrl } from '../data/portfolio';
import captions from '../data/project-captions.json';
import './ProjectGallery.css';

export default function ProjectGallery({ project }) {
  const images = (Array.isArray(project.screenshots) ? project.screenshots : []).filter(url => safeUrl(url));
  const [active, setActive] = useState(0);
  const dialog = useRef(null);
  const label = i => captions[images[i]] || `${project.title} screenshot ${i + 1}`;
  function show(i) {
    setActive(i);
    dialog.current?.showModal();
  }
  function step(delta) {
    setActive(i => (i + delta + images.length) % images.length);
  }
  if (!images.length) return null;
  return (
    <section className="project-gallery" aria-label="Project screenshots">
      <h2>Inside the project.</h2>
      <p className="gallery-description">{images.length} screenshots · Select any preview to explore.</p>
      <div className="project-gallery-grid">
        {images.map((url, i) => (
          <button

            key={url}

            type="button"

            className="panel gallery-item"

            onClick={() => show(i)}

            aria-label={`Enlarge ${label(i)}`}

          >
            <img src={safeUrl(url)} alt={label(i)} loading="lazy" decoding="async" />
            <span>{String(i + 1).padStart(2, '0')} / {label(i)}</span>
          </button>
        ))}
      </div>
      <dialog

        className="project-gallery-dialog"

        ref={dialog}

        aria-label={`${project.title} image viewer`}

        onKeyDown={e => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}

      >
        <div className="gallery-dialog-bar">
          <strong>{label(active)}</strong>
          <button

            autoFocus

            type="button"

            aria-label="Close image viewer"

            onClick={() => dialog.current?.close()}

          ><X size={22} /></button>
        </div>
        {images[active] && <img src={safeUrl(images[active])} alt={label(active)} />}
        <div className="gallery-dialog-bar">
          <button type="button" aria-label="Previous screenshot" onClick={() => step(-1)}><ChevronLeft size={22} /></button>
          <span aria-live="polite">{active + 1} / {images.length}</span>
          <button type="button" aria-label="Next screenshot" onClick={() => step(1)}><ChevronRight size={22} /></button>
        </div>
      </dialog>
    </section>
  );
}
