"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { services, site } from "@/lib/site";

const field = "w-full border-2 border-border bg-background px-4 py-3 outline-none focus:border-primary";
const buttonBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

const ALLOWED = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILES = 5;
const MAX_BYTES = 5 * 1024 * 1024;

function checkPhotos(files: File[]) {
  if (files.length > MAX_FILES) throw new Error("Please choose up to 5 photos.");
  for (const f of files) {
    if (!ALLOWED.includes(f.type)) throw new Error("Please use JPG, PNG or WebP photos.");
    if (f.size === 0 || f.size > MAX_BYTES) throw new Error("Each photo must be between 1 byte and 5MB.");
  }
}

function PhotoPicker({ files, onChange, disabled }: { files: File[]; onChange: (f: File[]) => void; disabled: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const previews = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files]);

  useEffect(() => () => previews.forEach((u) => URL.revokeObjectURL(u)), [previews]);

  return (
    <div className="space-y-2">
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="sr-only"
        aria-label="Upload job photos"
        disabled={disabled}
        onChange={(e) => {
          const picked = Array.from(e.currentTarget.files ?? []);
          e.currentTarget.value = "";
          try {
            const next = [...files, ...picked];
            checkPhotos(next);
            onChange(next);
            setError("");
          } catch (err) {
            setError(err instanceof Error ? err.message : "Could not add these photos.");
          }
        }}
      />
      <button
        type="button"
        className={`${buttonBase} bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 w-full border-2 border-primary`}
        disabled={disabled || files.length >= MAX_FILES}
        onClick={() => input.current?.click()}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-image-plus" aria-hidden="true">
          <path d="M16 5h6" />
          <path d="M19 2v6" />
          <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          <circle cx="9" cy="9" r="2" />
        </svg>{" "}
        Add photos (optional)
      </button>
      <p className="text-sm text-muted-foreground">Up to 5 photos · JPG, PNG or WebP · 5MB each</p>
      {files.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="relative h-16 w-16 border border-border">
              {previews[i] && <img src={previews[i]} alt={`Selected job photo ${i + 1}`} className="h-full w-full object-cover" />}
              <button
                type="button"
                className={`${buttonBase} bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 absolute right-0 top-0 h-6 w-6 rounded-none`}
                disabled={disabled}
                aria-label={`Remove photo ${i + 1}`}
                title={`Remove ${f.name}`}
                onClick={() => {
                  onChange(files.filter((_, j) => j !== i));
                  setError("");
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p role="alert" className="text-sm font-semibold text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Shrinks a photo to at most 1600px on its longest side so that five photos stay well
 * under the 4.5MB request limit of serverless hosting.
 */
async function shrinkPhoto(file: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

/** Opens the visitor's email app with the quote details, used when no email service is configured. */
function mailtoFallback(data: FormData) {
  const lines = [
    `Name: ${data.get("name") ?? ""}`,
    `Phone: ${data.get("phone") ?? ""}`,
    `Email: ${data.get("email") ?? ""}`,
    `Postcode: ${data.get("postcode") ?? ""}`,
    `Service: ${data.get("service") ?? ""}`,
    "",
    `${data.get("message") ?? ""}`,
  ];
  const href = `mailto:${site.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(lines.join("\n"))}`;
  window.location.href = href;
}

export default function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    try {
      checkPhotos(files);
    } catch {
      setError("Please check your details and photos before sending.");
      return;
    }
    setError("");
    data.set("page", window.location.pathname);
    setPending(true);
    try {
      for (const photo of await Promise.all(files.map(shrinkPhoto))) data.append("photos", photo);
      const res = await fetch("/api/quote", { method: "POST", body: data });
      if (res.status === 503) {
        mailtoFallback(data);
        setSent(true);
        return;
      }
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? `Sorry, that didn't send. Please try again or call ${site.phone}.`);
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : `Sorry, that didn't send. Please try again or call ${site.phone}.`);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className={`border-4 border-primary bg-card shadow-block ${compact ? "p-6" : "p-8 md:p-10"}`}>
      {sent ? (
        <div className="py-16 text-center">
          <h2 className="text-5xl text-primary">Message received!</h2>
          <p className="mt-4 text-lg text-muted-foreground">Thanks — we&apos;ll be in touch shortly with your quote.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className={compact ? "space-y-3" : "space-y-5"}>
          <h2 className={compact ? "text-3xl" : "text-4xl"}>Request a free quote</h2>
          <div className={`grid sm:grid-cols-2 ${compact ? "gap-3" : "gap-5"}`}>
            <input required name="name" aria-label="Your name" placeholder="Your name" maxLength={120} className={field} />
            <input required name="phone" aria-label="Phone number" type="tel" placeholder="Phone number" minLength={5} maxLength={40} className={field} />
            <input required name="email" aria-label="Email address" type="email" placeholder="Email address" maxLength={200} className={field} />
            <input name="postcode" aria-label="Postcode" placeholder="Postcode (optional)" maxLength={20} className={field} />
          </div>
          <select name="service" aria-label="Service" defaultValue="" className={field}>
            <option value="">What needs cleaning? (optional)</option>
            {services.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
            <option>Something else</option>
          </select>
          <textarea name="message" aria-label="Job details" maxLength={3000} rows={4} placeholder="Tell us about the job... (optional)" className={field} />
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <PhotoPicker files={files} onChange={setFiles} disabled={pending} />
          {error && (
            <p role="alert" className="font-semibold text-destructive">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center justify-center gap-2 font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow px-4 h-auto w-full whitespace-normal rounded-none bg-accent py-4 font-display text-2xl uppercase text-accent-foreground shadow-block-blue transition-transform hover:-translate-y-0.5 hover:bg-accent"
          >
            {pending ? "Sending..." : "Send my quote request"}
          </button>
          <p className="text-center text-sm text-muted-foreground">No obligation. We&apos;ll only use your details to send your quote.</p>
        </form>
      )}
    </div>
  );
}
