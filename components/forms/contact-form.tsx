"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { HeartPulseLoader } from "../ui/heart-pulse-loader";
import { toast } from "sonner";

export function ContactForm() {
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [consent, setConsent] = useState(false);
	const [consentError, setConsentError] = useState(false);
	const [values, setValues] = useState({
		name: "",
		email: "",
		phone: "",
		message: "",
	});

	const submit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!consent) {
			setConsentError(true);
			document.getElementById("contact-consent")?.focus();
			return;
		}
		setLoading(true);
		setError(null);
		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ ...values, consent }),
			});
			const body = await res.json().catch(() => ({}));
			if (!res.ok) {
				const err = body.error || "Something went wrong. Please try again.";
				setError(err);
				toast.error(err);
				return;
			}
			setValues({ name: "", email: "", phone: "", message: "" });
			setConsent(false);
			toast.success("Message sent successfully!");
		} catch {
			const err = "Something went wrong. Please try again.";
			setError(err);
			toast.error(err);
		} finally {
			setLoading(false);
		}
	};

	return (
		<form
			onSubmit={submit}
			className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-soft text-foreground"
		>
			<div className="grid md:grid-cols-2 gap-4">
				<div>
					<label className="text-sm text-muted-foreground">Full name</label>
					<Input
						required
						value={values.name}
						onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
						placeholder="Jane Doe"
					/>
				</div>
				<div>
					<label className="text-sm text-muted-foreground">Email</label>
					<Input
						required
						type="email"
						value={values.email}
						onChange={(e) =>
							setValues((v) => ({ ...v, email: e.target.value }))
						}
						placeholder="jane@email.com"
					/>
				</div>
			</div>
			<div>
				<label className="text-sm text-muted-foreground">Phone</label>
				<Input
					value={values.phone}
					onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
					placeholder="+263..."
				/>
			</div>
			<div>
				<label className="text-sm text-muted-foreground">Message</label>
				<Textarea
					required
					value={values.message}
					onChange={(e) =>
						setValues((v) => ({ ...v, message: e.target.value }))
					}
					placeholder="How can we help?"
					rows={4}
				/>
			</div>
			<div>
				<div className="flex items-start gap-3">
					<input
						id="contact-consent"
						type="checkbox"
						checked={consent}
						onChange={(e) => {
							setConsent(e.target.checked);
							if (e.target.checked) setConsentError(false);
						}}
						aria-invalid={consentError}
						aria-describedby={consentError ? "contact-consent-error" : undefined}
						className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-border accent-[color:var(--brand-blue)] dark:accent-[#42d9c8]"
					/>
					<label
						htmlFor="contact-consent"
						className="cursor-pointer text-sm leading-snug text-muted-foreground"
					>
						I agree that Access Health may use the details in this form to
						respond to my enquiry, as described in the{" "}
						<Link
							href="/privacy"
							target="_blank"
							className="text-[color:var(--brand-blue)] underline underline-offset-2 hover:no-underline dark:text-[#42d9c8]"
						>
							Privacy Notice
						</Link>
						.
					</label>
				</div>
				{consentError && (
					<p
						id="contact-consent-error"
						role="alert"
						className="mt-2 pl-7 text-sm font-medium text-destructive"
					>
						Please tick the box to continue
					</p>
				)}
			</div>
			{error && (
				<p className="sr-only" role="alert">
					{error}
				</p>
			)}
			<Button
				type="submit"
				disabled={loading}
				className="w-full bg-[color:var(--brand-red)] text-white hover:bg-[color:var(--brand-red)]/90"
			>
				{loading ? (
					<>
						<HeartPulseLoader aria-hidden="true" />
						<span className="sr-only">Sending...</span>
					</>
				) : (
					"Send message"
				)}
			</Button>
			<p className="text-xs text-muted-foreground">
				Please don&apos;t include detailed medical information here. We&apos;ll
				discuss it with you directly.
			</p>
		</form>
	);
}
