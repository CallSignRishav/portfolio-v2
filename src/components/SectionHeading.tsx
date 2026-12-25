const SectionHeading = ({ children }: { children: string }) => {
	return (
		<div className="bg-slate-900/75 px-6 py-5 backdrop-blur">
			<h2 className="text-sm font-bold tracking-[.4rem] text-slate-200 uppercase lg:text-lg">
				{children}
			</h2>
		</div>
	);
};

export default SectionHeading;
