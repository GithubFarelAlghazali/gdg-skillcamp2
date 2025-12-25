const About = () => {
	return (
		<section className="max-w-screen py-24 flex justify-center gap-10">
			<div className="w-56 bg-white p-3 drop-shadow-2xl rotate-2 hover:rotate-0 transition-transform">
				<img src="image.png" alt="" className="w-full" />
			</div>
			<article className="w-1/3">
				<h2 className="text-4xl inline-block relative font-bold mb-4 after:bg-red-900 after:transition-all after:duration-150 after:absolute after:bottom-0 after:left-0 after:content-[''] after:h-[5px] after:w-0 hover:after:w-full">
					About me
				</h2>
				<p className="bg-red-900 text-white p-5 rounded-md">
					Undergraduate student at Telkom University Purwokerto - Bachelor Software Engineering. Have a strong understanding about web development, web proramming, graphic design, and cloud computing. Have a nice English communication
					skill proven by TOEIC by ETS. Adaptive learner and open to working in a team and new experiences.
				</p>
			</article>
		</section>
	);
};

export default About;
