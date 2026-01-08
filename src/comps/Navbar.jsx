import Image from "next/image";
import Link from "next/link";
import htlLogoBox from "../../public/img/htl_logo_box.svg";

function Navbar () {
    return ( 
        <nav className="h-12 lg:h-16 w-full bg-white p-2">
          <div className="w-10/12 mx-auto grid grid-cols-2">
            <Link className="h-8 lg:h-12 lg:w-48 w-32" href="/">
              <Image src={htlLogoBox} alt="" className="text-[#7E4BB8]" />
            </Link>
            <div className="text-gray-900 my-auto text-right lg:text-lg text-sm text-indigo-600">
              <Link href="#projects">Unsere Projekte</Link>
            </div>
          </div>
        </nav>
     );
}
 
export default Navbar;