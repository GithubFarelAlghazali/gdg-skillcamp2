import React from "react";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Techs from "@/components/Techs";
import Contact from "@/components/Contact";
import About from "@/components/About";
import Projects from "@/components/Projects";

const Home = () => {
	return (
		<main className="bg-slate-200 w-screen text-gray-900 relative">
			<Navbar></Navbar>
			<Header></Header>
			<About></About>
			<Techs></Techs>
			<Projects></Projects>
			<Contact></Contact>
		</main>
	);
};

export default Home;
