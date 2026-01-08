import { Carousel } from "flowbite-react";
import Image from "next/image";
import Navbar from "./Navbar";

const NEXT_PUBLIC_NEXT_URL = process.env.NEXT_PUBLIC_NEXT_URL
const NEXT_PUBLIC_STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL

function Header () {
    return ( 
        <header className="flex flex-col bg-gradient-to-br from-[#7E4BB8] from-40% to-[#4B7CDC] to-95% text-gray-100">
        <Navbar />
        <div className="w-10/12 m-auto lg:pb-0" id="previews">
          <div className="grid lg:grid-cols-2 lg:me-28">
            <div>
              <h2 className="text-2xl lg:text-4xl">Medientechnik</h2>
              <h2 className="text-5xl lg:text-7xl font-bold">PROJEKTE</h2>
              <article className="mt-4 text-lg lg:text-2xl sm:block">
                Willkommen auf unserer Website für Medientechnik-Projekte! Hier
                präsentieren wir stolz eine Vielfalt an spannenden und kreativen
                Projekten, die von unseren Schülern entwickelt wurden.
              </article>
              <div className="hidden lg:flex">
                <button className="me-8 text-[#6F5EC5] text-2xl px-20 py-2 bg-gray-100 hover:bg-white mt-52 transition-all rounded-full">
                  Test
                </button>
                <button className="text-gray-100 text-2xl px-20 py-2 border-white bg-transparent hover:bg-white hover:text-[#6F5EC5] mt-52 border-2 transition-all rounded-full">
                  Test
                </button>
              </div>
            </div>
            <div className="lg:h-full h-60 sm:h-96">
              <Carousel className="lg:ms-28 mt-5">
                {projects
                  .filter((pr) => pr.featured === true)
                  .map((pr) => (
                    <a
                      key={pr.id}
                      href={`${NEXT_PUBLIC_NEXT_URL}/project/${pr.id}`}
                      className="h-full object-cover"
                    >
                      <Image
                        className="rounded-xl h-full w-full object-cover"
                        src={`${NEXT_PUBLIC_STRAPI_URL}${pr.mainImage.formats.medium.url}`}
                        alt={pr.mainImage.alternativeText}
                        width={pr.mainImage.formats.medium.width}
                        height={pr.mainImage.formats.medium.height}
                      />
                    </a>
                  ))}
              </Carousel>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:hidden mt-12 text-base w-full">
              <button
                className="text-[#6F5EC5] py-2 bg-gray-100 hover:bg-white transition-all rounded-full"
                pill
                size={true}
              >
                Test
              </button>
              <button
                className="text-gray-100 py-2 border-white bg-transparent hover:bg-white hover:text-[#6F5EC5] border-2 transition-all rounded-full"
                pill
                size={true}
              >
                Test
              </button>
            </div>
          </div>
        </div>
      </header>
     );
}
 
export default Header;