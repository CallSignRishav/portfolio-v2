"use client";

import { activeIdAtom } from "@/lib/atoms";
import { experiences, techSkills } from "@/lib/informations";
import { useSetAtom } from "jotai";
import { useEffect } from "react";
import ContactForm from "./ContactForm";
import ExperienceCard from "./ExperienceCard";
import Reveal from "./MotionComps/Reveal";
import SectionHeading from "./SectionHeading";
import SkillCard from "./SkillCard";
import { Card, CardContent } from "./ui/card";

const AllSections = () => {
	const setActiveId = useSetAtom(activeIdAtom);

	useEffect(() => {
		const sectionIds = [
			"about",
			"experience",
			"projects",
			"skills",
			"contact",
		];

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const sectionId = entry.target.id;

						setActiveId(sectionId);

						// console.log(sectionId);
					}
				});
			},
			{
				root: null,
				// A thin line 40% down the screen, so a section's height doesn't matter
				rootMargin: "-40% 0% -60% 0%",
			},
		);

		// Observe all sections
		sectionIds.forEach((id) => {
			const element = document.getElementById(id);
			if (element) {
				observer.observe(element);
			}
		});

		return () => observer.disconnect();
	}, [setActiveId]);

	return (
		<div className="font-inter lg:short:py-10 space-y-20 py-12 text-white/80 lg:space-y-28 lg:py-24">
			<section
				id="about"
				className="scroll-mt-20 space-y-5 lg:scroll-mt-0 lg:text-justify">
				<SectionHeading>About</SectionHeading>

				<p className="px-5 text-white/50">
					Hi, I&apos;m{" "}
					<span className="text-white">Rishav Mondal</span>, a
					full-stack web developer who found his way into coding
					through a slightly{" "}
					<span className="text-white">unconventional path</span>.
				</p>

				<p className="px-5 text-white/50">
					I <span className="text-white">graduated</span> with a
					degree in Arts and started my career working with Excel and
					Word in administrative roles. But something was missing.{" "}
					<span className="text-white">I wanted to build things</span>
					, not just manage data. So I took a leap, spent a year and a
					half{" "}
					<span className="text-white">
						teaching myself web development
					</span>{" "}
					from scratch. HTML, CSS, JavaScript, and everything that
					came after. It was intense, but I loved every minute of it.
					In Aug 2026, I{" "}
					<span className="text-white">
						enrolled in an online BCA
					</span>{" "}
					at{" "}
					<span className="text-white">
						Uttaranchal University, expected 2029,
					</span>{" "}
					to add{" "}
					<span className="text-white">
						formal computer science depth
					</span>{" "}
					to my real production experience.
				</p>

				<p className="px-5 text-white/50">
					That self-learning journey led to my first{" "}
					<span className="text-white">teaching role,</span> where I
					got to share HTML and CSS basics with new students. During
					that time, I also{" "}
					<span className="text-white">
						built my first real-world project
					</span>{" "}
					— a complete website for the institute. Seeing something I
					created actually being used by real people?{" "}
					<span className="text-white">
						That feeling stuck with me.
					</span>
				</p>

				<p className="px-5 text-white/50">
					Since Dec 2025, I&apos;ve been working as a full-stack
					developer with Avira Digital Studios on{" "}
					<span className="text-white">client projects</span>,
					building modern web applications with{" "}
					<span className="text-white">
						React, Next.js, TypeScript, Node.js.
					</span>{" "}
					I focus on{" "}
					<span className="text-white">
						writing clean, optimized code
					</span>{" "}
					that solves real problems without unnecessary complexity.
					Whether it&apos;s improving API response times through{" "}
					<span className="text-white">
						better database queries, fixing bugs{" "}
					</span>
					before they become issues, or handling both{" "}
					<span className="text-white">
						frontend and backend work,{" "}
					</span>
					I care about making things work well — not just making them
					work.
				</p>

				<p className="px-5 text-white/50">
					I&apos;m comfortable with the full development cycle — from{" "}
					<span className="text-white">
						designing database schemas
					</span>{" "}
					with{" "}
					<span className="text-white">Prisma and PostgreSQL</span>,
					to building responsive UIs with Tailwind CSS, to deploying{" "}
					<span className="text-white">
						production-ready applications.
					</span>{" "}
					My goal is simple: keep growing as a developer while
					building products that people actually want to use.
				</p>
			</section>

			<section
				className="scroll-mt-20 space-y-5 lg:scroll-mt-0 lg:space-y-10 lg:text-justify"
				id="experience">
				<SectionHeading>Experiences</SectionHeading>

				<div className="space-y-5 lg:space-y-8">
					{experiences.map((details, index) => {
						return (
							<ExperienceCard
								key={index}
								company={details.company}
								position={details.position}
								startDate={details.startDate}
								description={details.description}
								technologies={details.technologies}
							/>
						);
					})}
				</div>
			</section>

			{/* <section
				className="scroll-mt-20 space-y-5 lg:scroll-mt-0 lg:text-justify"
				id="projects">
				<SectionHeading>Projects</SectionHeading>

				{projects.map((project, index) => {
					return (
						<ProjectCard
							key={index}
							name={project.name}
							description={project.description}
							url={project.url}
							image={project.image}
							technologies={project.technologies}
						/>
					);
				})}
			</section> */}

			<section
				className="scroll-mt-20 space-y-5 lg:scroll-mt-0 lg:text-justify"
				id="skills">
				<SectionHeading>Skills</SectionHeading>

				{techSkills.map((skill, index) => {
					return (
						<SkillCard
							key={index}
							title={skill.title}
							items={skill.items}
						/>
					);
				})}
			</section>

			<section
				className="min-h-[80dvh] scroll-mt-20 space-y-5 lg:scroll-mt-0 lg:text-justify"
				id="contact">
				<SectionHeading>Contact</SectionHeading>

				<Reveal>
					<Card className="rounded-none border-none border-white/10 bg-slate-900/50 shadow-none shadow-gray-950/40 transition-colors duration-300 hover:bg-slate-800/50 hover:shadow-lg">
						<CardContent>
							<ContactForm />
						</CardContent>
					</Card>
				</Reveal>
			</section>
		</div>
	);
};

export default AllSections;
