'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import { downloadUrl, megabytes, sized, srcSet } from '@/lib/photos';
import { makeZip } from '@/lib/zip';

const BATCH = 20; // Photos handed to the phone's share sheet at once
// Outlined, like "Sign in" in the header: the photos are the focus of this section, not the button.
const QUIET =
  'relative inline-flex items-center justify-center gap-2.5 overflow-hidden border border-slate-300 px-5 py-3 font-semibold transition-colors duration-300 hover:border-ghie-navy disabled:cursor-wait';

// A thin bar along the bottom of the button while the photos are being fetched.
function Progress({ done, total }) {
  return (
    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-slate-100">
      <span className="block h-full bg-ghie-cyan transition-[width] duration-300" style={{ width: `${(done / total) * 100}%` }} />
    </span>
  );
}

function Note({ children }) {
  return [].concat(children).some(Boolean) ? (
    <p aria-live="polite" className="mt-2 text-sm text-slate-600">
      {children}
    </p>
  ) : (
    <p aria-live="polite" className="sr-only" />
  );
}

const fileName = (slug, i) => `${slug}-${String(i + 1).padStart(2, '0')}`;

async function fetchBlob(url) {
  const response = await fetch(url, { mode: 'cors' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.blob();
}

// Fetches every photo, four at a time, keeping their order.
async function fetchAll(photos, onEach) {
  const blobs = new Array(photos.length);
  let next = 0;
  const worker = async () => {
    while (next < photos.length) {
      const i = next++;
      blobs[i] = await fetchBlob(photos[i].url);
      onEach();
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  return blobs;
}

// Phones that can hand photos to the share sheet, where "Save Image" puts them in the photo library.
function canSavePhotos() {
  if (!navigator.canShare || !matchMedia('(pointer: coarse)').matches) return false;
  try {
    return navigator.canShare({ files: [new File([''], 'photo.jpg', { type: 'image/jpeg' })] });
  } catch {
    return false;
  }
}

export default function Album({ photos, slug, title }) {
  const [open, setOpen] = useState(null);
  const [phone, setPhone] = useState(false);
  useEffect(() => setPhone(canSavePhotos()), []);
  // The admin chooses, photo by photo, which ones visitors can download.
  const files = photos.map((p, i) => ({ ...p, name: fileName(slug, i) }));
  const free = files.filter((p) => p.downloadable);
  const bytes = free.reduce((sum, p) => sum + (p.bytes || 0), 0);

  return (
    <section aria-labelledby="photos-title">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h2 id="photos-title" className="headline text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] tracking-[-0.025em]">
            Photos
          </h2>
          <p className="mt-2 text-slate-600">
            {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
            {free.length > 0 && (free.length === photos.length ? ' · Free to download and share' : ` · ${free.length} free to download`)}
          </p>
        </div>
        {free.length > 1 && (phone ? <SaveAll files={free} title={title} all={free.length === photos.length} /> : <DownloadAll files={free} slug={slug} bytes={bytes} all={free.length === photos.length} />)}
      </div>

      {/* Rows of equal height, each photo keeping its shape, like a photo library. */}
      <ul className="mt-8 flex flex-wrap gap-1.5 [--row:7.5rem] sm:gap-2 sm:[--row:11rem] lg:mt-10 lg:[--row:15rem]">
        {photos.map((photo, i) => {
          const ratio = photo.width / photo.height;
          return (
            <li key={photo.url} className="relative" style={{ flexGrow: ratio, width: `calc(var(--row) * ${ratio})` }}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo ${i + 1} of ${photos.length}`}
                className="group relative block w-full overflow-hidden bg-slate-100"
              >
                <span aria-hidden="true" className="block" style={{ paddingBottom: `${100 / ratio}%` }} />
                <img
                  src={sized(photo.url, 640)}
                  srcSet={srcSet(photo.url, [384, 640, 1080])}
                  sizes="(max-width: 640px) 60vw, 30vw"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.03]"
                />
              </button>
            </li>
          );
        })}
        {/* Stops the last row from stretching a few photos across the whole width */}
        <li aria-hidden="true" className="h-0 grow-[10]" />
      </ul>

      <Viewer files={files} index={open} setIndex={setOpen} title={title} phone={phone} />
    </section>
  );
}

function DownloadAll({ files, slug, bytes, all }) {
  const [state, setState] = useState(null);
  const busy = typeof state === 'number';

  const run = async () => {
    let done = 0;
    setState(0);
    try {
      const blobs = await fetchAll(files, () => setState(++done));
      const zip = makeZip(
        await Promise.all(blobs.map(async (blob, i) => ({ name: `${files[i].name}.jpg`, bytes: new Uint8Array(await blob.arrayBuffer()) })))
      );
      const link = document.createElement('a');
      link.href = URL.createObjectURL(zip);
      link.download = `${slug}-photos.zip`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      setState('done');
    } catch {
      setState('failed');
    }
  };

  return (
    <div className="sm:text-right">
      <button type="button" onClick={run} disabled={busy} className={QUIET}>
        <Download aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" strokeWidth={2.25} />
        {busy ? `Preparing ${state} of ${files.length}…` : all ? 'Download all photos' : `Download ${files.length} photos`}
        {!busy && bytes > 0 && <span className="font-normal text-slate-500">{megabytes(bytes)}</span>}
        {busy && <Progress done={state} total={files.length} />}
      </button>
      <Note>
        {state === 'done' && 'Saved as a .zip file in your downloads.'}
        {state === 'failed' && 'The download stopped. Check your connection and try again.'}
      </Note>
    </div>
  );
}

// On phones: fetch the photos first, then save them to the photo library in groups of twenty.
// The share sheet only opens straight after a tap, so each group needs its own tap.
function SaveAll({ files, title, all }) {
  const [state, setState] = useState({ step: 'idle' });

  const prepare = async () => {
    let done = 0;
    setState({ step: 'preparing', done });
    try {
      const blobs = await fetchAll(files, () => setState({ step: 'preparing', done: ++done }));
      setState({ step: 'ready', blobs, from: 0 });
    } catch {
      setState({ step: 'failed' });
    }
  };

  const share = async () => {
    const { blobs, from } = state;
    const group = blobs.slice(from, from + BATCH).map((blob, i) => new File([blob], `${files[from + i].name}.jpg`, { type: 'image/jpeg' }));
    try {
      await navigator.share({ files: group, title });
      const next = from + BATCH;
      setState(next < blobs.length ? { step: 'ready', blobs, from: next } : { step: 'saved' });
    } catch (e) {
      if (e.name !== 'AbortError') setState({ step: 'failed' });
    }
  };

  const { step } = state;
  const range = step === 'ready' && files.length > BATCH ? ` ${state.from + 1}–${Math.min(state.from + BATCH, files.length)}` : '';
  return (
    <div>
      {step === 'ready' ? (
        <button type="button" onClick={share} className={QUIET}>
          <Download aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" strokeWidth={2.25} />
          Save photos{range} to your phone
        </button>
      ) : (
        <button type="button" onClick={prepare} disabled={step === 'preparing'} className={QUIET}>
          <Download aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" strokeWidth={2.25} />
          {step === 'preparing' ? `Getting photos ${state.done} of ${files.length}…` : all ? 'Save all photos' : `Save ${files.length} photos`}
          {step === 'preparing' && <Progress done={state.done} total={files.length} />}
        </button>
      )}
      <Note>
        {step === 'ready' && 'Then choose “Save Images”.'}
        {step === 'saved' && 'The photos are on your phone.'}
        {step === 'failed' && 'That did not work. Check your connection and try again.'}
      </Note>
    </div>
  );
}

// The photo shown on its own, full screen. Arrow keys or a swipe move between photos; Escape closes.
function Viewer({ files, index, setIndex, title, phone }) {
  const dialog = useRef(null);
  const swipe = useRef(null);
  const blobs = useRef(new Map());
  const [error, setError] = useState('');
  const photo = index === null ? null : files[index];
  const go = (step) => setIndex((i) => (i + step + files.length) % files.length);

  useEffect(() => {
    const box = dialog.current;
    if (index === null) {
      if (box.open) box.close();
      return;
    }
    if (!box.open) box.showModal();
    setError('');
    // Load the next and previous photos early, so moving between them is instant.
    for (const step of [1, -1]) new Image().src = sized(files[(index + step + files.length) % files.length].url, 2048);
    // On phones, fetch this photo now: the share sheet must open straight after the tap on Save.
    if (phone && photo.downloadable && !blobs.current.has(photo.url)) blobs.current.set(photo.url, fetchBlob(photo.url).catch(() => null));
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const keys = (e) => {
      if (index === null) return;
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  });

  // The page behind stays still while the photo is open.
  useEffect(() => {
    if (index === null) return;
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    return () => {
      html.style.overflow = '';
    };
  }, [index === null]); // eslint-disable-line react-hooks/exhaustive-deps

  const save = async () => {
    const blob = await blobs.current.get(photo.url);
    try {
      if (!blob) throw new Error('not fetched');
      await navigator.share({ files: [new File([blob], `${photo.name}.jpg`, { type: 'image/jpeg' })], title });
    } catch (e) {
      if (e.name === 'AbortError') return;
      setError('Saving did not work here. Press and hold the photo, then choose “Save to Photos”.');
    }
  };

  const button = 'flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors duration-200 hover:bg-white/15';

  return (
    <dialog
      ref={dialog}
      onClose={() => setIndex(null)}
      aria-label={photo ? `Photo ${index + 1} of ${files.length}` : 'Photo'}
      className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none bg-[#0b0f17] p-0 text-white backdrop:bg-black/90"
    >
      {photo && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-3 py-2 pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-5">
            <p className="pl-2 text-sm tabular-nums text-white/70">
              {index + 1} / {files.length}
            </p>
            <button type="button" onClick={() => setIndex(null)} aria-label="Close" className={button}>
              <X aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-2 sm:px-20"
            onPointerDown={(e) => (swipe.current = e.clientX)}
            onPointerUp={(e) => {
              const moved = e.clientX - (swipe.current ?? e.clientX);
              swipe.current = null;
              if (Math.abs(moved) > 50) go(moved < 0 ? 1 : -1);
            }}
          >
            <img
              key={photo.url}
              src={sized(photo.url, 2048)}
              alt={`Photo ${index + 1} from ${title}`}
              width={photo.width}
              height={photo.height}
              draggable={false}
              className="name-fade max-h-full w-auto max-w-full select-none object-contain"
            />
            {files.length > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`${button} absolute left-4 top-1/2 hidden -translate-y-1/2 sm:flex`}>
                  <ChevronLeft aria-hidden="true" className="h-7 w-7" />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`${button} absolute right-4 top-1/2 hidden -translate-y-1/2 sm:flex`}>
                  <ChevronRight aria-hidden="true" className="h-7 w-7" />
                </button>
              </>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:justify-center sm:px-5">
            {files.length > 1 && (
              <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`${button} sm:hidden`}>
                <ChevronLeft aria-hidden="true" className="h-7 w-7" />
              </button>
            )}
            {photo.downloadable &&
              (phone ? (
                <button type="button" onClick={save} className="rounded-full bg-white px-6 py-2.5 font-semibold text-ghie-navy">
                  Save photo
                </button>
              ) : (
                <a href={downloadUrl(photo.url, photo.name)} download={`${photo.name}.jpg`} className="rounded-full bg-white px-6 py-2.5 font-semibold text-ghie-navy transition-colors duration-200 hover:bg-ghie-cyan">
                  Download photo
                </a>
              ))}
            {files.length > 1 && (
              <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`${button} sm:hidden`}>
                <ChevronRight aria-hidden="true" className="h-7 w-7" />
              </button>
            )}
          </div>
          {error && (
            <p role="alert" className="px-5 pb-4 text-center text-sm text-white/80">
              {error}
            </p>
          )}
        </div>
      )}
    </dialog>
  );
}
