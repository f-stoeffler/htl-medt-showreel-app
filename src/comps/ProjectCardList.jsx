import ProjectCard from "./ProjectCard";

export default function PorjectCardList({ projects }) {
  const NEXT_PUBLIC_NEXT_URL = process.env.NEXT_PUBLIC_NEXT_URL;
  const NEXT_PUBLIC_STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;
  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-3 2xl:grid-cols-4 gap-4 lg:mt-5 mt-2.5"
      id="cards">
      {projects.map((pr) => (
        <div key={pr.id}>
          <ProjectCard
            project={pr}
            NEXT_PUBLIC_NEXT_URL={NEXT_PUBLIC_NEXT_URL}
            NEXT_PUBLIC_STRAPI_URL={NEXT_PUBLIC_STRAPI_URL}
          />
        </div>
      ))}
    </div>
  );
}
