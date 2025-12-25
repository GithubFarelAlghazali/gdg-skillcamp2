import { FaGithub } from "react-icons/fa";
import { MdOutlineOpenInNew } from "react-icons/md";

const projects = [
	{
		name: "NgajiQuran",
		picture: "ngajiquran.png",
		github: "https://github.com/GithubFarelAlghazali/webquran-react",
		website: "https://ngajiquran.vercel.app/",
		description: "Quran with Indonesian translation and bookmark feature",
		tech: ["ReactJS", "Tailwind", "Vite"],
	},
	{
		name: "Irit App",
		picture: "irit-app.png",
		github: "https://github.com/GithubFarelAlghazali/irit-app",
		description: "Simple financial notes and tracker",
		tech: ["ReactJS", "NextJS", "TailwindCSS", "Firebase", "NextAuth"],
	},
	{
		name: "ESP32 Air Monitoring",
		picture: "air-monitoring.png",
		github: "https://github.com/GithubFarelAlghazali/air_monitoring_esp32",
		description: "Air monitoring and gas warning system with ESP32",
		tech: ["HTML", "CSS", "JavaScript", "C++"],
	},
	{
		name: "AI Chat App",
		picture: "chatbot.png",
		github: "https://github.com/GithubFarelAlghazali/gemini-chatapp",
		description: "Chatbot website with Gemini AI integration",
		tech: ["Vue", "TailwindCSS", "Gemini API"],
	},
];

const ProjectItem = (props) => {
	const { name, picture, github, website, desc, techs } = props;
	return (
		<li className="w-[30em] outline-1 rounded-md outline-slate-500/15 group overflow-hidden transition-all duration-500 relative shadow-md hover:shadow-xl bg-white">
			<figure className="*:transition-all">
				<img
					src={`projects/${picture}`}
					alt={picture}
					className="brightness-100 group-hover:brightness-50 group-hover:scale-110
				"
				/>
				<figcaption className="opacity-0 group-hover:opacity-100 absolute bottom-0 text-white flex p-5 items-end justify-around w-full">
					<article>
						<p className="text-xl">{desc}</p>
						<h2 className="text-4xl  ">{name}</h2>
					</article>
					<div className=" flex justify-end gap-5">
						<a href={github} target="_blank">
							<FaGithub className="size-10" />
						</a>
						{website && (
							<a href={website} target="_blank">
								<MdOutlineOpenInNew className="size-10" />
							</a>
						)}
					</div>
				</figcaption>
			</figure>
		</li>
	);
};

const Projects = () => {
	return (
		<section className="w-full min-h-fit px-32 py-56  relative " id="projects">
			<h2 className="text-6xl text-center font-semibold my-10  underline underline-offset-8 decoration-red-900">Projects</h2>
			<ul className="flex  gap-8 w-fit justify-center mx-auto flex-wrap transition-all duration-300">
				{projects.map((project, key) => {
					return <ProjectItem key={key} name={project.name} picture={project.picture} website={project.website} github={project.github} desc={project.description} techs={project.tech} />;
				})}
			</ul>
		</section>
	);
};

export default Projects;
