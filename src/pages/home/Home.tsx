import Navbar from "@/components/Navbar";
import HomeLayout from "./layouts/home-layout";
import Footer from "@/components/Footer";
import { Music, Shield, Users } from "lucide-react";
import { Events } from "./components/events/events";

export default function Home() {
	const stats = [
		{ icon: Music, label: "Salas disponibles", value: "6" },
		{
			icon: Users,
			label: "Músicos activos",
			value: "500+",
		},
		{
			icon: Shield,
			label: "Equipos seguros",
			value: "100%",
		},
	];
	return (
		<>
			<Navbar />
			<HomeLayout>
				<div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
					<div className="max-w-3xl">
						<h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
							<span className="text-balance text-blue-600">
								Encuentra tu espacio
							</span>
							<br />
							<span className="text-primary">
								para crear música
							</span>
						</h1>
						<p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
							Salas de ensayo profesionales equipadas con todo lo
							que necesitas. Reserva en segundos, ensaya cuando
							quieras.
						</p>
					</div>
				</div>
				<div className="mt-20 grid grid-cols-3 gap-6 sm:grid-cols-3">
					{stats.map((stat) => (
						<div
							key={stat.label}
							className="flex flex-col gap-x-2 gap-y-1">
							<div className="flex items-center gap-2">
								<stat.icon className="h-7 w-7 rounded-lg border border-muted p-1 text-blue-600" />
								<span className="text-xl font-bold text-blue-600">
									{stat.value}
								</span>
							</div>
							<span className="text-md">{stat.label}</span>
						</div>
					))}
				</div>
				<Events />
			</HomeLayout>
			<Footer />
		</>
	);
}
