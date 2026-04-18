import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Sala from "./pages/sala/Sala";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/:sala" element={<Sala />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
