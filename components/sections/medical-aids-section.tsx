import Image from "next/image";
import { MEDICAL_AIDS } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";

export function MedicalAidsSection() {
	return (
		<section className="section">
			<div className="container">
				<SectionHeading
					title="Medical Aid Societies We Accept"
					subtitle="We work with Zimbabwe's leading medical aid providers to make quality care more accessible."
				/>
				<div className="card overflow-hidden bg-white p-4 md:p-6">
					<Image
						src="/images/medical-aids/accepted-medical-aids.png"
						alt={`Accepted medical aid societies: ${MEDICAL_AIDS.join(", ")}`}
						width={1170}
						height={198}
						sizes="(max-width: 1280px) 100vw, 1200px"
						className="mx-auto h-auto w-full"
					/>
				</div>
				<ul className="mt-6 flex flex-wrap justify-center gap-2 text-sm text-muted-foreground">
					{MEDICAL_AIDS.map((name) => (
						<li key={name} className="rounded-full border px-3 py-1">
							{name}
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
