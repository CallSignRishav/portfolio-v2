import { Dot } from "lucide-react";
import Reveal from "./MotionComps/Reveal";
import TagList from "./TagList";
import { Card, CardContent } from "./ui/card";

type PropsType = {
	title: string;
	items: string[];
};

const SkillCard = ({ title, items }: PropsType) => {
	return (
		<Reveal>
			<Card className="rounded-none border-none border-white/10 bg-slate-900/50 shadow-none shadow-gray-950/40 transition-colors duration-300 hover:bg-slate-800/50 hover:shadow-lg">
				<CardContent className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-0">
					<h3 className="flex items-center gap-2 text-slate-200 lg:w-2/5 lg:justify-center">
						<Dot
							aria-hidden="true"
							className="hidden lg:block"
						/>
						{title}
						<Dot
							aria-hidden="true"
							className="hidden lg:block"
						/>
					</h3>

					<TagList
						items={items}
						className="lg:block lg:w-3/5 lg:space-y-1.5 lg:pl-5"
						tagClassName="rounded-none border-0 bg-white/5 px-3 py-1.5 text-sm text-white/70 lg:w-full lg:bg-slate-900 lg:text-base lg:font-normal lg:text-white/50"
					/>
				</CardContent>
			</Card>
		</Reveal>
	);
};

export default SkillCard;
