import { roomsPublicApi } from "../api/rooms-public.api";
import type { Sala, SalasPublic } from "../interfaces/public-sala.interface";
import { salaImage } from "../utils/home.utils";

export const roomsHomePageAction = async (): Promise<Sala[]> => {
	const response = await roomsPublicApi<SalasPublic>("/home");
	return response.data.salas.data.map((sala) => ({
		id_sala: sala.id_sala,
		nom_sala: sala.nom_sala,
		foto_sala: salaImage(sala.foto_sala),
		precio_sala: sala.precio_sala,
		equipos_sala: sala.equipos_sala,
		slug: sala.slug,
	}));
};
