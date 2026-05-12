import { ProjectCard } from "@/components/ProjectCard";
import { projectlist } from "@/lib/data/projects";

export default function ProjectPage() {
  return (
    <div className="">
      {projectlist.map((project) => (
        <div className="grid grid-cols-3 md:grid-cols-2" key={project.id}>
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
          />
        </div>
      ))}
    </div>
  );
}
