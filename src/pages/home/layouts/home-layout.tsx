import type { PropsWithChildren } from "react";

export default function HomeLayout({ children }: PropsWithChildren) {
	return (
		<>
			<main className="mx-auto max-w-6xl transition-opacity duration-750 starting:opacity-0 px-4 py-8">
				{children}
			</main>
		</>
	);
}
