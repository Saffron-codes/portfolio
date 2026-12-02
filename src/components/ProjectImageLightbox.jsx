import { useRef, useState } from "react";

export default function ProjectImageLightbox({ project, imageClassName, children }) {
  const dialog = useRef(null);
  const [failed, setFailed] = useState(false);
  const { title, image, imageAlt = title, description } = project;
  const hasImage = image && !failed;

  return (
    <>
      <button
        type="button"
        aria-label={hasImage ? `Enlarge ${title} image` : `Preview ${title}`}
        aria-haspopup="dialog"
        className="block h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sage-600"
        onClick={() => dialog.current.showModal()}
      >
        {hasImage ? (
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className={imageClassName}
          />
        ) : children}
      </button>
      <dialog
        ref={dialog}
        aria-label={`${title} preview`}
        className="m-auto max-h-[94dvh] max-w-[94vw] overflow-auto rounded-xl bg-night-900 p-0 text-white backdrop:bg-black/80"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
        onKeyDown={(event) => event.stopPropagation()}
      >
        <div className="flex flex-col items-end gap-2 p-2">
          <button
            type="button"
            autoFocus
            className="rounded-md px-3 py-1 text-sm hover:bg-white/15 focus-visible:outline focus-visible:outline-2"
            onClick={() => dialog.current.close()}
          >
            Close
          </button>
          {hasImage ? (
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              onError={() => setFailed(true)}
              className="max-h-[80dvh] max-w-full object-contain"
            />
          ) : (
            <div className="w-[min(28rem,80vw)] rounded-lg bg-gradient-to-br from-sage-700 to-night-800 p-6 text-left">
              <h2 className="text-2xl font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/90">{description}</p>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
