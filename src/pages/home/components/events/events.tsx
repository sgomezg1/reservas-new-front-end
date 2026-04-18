import { useEffect, useState } from "react";
import { roomsHomePageAction } from "../../actions/rooms-home-page.action";
import type { Sala } from "../../interfaces/public-sala.interface";
import { Event } from "./event";

export const Events = () => {
	const [rooms, setRooms] = useState<Sala[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	useEffect(() => {
		const loadRooms = async () => {
			try {
				const rooms = await roomsHomePageAction();
				const timeoutId = setTimeout(() => {
					setLoading(false);
				}, 500);
				setRooms(rooms);
				return () => clearTimeout(timeoutId);
			} catch (e) {
				setLoading(false);
				console.log(e);
			}
		};
		loadRooms();
	}, []);
	if (loading) return <h2>No hay salas disponibles en el momento</h2>;
	return (
		<>
			<div className="mx-auto py-20 grid w-full max-w-7xl gap-4 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-2">
				{rooms.map((room) => (
					<Event key={room.id_sala} room={room} />
				))}
			</div>
		</>
	);
};
