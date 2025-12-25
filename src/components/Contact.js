import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

function ContactItem(props) {
	const { children = "My Skill", url = "web.com" } = props;
	return (
		<a href={`https://${url}`} target="_blank" className="w-fit rounded-md text-white">
			{children}
		</a>
	);
}

const Contact = () => {
	return (
		<section id="contact" className="w-screen h-96  py-10 flex justify-center items-center text-gray-900 gap-2 flex-col bg-red-900 relative">
			<h2 className="absolute top-7 text-3xl font-semibold bg-white p-5 rounded-xl shadow-md -mt-20 mb-20">Connect with Me</h2>
			<div className="flex flex-wrap w-1/2 justify-center gap-10">
				<ContactItem color="bg-purple-600 text-white" url="instagram.com/farelghazalii">
					<FaInstagram className="size-16"></FaInstagram>
				</ContactItem>
				<ContactItem color="bg-blue-600 text-white" url="linkedin.com/in/farelghazalii">
					<FaLinkedin className="size-16"></FaLinkedin>
				</ContactItem>
				<ContactItem color="bg-slate-900 text-white" url="github.com/GithubFarelAlghazali">
					<FaGithub className="size-16"></FaGithub>
				</ContactItem>
			</div>
		</section>
	);
};

export default Contact;
