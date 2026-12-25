"use client";

import { activeIdAtom } from "@/lib/atoms";
import { cn } from "@/lib/utils";
import { useAtomValue } from "jotai";
import { motion } from "motion/react";

const links = [
	{ id: "about", label: "About" },
	{ id: "experience", label: "Experience" },
	// { id: "projects", label: "Projects" },
	{ id: "skills", label: "Skills" },
	{ id: "contact", label: "Contact" },
];

type PropsType = {
	variant: "sidebar" | "bar";
};

const NavLinks = ({ variant }: PropsType) => {
	const activeId = useAtomValue(activeIdAtom) || "about";

	return (
		<motion.ul
			layoutRoot
			className={cn(
				"flex uppercase",
				variant === "sidebar"
					? "flex-col items-start gap-3"
					: "mx-auto max-w-md justify-between text-xs font-medium",
			)}>
			{links.map(({ id, label }) => {
				const isActive = activeId === id;

				return (
					<li key={id}>
						<a
							href={`#${id}`}
							aria-current={isActive ? "location" : undefined}
							className={cn(
								"relative flex min-h-11 items-center transition-colors duration-300 hover:text-white",
								variant === "sidebar" ? "px-6" : "px-2.5",
								isActive ? "text-white" : "text-white/60",
							)}>
							{isActive && (
								<motion.span
									layoutId={`active-section-${variant}`}
									transition={{
										type: "spring",
										visualDuration: 0.3,
										bounce: 0.15,
									}}
									className="absolute inset-0 bg-slate-700/60 shadow-md shadow-white/10"
								/>
							)}
							<span className="relative">{label}</span>
						</a>
					</li>
				);
			})}
		</motion.ul>
	);
};

export default NavLinks;
