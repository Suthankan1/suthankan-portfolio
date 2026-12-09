"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "../ui/Button";

const schema = z.object({ email: z.string().trim().email("Enter a valid email address.") });
type NewsletterValues = z.infer<typeof schema>;

export function NewsletterForm() {
  const emailId = useId();
  const feedbackId = useId();
  const [feedback, setFeedback] = useState<{ success: boolean; text: string } | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<NewsletterValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  async function subscribe(values: NewsletterValues) {
    setFeedback(null);
    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json() as { success?: boolean; message?: string; error?: string };
      if (!response.ok || !result.success) {
        setFeedback({ success: false, text: result.error ?? "Unable to subscribe right now. Please try again." });
        return;
      }
      reset();
      setFeedback({ success: true, text: result.message ?? "Subscription confirmed." });
    } catch {
      setFeedback({ success: false, text: "Unable to reach the newsletter service. Please try again." });
    }
  }

  const error = errors.email?.message;
  return (
    <form className="newsletter-form" noValidate onSubmit={handleSubmit(subscribe, () => setFeedback(null))}>
      <label htmlFor={emailId}>Email address</label>
      <div>
        <input id={emailId} type="email" autoComplete="email" placeholder="you@example.com"
          aria-invalid={Boolean(error)} aria-describedby={error || feedback ? feedbackId : undefined} {...register("email")} />
        <Button type="submit" isLoading={isSubmitting}>{isSubmitting ? "Subscribing…" : "Subscribe"}</Button>
      </div>
      {(error || feedback) && (
        <p id={feedbackId} role={feedback?.success ? "status" : "alert"}>{error ?? feedback?.text}</p>
      )}
    </form>
  );
}
