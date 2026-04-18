import { Music } from "lucide-react";

export const CorporateIcon = () => {
	return (
		<>
			<div className="h-9 w-9 rounded-lg bg-blue-600 text-white flex items-center justify-center">
				<Music className="h-4.5 w-4.5 text-primary-foreground" />
			</div>
			<span className="text-lg font-bold tracking-tight">SoundRoom</span>
		</>
	);
};
