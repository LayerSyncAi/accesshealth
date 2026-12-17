import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
	title: "Privacy & Confidentiality",
	description:
		"Access Health respects patient privacy and handles personal information confidentially. Contact our Data Protection Officer or download our Privacy Notice.",
	openGraph: {
		title: "Privacy & Confidentiality | Access Health Clinic",
		description:
			"Access Health respects patient privacy and handles personal information confidentially.",
		url: "https://accesshealthcare.co.zw/privacy",
	},
};

const PDF_HREF = "/Access_Health_Privacy_Notice.pdf";
const DPO = { name: "Tinashe Zanga", email: "tinashezanga@gmail.com" };

function ShieldInfoIcon({ className }: { className?: string }) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className={className}
		>
			<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
			<path d="M12 16v-4" />
			<path d="M12 8h.01" />
		</svg>
	);
}

export default function PrivacyPage() {
	return (
		<section className="section">
			<div className="container">
				<div className="mx-auto max-w-2xl">
					<h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
						Privacy &amp; Confidentiality
					</h1>
					<p className="mt-4 text-lg leading-relaxed text-muted-foreground">
						We respect patient privacy and handle personal information
						confidentially. Details of personal data processing and privacy
						enquiries are available in our Privacy Notice.
					</p>

					<div className="card mt-8 p-6 md:p-8">
						<div className="flex items-center gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[color:var(--brand-blue)]/10 text-[color:var(--brand-blue)] dark:bg-[#42d9c8]/15 dark:text-[#42d9c8]">
								<ShieldInfoIcon className="h-6 w-6" />
							</div>
							<p className="font-semibold text-[color:var(--brand-blue)] dark:text-[#42d9c8]">
								Data Protection Officer
							</p>
						</div>
						<p className="mt-5 text-xl font-medium">{DPO.name}</p>
						<a
							href={`mailto:${DPO.email}`}
							className="mt-2 inline-block break-all font-semibold text-[color:var(--brand-blue)] hover:underline dark:text-[#42d9c8]"
						>
							{DPO.email}
						</a>
					</div>

					<Button
						asChild
						size="lg"
						className="mt-8 h-12 rounded-xl px-6 text-base font-semibold shadow-lg bg-[color:var(--brand-blue)] text-white hover:bg-[color:var(--brand-blue)]/90 dark:bg-[#42d9c8] dark:text-black dark:hover:bg-[#42d9c8]/90"
					>
						<a href={PDF_HREF} target="_blank" rel="noopener noreferrer">
							<Download aria-hidden="true" />
							Privacy Notice (PDF)
						</a>
					</Button>
				</div>
			</div>
		</section>
	);
}
