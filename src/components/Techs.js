"use client";
import { useState, useEffect } from "react";

const skills = ["Java", "JavaScript", "TypeScript", "NextJS", "Tailwind", "Vue", "Postman", "AWS", "CSS", "Firebase", "Figma", "VSCode"];

const positions = [
	// kiri
	"top-[10%] left-[20%]",
	"top-[40%] left-[15%]",
	"top-[70%] left-[22%]",
	"top-[25%] left-[30%]",
	"top-[60%] left-[32%]",
	"bottom-[10%] left-[45%]",

	// kanan
	"top-[10%] right-[20%]",
	"top-[40%] right-[15%]",
	"top-[70%] right-[22%]",
	"top-[25%] right-[30%]",
	"top-[60%] right-[32%]",
	"bottom-[8%] right-[30%]",
];

function SkillItem(props) {
	const { children = "html", className, mousepos } = props;
	const [offset, setOffset] = useState({ x: 0, y: 0 });
	const [config] = useState(() => {
		const sensitivites = [0.01, 0.03, 0.04, 0.06];
		const duration = [90, 100, 150, 300];
		const randIdx = Math.floor(Math.random() * sensitivites.length);
		return {
			s: sensitivites[randIdx],
			d: duration[randIdx],
		};
	});

	useEffect(() => {
		if (!mousepos) return;
		setOffset({
			x: (mousepos.x - window.innerWidth / 2) * config.s,
			y: (mousepos.y - window.innerHeight / 2) * config.s,
		});
	}, [mousepos, config.s]);

	return (
		<div className={`${className} w-16 absolute *:transition-all cursor-pointer group`} style={{ transform: `translate(${offset.x}px, ${offset.y}px)`, transitionDuration: `${config.d}ms` }}>
			<img src={"https://skillicons.dev/icons?i=" + children.toLowerCase()} className="w-full" alt={children} />
			<span className="text-center absolute left-0 right-0 bottom-0 opacity-0 text-sm group-hover:-bottom-5 group-hover:opacity-100">{children}</span>
		</div>
	);
}

const Techs = () => {
	const [mousepos, setMousepos] = useState({ x: 0, y: 0 });

	useEffect(() => {
		const handleMouse = (e) => {
			setMousepos({
				x: e.clientX,
				y: e.clientY,
			});
		};
		window.addEventListener("mousemove", handleMouse);
		return () => window.removeEventListener("mousemove", handleMouse);
	}, []);

	return (
		<section id="skills" className="w-screen h-screen flex justify-center items-center text-gray-900 gap-2 flex-col relative">
			<h2 className="text-2xl font-semibold p-5 rounded-xl z-20">Techs and Tools I use</h2>
			{skills.map((skill, index) => {
				return (
					<SkillItem key={index} className={positions[index % positions.length]} mousepos={mousepos}>
						{skill}
					</SkillItem>
				);
			})}
		</section>
	);
};

export default Techs;
