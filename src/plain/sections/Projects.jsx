import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import projects from "../../data/projects";
import ProjectImageLightbox from "../../components/ProjectImageLightbox";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const GRADIENTS = [
  "from-sage-500 to-night-700",
  "from-[#5a4b8a] to-[#3b6d8a]",
  "from-[#b94a52] to-[#5e2a84]",
  "from-[#2e6b6b] to-[#1f2a4a]",
  "from-[#a0734a] to-[#4b2420]",
];

/** Project image, or an intentional gradient placeholder with the initial and the stack. */
function TileImage({ project, index }) {
  return (
    <ProjectImageLightbox
      project={project}
      imageClassName={`h-full w-full ${project.imageFit === "contain" ? "bg-ink/5 object-contain dark:bg-cream/5" : "object-cover transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-105"}`}
    >
      <div className={`flex h-full w-full flex-col justify-between bg-gradient-to-br p-5 text-white ${project.badge ? "pt-14" : ""} ${GRADIENTS[index % GRADIENTS.length]}`} role="img" aria-label={project.title}>
        <span className="font-neon text-5xl leading-none opacity-90">{project.title[0]}</span>
        <span className="text-xs font-medium uppercase tracking-[0.2em] opacity-80">{project.stack.slice(0, 3).join(" · ")}</span>
      </div>
    </ProjectImageLightbox>
  );
}

function ProjectTile({ project, index }) {
  return (
    <Reveal
      as="article"
      delay={index * 70}
      className="group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white/70 shadow-sm transition-[transform,box-shadow] duration-300 ease-out motion-reduce:transition-none hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10 dark:border-cream/10 dark:bg-night-800/70 dark:hover:shadow-black/40"
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden">
        <div className="absolute inset-0">
          <TileImage project={project} index={index} />
        </div>
        {project.badge && (
          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-lamp px-2.5 py-1 text-xs font-semibold text-ink shadow">{project.badge}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="text-sm leading-relaxed text-ink/80 dark:text-cream/80">{project.description}</p>
        <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
          {project.stack.map((item) => (
            <li key={item} className="rounded-md bg-sage-400/20 px-2 py-0.5 text-xs font-medium text-sage-700 dark:bg-sage-600/25 dark:text-sage-300">
              {item}
            </li>
          ))}
        </ul>
        {project.links.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-1">
            {project.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-ink/15 px-3 py-1.5 text-sm font-medium transition-colors hover:border-sage-600 hover:text-sage-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 dark:border-cream/20 dark:hover:border-sage-400 dark:hover:text-sage-300"
                >
                  {link.label}
                  <FaArrowUpRightFromSquare size={11} aria-hidden="true" />
                  <span className="sr-only"> ({project.title}, opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24">
      <SectionHeading index={3} id="projects" title="Projects" lede="Things I've shipped across web, desktop, mobile and connected devices." />
      <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectTile key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
