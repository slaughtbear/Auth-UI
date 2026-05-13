import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiMail } from "react-icons/hi";

export const Footer = () => {
    return (
        <footer className="bg-neutral-950 py-8 border-t border-neutral-900">
            <div className="px-4 flex flex-col items-center gap-6">
                <div className="flex gap-6">
                    <a
                        href="https://github.com/slaughtbear"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-400 hover:text-white transition-colors text-2xl"
                        aria-label="GitHub"
                    >
                        <FaGithub />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/iv%C3%A1n-aguirre-98a7b6350/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-400 hover:text-white transition-colors text-2xl"
                        aria-label="LinkedIn"
                    >
                        <FaLinkedin />
                    </a>
                    <a
                        href="mailto:ivan.aguirre1603@gmail.com"
                        className="text-neutral-400 hover:text-white transition-colors text-2xl"
                        aria-label="Email"
                    >
                        <HiMail />
                    </a>
                </div>
                <p className="text-neutral-500 text-sm">
                    © {new Date().getFullYear()} SlaughtCode. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
};