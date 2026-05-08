import Navbar from "@/components/Navbar";
import HomeLayout from "../home/layouts/home-layout";
import Footer from "../../components/Footer";
import { useParams } from "react-router";

export default function Sala() {
	const { sala } = useParams();
	return (
		<>
			<Navbar />
			<HomeLayout>
				<h1 className="text-3xl font-bold">NOMBRE SALA: {sala}</h1>
				<p>DESCRIPCION SALA</p>
			</HomeLayout>
			<Footer />
		</>
	);
}
