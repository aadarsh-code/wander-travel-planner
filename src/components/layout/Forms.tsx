"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
export default function Forms({ contact = false }: { contact?: boolean }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<{ email: string; message: string }>({
    defaultValues: { email: "", message: "" },
    resolver: async (values, context, options) => {
      try {
        const { formResolver } = await import("@/lib/validate");
        return await formResolver(contact)(values, context, options);
      } catch {
        return {
          values: {},
          errors: {
            email: {
              type: "load",
              message:
                "Couldn’t load validation. Check your connection and retry.",
            },
          },
        };
      }
    },
  });
  const [done, set] = useState(false);
  return (
    <form
      className="signup"
      noValidate
      onChange={() => set(false)}
      onSubmit={handleSubmit(async () => {
        await new Promise((r) => requestAnimationFrame(r));
        set(true);
        reset();
      })}
    >
      {contact && (
        <label>
          Your message
          <textarea
            rows={5}
            {...register("message")}
            placeholder="Tell us what you’re planning…"
          />
        </label>
      )}
      <div className="row">
        <input
          type="email"
          aria-label="Email address"
          placeholder="Your email address"
          {...register("email")}
        />
        <button className="btn" disabled={isSubmitting}>
          {isSubmitting ? "Checking…" : contact ? "Send message" : "Subscribe"}{" "}
          <ArrowUpRight />
        </button>
      </div>
      {(errors.email || errors.message) && (
        <div role="alert">
          {errors.email?.message || errors.message?.message}
        </div>
      )}
      <small role="status">
        {done
          ? "Thank you! Demo complete. Nothing was sent or stored."
          : "Demo form · No emails are sent or stored."}
      </small>
    </form>
  );
}
