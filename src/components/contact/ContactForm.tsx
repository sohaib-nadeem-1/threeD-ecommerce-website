"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { SelectField, TextField } from "@/components/ui/Field";
import { isEmail } from "@/lib/validation";

const topics = ["A product question", "An order", "Repairs and parts", "Press", "Something else"];
const empty = { name: "", email: "", topic: topics[0], message: "" };
type Values = typeof empty;

function validate(values: Values) {
  const errors: Partial<Values> = {};
  if (values.name.trim().length < 2) errors.name = "Enter your name.";
  if (!isEmail(values.email)) errors.email = "Enter an email like name@example.com.";
  if (values.message.trim().length < 10) errors.message = "Write at least 10 characters.";
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [done, setDone] = useState(false);

  const change = (key: keyof Values) => (event: { target: { value: string } }) => {
    setValues((old) => ({ ...old, [key]: event.target.value }));
    setErrors((old) => ({ ...old, [key]: undefined }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) document.getElementById(`contact-${first}`)?.focus();
    else setDone(true);
  };

  if (done) {
    return (
      <div role="status" className="flex flex-col items-start gap-5 border-t border-white/15 pt-10">
        <h2 className="type-title text-3xl md:text-5xl">Form checked, nothing sent</h2>
        <p className="max-w-md text-silver">
          Everything you filled in is valid. This demo store has no server, so your message stayed on this page.
        </p>
        <Button variant="outline" onClick={() => { setValues(empty); setDone(false); }}>
          Write another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-wrap gap-5 border-t border-white/15 pt-10">
      <TextField id="contact-name" label="Name" autoComplete="name" value={values.name} error={errors.name} onChange={change("name")} className="w-full sm:w-[calc(50%-0.625rem)]" />
      <TextField id="contact-email" label="Email" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={change("email")} className="w-full sm:w-[calc(50%-0.625rem)]" />
      <SelectField id="contact-topic" label="What is it about?" value={values.topic} onChange={change("topic")} className="w-full">
        {topics.map((topic) => <option key={topic}>{topic}</option>)}
      </SelectField>
      <div className="flex w-full flex-col gap-2">
        <label htmlFor="contact-message" className="text-sm font-medium text-silver">Message</label>
        <textarea
          id="contact-message"
          rows={6}
          value={values.message}
          onChange={change("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`rounded-[3px] border bg-graphite p-4 text-white hover:border-white/35 focus:border-volt focus:outline-none ${errors.message ? "border-alert" : "border-white/15"}`}
        />
        {errors.message && <p id="contact-message-error" className="text-sm text-alert">{errors.message}</p>}
      </div>
      <Button type="submit" size="lg">Send message</Button>
    </form>
  );
}
