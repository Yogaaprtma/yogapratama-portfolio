"use client";

import { useActionState, useState } from "react";
import { sendContact } from "@/app/contact/actions";
import { ArrowIcon, CheckIcon } from "@/components/ui/Icons";
import type { ContactState } from "@/lib/validation";

const initial: ContactState = { status: "idle" };

const field =
  "mt-1.5 block min-h-11 w-full rounded-control border border-line bg-bg px-4 py-2.5 text-sm text-text placeholder:text-muted/70 transition-colors focus:border-accent-solid focus:outline-none focus:ring-2 focus:ring-accent-soft aria-[invalid=true]:border-red-600";

function ContactFormInner({ onReset }: { onReset: () => void }) {
  const [state, action, pending] = useActionState(sendContact, initial);
  const v = state.values ?? {};
  const e = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-center justify-center rounded-media border border-line bg-surface p-8 text-center shadow-card md:p-10"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-accent-soft text-accent">
          <CheckIcon width={22} height={22} />
        </span>
        <p className="mt-4 text-2xl font-bold tracking-tight">Message sent</p>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{state.message}</p>
        <button
          type="button"
          onClick={onReset}
          className="mt-6 inline-flex min-h-10 items-center justify-center rounded-full border border-line bg-bg px-5 py-2 text-sm font-semibold text-text transition-colors hover:border-accent-solid hover:text-accent"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      action={action}
      noValidate
      className="flex h-full flex-col rounded-media border border-line bg-surface p-5 shadow-card sm:p-6 md:p-8"
    >
      <div className="border-b border-line pb-5">
        <h3 className="text-lg font-bold tracking-tight">Send a Direct Message</h3>
        <p className="mt-1 text-sm text-muted">
          Have a project, collaboration, or engineering role in mind? Drop a note below.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            required
            minLength={2}
            maxLength={80}
            defaultValue={v.name}
            aria-invalid={e.name ? true : undefined}
            aria-describedby={e.name ? "name-error" : undefined}
            className={field}
          />
          {e.name && (
            <p id="name-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
              {e.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-semibold">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            defaultValue={v.email}
            aria-invalid={e.email ? true : undefined}
            aria-describedby={e.email ? "email-error" : undefined}
            className={field}
          />
          {e.email && (
            <p id="email-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
              {e.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <label htmlFor="message" className="text-sm font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Tell me about your project, timeline, or opportunity..."
          required
          minLength={10}
          maxLength={2000}
          defaultValue={v.message}
          aria-invalid={e.message ? true : undefined}
          aria-describedby={e.message ? "message-error" : undefined}
          className={`${field} min-h-[160px] flex-1 resize-y`}
        />
        {e.message && (
          <p id="message-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
            {e.message}
          </p>
        )}
      </div>

      {/* Honeypot: disembunyikan dari pengguna dan screen reader */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div aria-live="polite" className="mt-3">
        {state.status === "error" && state.message && (
          <p role="alert" className="text-sm text-red-700 dark:text-red-400">
            {state.message}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent-solid px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift disabled:opacity-60 sm:w-auto"
        >
          {pending ? "Sending..." : "Send message"}
          {!pending && <ArrowIcon />}
        </button>
        <p className="w-full text-center text-xs text-muted sm:w-auto sm:text-left">
          Typically replies within 24 hours
        </p>
      </div>
    </form>
  );
}

export function ContactForm() {
  const [formKey, setFormKey] = useState(0);
  return <ContactFormInner key={formKey} onReset={() => setFormKey((k) => k + 1)} />;
}
