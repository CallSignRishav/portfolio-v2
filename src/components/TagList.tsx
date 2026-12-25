"use client";

import { cn } from "@/lib/utils";
import { motion, stagger, Variants } from "motion/react";
import { Badge } from "./ui/badge";

type PropsType = {
	items: string[];
	className?: string;
	tagClassName?: string;
};

const listVariants: Variants = {
	hidden: {},
	visible: { transition: { delayChildren: stagger(0.03) } },
};

const tagVariants: Variants = {
	hidden: { opacity: 0, y: 6 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};

const TagList = ({ items, className, tagClassName }: PropsType) => {
	return (
		<motion.ul
			variants={listVariants}
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, amount: 0.3 }}
			className={cn("flex flex-wrap gap-2", className)}>
			{items.map((item) => {
				return (
					<motion.li
						key={item}
						className="flex"
						variants={tagVariants}>
						<Badge
							variant={"outline"}
							className={cn("text-white", tagClassName)}>
							{item}
						</Badge>
					</motion.li>
				);
			})}
		</motion.ul>
	);
};

export default TagList;
