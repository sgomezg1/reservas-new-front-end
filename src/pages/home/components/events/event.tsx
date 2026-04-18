import { Link } from "react-router-dom";
import type { Sala } from "../../interfaces/public-sala.interface";
import InstrumentList from "../instrument-list/instrumentList";

interface EventsProps {
	room: Sala;
}

export const Event = ({ room }: EventsProps) => {
	return (
		<div className="container transform cursor-pointer overflow-hidden rounded-md border">
			<Link to={`/sala/${room.slug}`}>
				<div className="flex flex-col items-center justify-center p-4 border-b w-full">
					<img
						src={room.foto_sala}
						alt={room.nom_sala}
						className=" max-w-xs w-full"
					/>
				</div>
				<div className="px-4 py-2">
					<h3 className="text-2xl font-bold text-blue-600">
						{room.nom_sala}
					</h3>
				</div>
				<div className="container px-4 py-2">
					<InstrumentList instruments={room.equipos_sala} />
				</div>
				<button className="cursor-pointer w-full bg-blue-600 text-white mt-4 font-bold py-2 px-4">
					Reserva ahora
				</button>
			</Link>
		</div>
	);
};
