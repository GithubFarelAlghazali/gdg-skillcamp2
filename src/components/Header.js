import { Bebas_Neue } from "next/font/google";
const bebas = Bebas_Neue({
	subsets: ["latin"],
	weight: ["400"],
});

const Header = () => {
	return (
		<header className="w-screen h-screen p-10 flex justify-center items-center text-gray-900 flex-col " id="home">
			<div className="w-fit flex flex-col">
				<span className="self-start pl-1 font-semibold text-2xl">Hi, iam</span>
				<h1 className={bebas.className + " text-9xl"}>
					M. <span className="text-red-900">Farel</span> Alghazali
				</h1>
				<p className="font-bold self-end text-2xl">Frontend Web Developer</p>
			</div>
		</header>
	);
};

export default Header;
