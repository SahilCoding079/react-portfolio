import { useState } from "react";
import NavBtn from "./NavBtn";
import NavLinks from "./Navlinks";
import NavLogo from "./NavLogo";

import { GiHamburgerMenu } from "react-icons/gi";

export default function NavMain() {

    const [menuOpen,setMenuOpen] = useState(false);
    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    }

  return (
    <>
      <nav className="px-6 max-w-[1300px] left-[50%] -translate-x-[50%] w-full mx-auto mt-5 flex justify-center items-center gap-4 z-20 fixed">
        <div className="flex justify-between items-center bg-black border border-orange rounded-l-full rounded-r-full py-3 px-7 w-full max-w-[1200px] mx-auto">
          <NavLogo />
          <div className={`${menuOpen ? 'sm:block' :'sm:hidden'} lg:block`}>
            <NavLinks />
          </div>
            <NavBtn />
        </div>
        <div className="flex justify-center items-center lg:hidden sm:block border-[0.5px] border-orange rounded-full p-4">
          <button className="border border-orange rounded-full text-white text-2xl p-3" onClick={toggleMenu}>
            <GiHamburgerMenu />
          </button>
        </div>
      </nav>
    </>
  );
}
