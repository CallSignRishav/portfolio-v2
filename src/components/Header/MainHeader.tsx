import * as motion from "motion/react-client";
import NameLink from "./NameLink";
import NavLinks from "./NavLinks";
import SocialLinks from "./SocialLinks";

const entrance = (delay: number) => ({
	initial: { opacity: 0, y: 12 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.3, delay, ease: "easeOut" as const },
});

const MainHeader = () => {
	return (
		<header className="font-inter lg:short:py-10 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:min-h-fit lg:w-[48%] lg:flex-col lg:justify-between lg:gap-8 lg:py-24">
			<div className="short:gap-8 flex flex-col gap-16">
				<div className="flex flex-col">
					<motion.h1
						{...entrance(0)}
						className="text-4xl font-bold text-white/80 lg:text-5xl">
						<NameLink />
					</motion.h1>

					<motion.p
						{...entrance(0.06)}
						className="mt-3 text-xl text-white/80">
						Web Developer
					</motion.p>

					<motion.p
						{...entrance(0.12)}
						className="mt-3 max-w-sm text-base text-pretty text-white/50">
						My focus is simple — write code that&apos;s clean,{" "}
						<br className="hidden lg:block" />
						runs fast, and solves real problems without{" "}
						<br className="hidden lg:block" />
						unnecessary complexity.
					</motion.p>
				</div>

				<nav
					aria-label="Sections"
					className="-mt-2.5 hidden lg:block">
					<NavLinks variant="sidebar" />
				</nav>
			</div>

			<motion.div
				{...entrance(0.18)}
				className="mt-5 lg:mt-0 lg:-mb-2.5">
				<SocialLinks />
			</motion.div>
		</header>
	);
};

export default MainHeader;
