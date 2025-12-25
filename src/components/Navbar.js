const Navbar = () => {
	return (
		<nav className="fixed top-2 left-2 right-2 p-5 z-20">
			<div className="flex gap-8 justify-end">
				<a href="#home">Home</a>
				<a href="#skills">Skills</a>
				<a href="#projects">Projects</a>
				<a href="#contact">Contact</a>
			</div>
		</nav>
	);
};

export default Navbar;
