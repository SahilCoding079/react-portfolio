import { Link } from "react-scroll";
export default function NavLinks() {
  const links = [
    {
      link: "About Me",
      section: "about",
    },
    {
      link: "Skills",
      section: "skills",
    },
    {
      link: "Experience",
      section: "experience",
    },
    {
      link: "Projects",
      section: "projects",
    },
    {
      link: "Contact",
      section: "contact",
    },
  ];
  return (
    <>
      <ul className="flex text-white text-center gap-6 lg:flex-row sm:flex-col lg:relative sm:absolute sm:top-[120%] left-[50%] -translate-x-[50%] lg:text-md sm:text-xl sm:bg-cyan/30 sm:w-full backdrop-blur-lg lg:bg-black py-4">
        {links.map((link, index) => {
          return (
            <li key={index} className="group">
              <Link
                to={link.section}
                smooth={true}
                spy={true}
                duration={500}
                offset={-130}
                className="text-white hover:text-cyan transition-all duration-500 cursor-pointer"
              >
                {link.link}
              </Link>
              <div className="w-0 mx-auto group-hover:w-full h-[1px] bg-cyan transition-all duration-500"></div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
