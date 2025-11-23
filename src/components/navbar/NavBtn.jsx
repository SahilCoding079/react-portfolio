import { LuArrowDownRight } from "react-icons/lu";

export default function NavBtn(){
 return(
    <>
    <button className="border rounded-full flex justify-center items-center p-2 text-xl gap-1 bg-gradient-to-r from-cyan to-orange text-white border-cyan hover:shadow-cyanShadow hover:border-orange hover:scale-110 transition-all duration-500">Hire Me
      <div className="sm:hidden md:block">
         <LuArrowDownRight />
      </div>
    </button>
    </>
 )   
}