import { Link } from "react-router-dom";
import { CorporateIcon } from "./CorporateIcon";

export default function Navbar() {
	return (
		<>
			<header className="my-4 w-full px-3 text-sm not-has-[nav]:hidden">
				<nav className="flex w-full items-center justify-between gap-4">
					<Link to="/" className="flex items-center gap-2.5">
						<CorporateIcon />
					</Link>

					<div className="flex items-center gap-4">
						<Link
							to=""
							className="inline-block rounded-sm border px-5 py-1.5 text-sm leading-normal">
							Salas
						</Link>
						<Link
							to=""
							className="inline-block rounded-sm border px-5 py-1.5 text-sm leading-normal">
							Mis Reservas
						</Link>
						<Link
							to=""
							className="inline-block rounded-sm border px-5 py-1.5 text-sm leading-normal">
							Nombre de usuario
						</Link>
						<Link
							to=""
							className="inline-block rounded-sm border px-5 py-1.5 text-sm leading-normal">
							Log in
						</Link>
						<Link
							to=""
							className="inline-block rounded-sm border px-5 py-1.5 text-sm leading-normal">
							Registrate
						</Link>
					</div>
				</nav>
			</header>
		</>
	);
}
