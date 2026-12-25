import NameLink from "./NameLink";
import NavLinks from "./NavLinks";
import SocialLinks from "./SocialLinks";

const MainHeader = () => {
	return (
		<header className="font-inter lg:short:py-10 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:min-h-fit lg:w-[48%] lg:flex-col lg:justify-between lg:gap-8 lg:py-24">
			<div className="short:gap-8 flex flex-col gap-16">
				<div className="flex flex-col">
					<h1 className="text-4xl font-bold text-white/80 lg:text-5xl">
						<NameLink />
					</h1>

					<p className="mt-3 text-xl text-white/80">Web Developer</p>

					<p className="mt-3 max-w-sm text-base text-pretty text-white/50">
						My focus is simple - write code that&apos;s clean, runs
						fast, and solves real problems without unnecessary
						complexity.
					</p>
				</div>

				<nav
					aria-label="Sections"
					className="hidden lg:block">
					<NavLinks variant="sidebar" />
				</nav>
			</div>

			<div className="mt-5 lg:mt-0">
				<SocialLinks />
			</div>
		</header>
	);
};

export default MainHeader;
