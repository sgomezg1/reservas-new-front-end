import { Link } from "react-router-dom";
import { CorporateIcon } from "./CorporateIcon";

export default function Footer() {
	return (
		<>
			<section className="border-t border-border bg-muted/30">
				<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
					<div className="flex flex-col items-center text-center">
						<h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
							¿Listo para empezar a crear?
						</h2>
						<p className="mt-3 max-w-md text-muted-foreground">
							Únete a nuestra comunidad de músicos y reserva tu
							primera sesión hoy mismo.
						</p>
						<div className="mt-6 flex gap-3">
							<button className="w-auto py-2 px-4 bg-blue-600 text-white rounded-md">
								<Link to="">Crear cuenta gratis</Link>
							</button>
							<button className="w-auto py-2 px-4 border border-black rounded-md">
								<Link to="">Ver salas</Link>
							</button>
						</div>
					</div>
				</div>
			</section>
			<footer className="border-t border-b border-black border-opacity-10 py-4 text-center">
				<div className="flex flex-col items-center justify-between gap-4 sm:flex-row px-3">
					<div className="flex items-center gap-2">
						<CorporateIcon />
					</div>
					<p className="text-sm text-muted-foreground">
						© 2026 SoundRoom. Todos los derechos reservados.
					</p>
				</div>
			</footer>
		</>
	);
}
