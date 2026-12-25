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
								variant === "sidebar"
									? "bg-slate-900/50 px-6 text-white backdrop-blur-sm"
									: "px-2.5",
								variant === "bar" &&
									(isActive ? "text-white" : "text-white/60"),
							)}>
							{isActive && (
								<motion.span
									layoutId={`active-section-${variant}`}
									transition={{
										type: "spring",
										visualDuration: 0.3,
										bounce: 0.15,
									}}
									className={cn(
										"absolute inset-0 shadow-md shadow-white/10",
										variant === "bar" && "bg-slate-700/60",
									)}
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
