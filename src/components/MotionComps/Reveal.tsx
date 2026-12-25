"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";

const Reveal = ({ children }: { children: ReactNode }) => {
	return (
		<motion.div
			initial={{ opacity: 0, y: 16 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.15 }}
			transition={{ duration: 0.3, ease: "easeOut" }}>
			{children}
		</motion.div>
	);
};

export default Reveal;
