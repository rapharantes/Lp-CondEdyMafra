"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  position?: string;
};

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const activeImage = images[activeIndex];

  function changeImage(direction: number) {
    setActiveIndex((index) => (index + direction + images.length) % images.length);
  }

  if (!activeImage) return null;

  return (
    <>
      <ul className="gallery-grid">
        {images.map((image, index) => (
          <li key={image.src} className="gallery-item">
            <button
              className="gallery-trigger"
              type="button"
              aria-label={"Ampliar imagem: " + image.caption}
              aria-haspopup="dialog"
              onClick={(event) => {
                trigger.current = event.currentTarget;
                setActiveIndex(index);
                dialog.current?.showModal();
              }}
            >
              <span className="gallery-image">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 35vw"
                  style={{ objectPosition: image.position }}
                />
              </span>
              <span className="gallery-caption">{image.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        className="gallery-dialog"
        ref={dialog}
        aria-label="Galeria de imagens"
        onClose={() => trigger.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (images.length < 2) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            changeImage(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="gallery-dialog-panel">
          <button
            className="gallery-control gallery-close"
            type="button"
            aria-label="Fechar imagem"
            onClick={() => dialog.current?.close()}
          >
            <span aria-hidden="true">×</span>
          </button>
          <figure className="gallery-dialog-figure">
            <div className="gallery-dialog-image">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(max-width: 960px) 92vw, 1240px"
              />
            </div>
            <figcaption className="gallery-dialog-caption" aria-live="polite">
              {activeImage.caption}{" "}
              <span className="gallery-count">{activeIndex + 1} / {images.length}</span>
            </figcaption>
          </figure>
          {images.length > 1 && (
            <div className="gallery-controls">
              <button
                className="gallery-control gallery-prev"
                type="button"
                aria-label="Imagem anterior"
                onClick={() => changeImage(-1)}
              >
                <span aria-hidden="true">‹</span>
              </button>
              <button
                className="gallery-control gallery-next"
                type="button"
                aria-label="Próxima imagem"
                onClick={() => changeImage(1)}
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
