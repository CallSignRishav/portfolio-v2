import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

type PropsType = {
	title: string;
	items: string[];
};

const SkillCard = ({ title, items }: PropsType) => {
	return (
		<Card className="rounded-none border-none border-white/10 bg-slate-900/50 shadow-none shadow-gray-950/40 transition-colors duration-300 hover:bg-slate-800/50 hover:shadow-lg">
			<CardContent className="flex flex-col gap-4 lg:flex-row lg:items-center">
				<h3 className="text-slate-200 lg:w-2/5">{title}</h3>

				<ul className="flex flex-wrap gap-2 lg:w-3/5">
					{items.map((item) => {
						return (
							<li key={item}>
								<Badge
									variant={"outline"}
									className="rounded-none border-transparent bg-white/5 px-3 py-1.5 text-sm text-white/70">
									{item}
								</Badge>
							</li>
						);
					})}
				</ul>
			</CardContent>
		</Card>
	);
};

export default SkillCard;
