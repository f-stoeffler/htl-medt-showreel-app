
import Image from "next/image";



export default function ProjectCard ({ project, NEXT_PUBLIC_NEXT_URL, NEXT_PUBLIC_STRAPI_URL }) {
  console.log("this: " + NEXT_PUBLIC_STRAPI_URL);
    return (
    <a
    key={project.id}
    className="w-full rounded-none lg:rounded-xl backdrop-blur-xl lg:bg-gray-100/70 shadow-md lg:shadow-none flex flex-col hover:lg:bg-white/80 transition-all hover:cursor-pointer duration-200 hover:lg:scale-105 hover:bg-gray-300 hover:no-underline min-h-full"
    href={`${NEXT_PUBLIC_NEXT_URL}/project/${project.slug}`}
  >
    <div>
      <Image
        src={`${NEXT_PUBLIC_STRAPI_URL}${project.mainImage.url}`}
        alt={project.mainImage.alternativeText}
        width={project.mainImage.width}
        height={project.mainImage.height}
        className="object-cover lg:h-60 w-full rounded-none lg:rounded-t-xl"
        sizes="50vw"
      />
    </div>

    <h2 className="inline-block max-w-max  pl-3 from-[#7E4BB8] from-30% to-[#4B7CDC] to-65% bg-gradient-to-r bg-clip-text text-transparent font-bold mt-5 mx-2 h-min max-h-16">
      {project.title}
    </h2>
    <div className="flex mb-3.5 ms-3.5 text-lg font-medium mt-3 flex-wrap gap-y-2">
      {project.tags?.map((t) => (
        <div
          key={t.name}
          className="backdrop-blur-sm bg-[#71BDF5]/40 hover:bg-[#91CDF5]/30 rounded-full px-3.5 me-1.5 text-[#11609A] hover:text-[#2170AA] transition-all duration-200"
        >
          {t.name.toUpperCase()}
        </div>
      ))}
    </div>
  </a>
  )};
  