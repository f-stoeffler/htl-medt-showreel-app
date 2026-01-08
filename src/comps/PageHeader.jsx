import Image from "next/image";
import Link from "next/link";
import htlLogoBox from "../../public/img/htl_logo_box.svg"
import { handleLogin, loginUser } from "../repository/login";

function PageHeader ( {fixed} ) {

  return (
    <header className={fixed ? 'fixed w-screen z-10 shadow' : 'shadow z-10'}>
      <nav className="h-12 lg:h-16 w-full bg-white p-2">
        <div className="mx-20 2xl:mx-40 grid grid-cols-2">
          <Link className="h-8 lg:h-12 lg:w-48 w-32" href="/">
            <Image src={htlLogoBox} alt="" className="" />
          </Link>
          <div className="text-gray-900 my-auto text-right lg:text-lg text-sm text-indigo-600 flex flex-row-reverse gap-8">
            <button onClick={() => handleLogin('hdieter@htl-ferlach.at', '123456')}>Login</button>
            <Link href="/#projects">Unsere Projekte</Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default PageHeader;
