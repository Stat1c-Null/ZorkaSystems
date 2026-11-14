"use client";

import { useState, type FormEvent } from "react";
import { submitContact, type ContactMessage } from "@/lib/contact";

const TYPES = ["Website", "Web application", "Mobile app", "Bot", "Not sure yet"];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(data: ContactMessage): Errors {
  const errors: Errors = {};
  if (!data.name.trim()) errors.name = "Enter your name so we know who to reply to.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = "Enter an email address like name@company.com.";
  if (data.message.trim().length < 10)
    errors.message = "Describe the project in at least a sentence.";
  return errors;
}

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const data: ContactMessage = {
      name: String(fields.get("name") ?? ""),
      email: String(fields.get("email") ?? ""),
      projectType: String(fields.get("projectType") ?? ""),
      budget: String(fields.get("budget") ?? ""),
      message: String(fields.get("message") ?? ""),
    };
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState("sending");
    const result = await submitContact(data);
    setState(result.ok ? "sent" : "failed");
    if (result.ok) form.reset();
  };

  return (
    <form className="form panel" onSubmit={onSubmit} noValidate>
      <div className="form__row">
        <div className="field" data-invalid={Boolean(errors.name)}>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" autoComplete="name" aria-describedby={errors.name ? "name-error" : undefined} aria-invalid={Boolean(errors.name)} />
          {errors.name && (
            <span id="name-error" className="field__error">
              {errors.name}
            </span>
          )}
        </div>
        <div className="field" data-invalid={Boolean(errors.email)}>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" aria-describedby={errors.email ? "email-error" : undefined} aria-invalid={Boolean(errors.email)} />
          {errors.email && (
            <span id="email-error" className="field__error">
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="field">
        <fieldset>
          <legend>What do you need?</legend>
          <div className="chips">
            {TYPES.map((type, i) => (
              <label key={type} className="chip">
                <input type="radio" name="projectType" value={type} defaultChecked={i === TYPES.length - 1} />
                {type}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="field">
        <label htmlFor="budget">Budget or deadline (optional)</label>
        <input id="budget" name="budget" placeholder="For example: launch before March" />
      </div>

      <div className="field" data-invalid={Boolean(errors.message)}>
        <label htmlFor="message">About the project</label>
        <textarea id="message" name="message" placeholder="What are you building, and who is it for?" aria-describedby={errors.message ? "message-error" : undefined} aria-invalid={Boolean(errors.message)} />
        {errors.message && (
          <span id="message-error" className="field__error">
            {errors.message}
          </span>
        )}
      </div>

      <div>
        <button type="submit" className="btn btn--solid" disabled={state === "sending"}>
          {state === "sending" ? "Sending message" : "Send message"}
          <span className="btn__chev" aria-hidden="true" />
        </button>
      </div>

      <div role="status">
        {state === "sent" && (
          <div className="form__status">
            <strong>Demo mode: nothing was sent</strong>
            <span>
              The form passed validation, but it is not connected to a backend yet. Your message was
              not delivered or stored.
            </span>
          </div>
        )}
        {state === "failed" && (
          <div className="form__status">
            <strong>Message not sent</strong>
            <span>The connection failed. Check your network and send the message again.</span>
          </div>
        )}
      </div>
    </form>
  );
}
