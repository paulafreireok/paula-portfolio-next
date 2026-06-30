import Link from "next/link";
import { Project } from "@/data/projects";
export default function ProjectCard({project}:{project:Project}){return <Link className="card" href={`/work/${project.slug}`}><div className="thumb"><span>{project.category}</span></div><div className="card-body"><div className="meta">{project.role}</div><h3>{project.title}</h3><p>{project.description}</p><span className="button">View case study →</span></div></Link>}
