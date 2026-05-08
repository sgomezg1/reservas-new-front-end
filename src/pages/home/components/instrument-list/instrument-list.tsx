import type { EquiposSala } from "../../interfaces/public-sala.interface";

interface instrumentListProps {
	instruments: EquiposSala[];
}

export default function InstrumentList({ instruments }: instrumentListProps) {
	return (
		<>
			<h5 className="mb-3 text-lg font-medium">Equipos disponibles:</h5>
			<div className="flex flex-row gap-2">
				{instruments.map((instrument) => (
					<p
						className="w-auto rounded-md px-2 py-1 text-sm border hover:bg-blue-600 hover:text-white transition-colors duration-300"
						key={instrument.id_equipos_sala}>
						{instrument.nom_equipo}
					</p>
				))}
			</div>
		</>
	);
}
