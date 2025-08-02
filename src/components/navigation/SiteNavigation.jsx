import Wrapper from "../global/Wrapper";
import { Etutor } from "../global/icons";
import { DropDown } from "./DropDown";
import { FaBell, FaCartPlus, FaHamburger, FaHeart, FaSearch } from "react-icons/fa";
const categoriesOptions = [
  {
    value: "science",
    label: "Science",
  },
  {
    value: "math",
    label: "Math",
  },
  {
    value: "computer science",
    label: "Computer Science",
  },
];
const SiteNavigation = () => {
  return (
    <div className="py-6">
      <Wrapper>
        <div className="grid grid-cols-2 ">
          <div className="flex items-center space-x-4">
            <div className="flex-1/6">
              <Etutor color="black" />
            </div>
            <div className="flex-2/6 hidden lg:block">
              <DropDown label="browse" options={categoriesOptions} />
            </div>

            <div className="flex-3/6 hidden lg:block relative">
              <input name="search" placeholder="search" className="border w-full border-gray-300 px-8 py-1.5 rounded-md" />
              <FaSearch className="absolute left-3 text-gray-400 top-1/2 -translate-y-1/2"/>
            </div>
          </div>
          <div className="flex justify-end space-x-5 items-center">
          <div className="flex items-center space-x-3">
            <FaHeart className="text-gray-500" size={20}/>
            <FaBell className="text-gray-500" size={20}/>
            <FaCartPlus className="text-gray-500" size={20}/>
            <FaHamburger size={24} className="text-orange-400 lg:hidden"/>
          </div>
          <div className="space-x-3 hidden lg:block">
            <button className="text-orange-400 bg-orange-100 text-base px-8 py-4">Create Account</button>
            <button className="text-white bg-orange-600 text-base px-4 py-4">Signin</button>
          </div>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default SiteNavigation;
