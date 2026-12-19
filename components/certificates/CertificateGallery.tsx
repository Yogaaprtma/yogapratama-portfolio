"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { AwardIcon, ExternalLinkIcon } from "@/components/ui/Icons";
import type { Certificate } from "@/content/types";

export function CertificateGallery({ items }: { items: Certificate[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const withImages = items.filter((c): c is Certificate & { image: string } => Boolean(c.image));
  const [index, setIndex] = useState(0);
  const current = withImages[index];

  const go = (d: number) =>
    setIndex((i) => (withImages.length ? (i + d + withImages.length) % withImages.length : 0));

  function onKeyDown(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  }

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c) => {
          const imgIdx = c.image ? withImages.findIndex((x) => x.title === c.title) : -1;
          return (
            <li
              key={c.title}
              className="group flex flex-col overflow-hidden rounded-media border border-line bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              {c.image ? (
                <button
                  type="button"
                  onClick={() => {
                    if (imgIdx >= 0) {
                      setIndex(imgIdx);
                      ref.current?.showModal();
                    }
                  }}
                  aria-label={`View certificate: ${c.title}`}
                  className="relative block aspect-[1.414/1] w-full overflow-hidden border-b border-line bg-alt text-left"
                >
                  <Image
                    src={c.image}
                    alt={`Certificate: ${c.title}, ${c.issuer}, ${c.year}`}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className={`transition-transform duration-500 group-hover:scale-[1.03] ${
                      c.portrait ? "object-contain p-2" : "object-cover"
                    }`}
                  />
                </button>
              ) : (
                <div className="flex items-center justify-between px-6 pt-6">
                  <span className="flex size-11 items-center justify-center rounded-control bg-accent-soft text-accent">
                    <AwardIcon />
                  </span>
                </div>
              )}

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold leading-snug text-text">{c.title}</p>
                  <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">
                    {c.year}
                  </span>
                </div>
                <p className="mt-1.5 flex-1 text-xs text-muted">{c.issuer}</p>

                {c.verifyUrl && (
                  <div className="mt-4 border-t border-line pt-3">
                    <a
                      href={c.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-accent transition-opacity hover:opacity-80"
                    >
                      Verify credential <ExternalLinkIcon width={14} height={14} />
                    </a>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={ref}
        aria-label={current ? `Certificate: ${current.title}` : "Certificate"}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === ref.current && ref.current?.close()}
        className="lightbox m-auto w-[min(96vw,960px)] max-w-none rounded-media border border-line bg-surface p-4 text-text shadow-lift sm:p-6"
      >
        {current && (
          <div>
            <div
              className={`relative mx-auto w-full overflow-hidden rounded-[16px] border border-line bg-alt ${
                current.portrait ? "aspect-[3/4] max-h-[70vh] max-w-[540px]" : "aspect-[1.414/1]"
              }`}
            >
              <Image
                src={current.image}
                alt={`Certificate: ${current.title}, ${current.issuer}, ${current.year}`}
                fill
                sizes="(min-width: 1024px) 920px, 94vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-text">{current.title}</p>
                <p className="text-sm text-muted">
                  {current.issuer} · {current.year}
                </p>
              </div>
              {current.verifyUrl && (
                <a
                  href={current.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-alt px-4 text-sm font-semibold text-accent transition-colors hover:border-accent"
                >
                  Verify <ExternalLinkIcon width={15} height={15} />
                </a>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              {withImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="min-h-11 rounded-full border border-line px-5 text-sm font-medium hover:border-text"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="min-h-11 rounded-full border border-line px-5 text-sm font-medium hover:border-text"
                  >
                    Next
                  </button>
                  <span className="ml-2 text-xs text-muted">
                    {index + 1} / {withImages.length}
                  </span>
                </>
              )}
              <button
                type="button"
                onClick={() => ref.current?.close()}
                className="ml-auto min-h-11 rounded-full bg-accent-solid px-6 text-sm font-semibold text-white hover:brightness-110"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
