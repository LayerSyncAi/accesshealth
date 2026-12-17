import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
	title: "Privacy Notice",
	description:
		"How Access Health Medical Clinic collects, uses, protects and shares personal information under Zimbabwe\u2019s Cyber and Data Protection Act.",
	openGraph: {
		title: "Privacy Notice | Access Health Clinic",
		description:
			"How Access Health Medical Clinic collects, uses, protects and shares personal information.",
		url: "https://accesshealthcare.co.zw/privacy",
	},
};

const PDF_HREF = "/Access_Health_Privacy_Notice.pdf";

const linkClass =
	"text-[color:var(--brand-blue)] underline underline-offset-2 hover:no-underline dark:text-[#42d9c8]";

function Section({
	id,
	title,
	children,
}: {
	id: string;
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section aria-labelledby={id} className="mt-10 first:mt-0">
			<h2 id={id} className="text-xl md:text-2xl font-semibold tracking-tight">
				{title}
			</h2>
			<div className="mt-3 space-y-4 leading-relaxed text-muted-foreground">
				{children}
			</div>
		</section>
	);
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
	return (
		<li>
			<strong className="font-semibold text-foreground">{label}</strong>{" "}
			{children}
		</li>
	);
}

export default function PrivacyPage() {
	return (
		<section className="section">
			<div className="container">
				<article className="card mx-auto max-w-3xl p-6 md:p-10">
					<header className="border-b border-border pb-6">
						<p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
							Access Health Medical Clinic
						</p>
						<h1 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">
							Privacy Notice
						</h1>
						<p className="mt-2 text-sm text-muted-foreground">
							Effective date: 1 December 2026
						</p>
						<Button
							asChild
							className="btn-pill mt-6 bg-[color:var(--brand-blue)] text-white hover:bg-[color:var(--brand-blue)]/90 dark:bg-[#42d9c8] dark:text-black dark:hover:bg-[#42d9c8]/90"
						>
							<a href={PDF_HREF} target="_blank" rel="noopener noreferrer">
								<Download aria-hidden="true" />
								Download PDF
							</a>
						</Button>
					</header>

					<div className="mt-8">
						<Section id="about" title="1. About this notice">
							<p>
								Access Health Medical Clinic (&ldquo;Access Health&rdquo;,
								&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects the privacy of
								patients, healthcare professionals, visitors, payers and users
								of its website and online booking services. This notice
								describes our collection, use, protection and sharing of
								personal information under Zimbabwe&rsquo;s Cyber and Data
								Protection Act (CDPA), the Medical Services Act [Chapter 15:13]
								as amended, and other applicable laws.
							</p>
						</Section>

						<Section id="collect" title="2. Information we collect">
							<p>
								Depending on the service or interaction, the information we may
								collect includes:
							</p>
							<ul className="list-disc space-y-2 pl-6">
								<Item label="Identity and contact:">
									Name, date of birth, age, sex, identification or passport
									details where required, contact details, patient reference,
									emergency contact and parent/guardian details where
									applicable.
								</Item>
								<Item label="Clinical and healthcare records:">
									Relevant symptoms, medical and family history, conditions and
									diagnoses, examination findings, allergies, medicines,
									prescriptions, treatment and follow-up notes, referrals,
									vaccination and chronic-care information.
								</Item>
								<Item label="Consultations, procedures and investigations:">
									Appointment and clinician details; reproductive and
									pregnancy-related information where relevant; consent
									records; minor-procedure notes; ultrasound images and
									reports; laboratory test requests, specimens and results; and
									medical examination or certification records, as applicable.
								</Item>
								<Item label="Sensitive health information:">
									Information concerning physical or mental health, sexual and
									reproductive health, HIV or STI testing, and genetic or
									biometric information where lawfully required for a service.
								</Item>
								<Item label="Billing and payment:">
									Payer details, invoices, medical aid or insurance
									information, payment amounts, dates, receipts and transaction
									references, including information about third-party payers
									where needed. Payment-channel details are collected only to
									the extent relevant to methods actually offered.
								</Item>
								<Item label="Website and communications:">
									Appointment booking and enquiry submissions, name, telephone,
									email and messages; and, where technically collected, IP
									address, browser/device details, usage logs and cookies.
									Website booking may involve an external booking platform.
								</Item>
								<Item label="Premises security:">
									Images from CCTV, if cameras are operated at the clinic. Any
									such use should be signposted and limited to legitimate
									security purposes.
								</Item>
							</ul>
							<p>
								We seek to collect only information relevant and necessary for
								stated purposes. Some identification or clinical details are
								essential for safe care; without them, a requested service may
								not be possible.
							</p>
						</Section>

						<Section id="sources" title="3. Sources and purposes">
							<p>
								We obtain information from you directly, through appointment
								and enquiry forms, and where lawfully permitted from treating or
								referring clinicians, laboratories, insurers, guardians and
								other authorised sources. Health information obtained indirectly
								is subject to the CDPA&rsquo;s additional requirements.
							</p>
							<p>
								We use information to book and manage appointments; provide
								consultations, examinations, imaging, laboratory testing,
								procedures, prescriptions, referrals and follow-up care;
								maintain accurate patient records; administer payments; improve
								quality and patient safety; respond to requests; secure
								facilities and digital services; and fulfil applicable legal and
								public-health duties. Processing relies on consent where
								required or another legally permitted basis. Sensitive health
								data receives additional protection.
							</p>
						</Section>

						<Section id="sharing" title="4. Confidentiality and sharing">
							<p>
								Patient health information is confidential. We may share the
								minimum necessary information with treating or referring
								healthcare professionals, diagnostic and referral providers,
								medical aid or payment service providers, contracted
								technology/booking services, regulators and public authorities
								only where consent or another lawful authority permits or
								requires disclosure. The Medical Services Act permits certain
								healthcare-provider disclosures in patients&rsquo; interests and
								provides specific confidentiality safeguards. A person who pays
								for care does not thereby gain access to the patient&rsquo;s
								medical information.
							</p>
							<p>
								We do not sell patient information. Research or teaching
								involving identifiable patient records is subject to applicable
								consent and legal requirements.
							</p>
						</Section>

						<Section
							id="security"
							title="5. Security, retention and cross-border transfers"
						>
							<p>
								We apply reasonable physical, technical and organisational
								safeguards against unauthorised access, copying, alteration,
								disclosure, destruction or loss, and limit access to authorised
								personnel and providers. Information is kept for as long as
								necessary for care, legal/professional recordkeeping and other
								legitimate purposes, then securely disposed of or anonymised
								where appropriate.
							</p>
							<p>
								If an authorised service involves transfer of personal
								information outside Zimbabwe, we apply the requirements of
								sections 28 and 29 of the CDPA. External booking and
								service-provider arrangements must be assessed for any such
								transfer.
							</p>
						</Section>

						<Section id="rights" title="6. Your rights and medical records">
							<p>
								Subject to applicable law, you may be informed about processing;
								request access to personal information and medical records held
								about you; object to processing; seek correction or deletion of
								false or misleading information; withdraw consent where the
								processing relies on consent; object to direct marketing without
								charge; and complain to the Data Protection Authority. Certain
								solely automated decisions are also restricted by law. The CDPA
								does not expressly grant a right to data portability.
							</p>
							<p>
								We verify the identity and authority of anyone requesting
								medical records. Access may be restricted only on a lawful and
								justifiable basis. Access to information does not require the
								clinic to surrender its original records, which it must
								preserve securely.
							</p>
						</Section>

						<Section id="breaches" title="7. Data breaches">
							<p>
								We investigate and address personal-data breaches. Under S.I.
								155 of 2024, the Data Protection Authority must be notified
								within 24 hours of awareness of a personal-data breach; affected
								individuals must be informed within 72 hours where the breach is
								likely to pose a high risk to their rights and freedoms.
							</p>
						</Section>

						<Section id="contact" title="8. Contact, complaints and updates">
							<p>
								Access Health Medical Clinic | Shop 22 Mini Mall, Hogerty Hill
								Centre, William Powlett Drive, Harare, Zimbabwe
							</p>
							<p>
								Telephone:{" "}
								<a href="tel:+263783458985" className={linkClass}>
									+263 (0) 78 345 8985
								</a>{" "}
								| Email:{" "}
								<a
									href="mailto:accesshealthclinics@gmail.com"
									className={`${linkClass} break-all`}
								>
									accesshealthclinics@gmail.com
								</a>
							</p>
							<p>
								Data Protection Officer: Tinashe Zanga,{" "}
								<a
									href="mailto:tinashezanga@gmail.com"
									className={`${linkClass} break-all`}
								>
									tinashezanga@gmail.com
								</a>
							</p>
							<p>
								You may submit privacy requests or concerns using these contact
								details. Complaints may also be lodged with the Postal and
								Telecommunications Regulatory Authority of Zimbabwe (POTRAZ),
								the designated Data Protection Authority. We may revise this
								notice when our activities or legal obligations change; the
								current version will be available on request or through our
								website.
							</p>
						</Section>
					</div>
				</article>
			</div>
		</section>
	);
}
