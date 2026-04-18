/* interface SalaProps {
	sala: string;
} */

import Navbar from "@/components/Navbar";
import HomeLayout from "../home/layouts/home-layout";
import Footer from "../../components/Footer";

export default function Sala(/* { sala }: SalaProps */) {
	return (
		<>
			<Navbar />
			<HomeLayout>
				<h1 className="text-3xl font-bold">NOMBRE SALA:</h1>
				<p>DESCRIPCION SALA</p>
			</HomeLayout>
			<Footer />
		</>
	);
}
