import Wrapper from "../global/Wrapper";
import { Etutor } from "../global/icons";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaX } from "react-icons/fa6";
import { Link } from "react-router";
import { DropDown } from "../navigation/DropDown";
const langaugeOptions = [
  { value: "EN", label: "English" },
  { value: "Ur", label: "Urdu" },
];

const Footer = () => {
  return (
    <footer className="bg-black py-10 text-white">
      <Wrapper>
        <div className="md:grid grid-cols-2 gap-10 lg:grid-cols-4">
          {/* one */}
          <div className="space-y-3 ">
            <Etutor color="white" />
            <p className="text-lg text-balance">
              Aliquam rhoncus ligula est, non pulvinar elit convallis nec. Donec
              mattis odio at.
            </p>
            <div className="flex space-x-3">
              <div className="size-10 border border-white p-2 flex items-center justify-center active:bg-orange-500 ">
                <FaFacebook size={18} />
              </div>
              <div className="size-10 border border-white p-2 flex items-center justify-center active:bg-orange-500 ">
                <FaInstagram size={18} />
              </div>
              <div className="size-10 border border-white p-2 flex items-center justify-center active:bg-orange-500 ">
                <FaLinkedin size={18} />
              </div>
              <div className="size-10 border border-white p-2 flex items-center justify-center active:bg-orange-500 ">
                <FaX size={18} />
              </div>
              <div className="size-10 border border-white p-2 flex items-center justify-center active:bg-orange-500 ">
                <FaYoutube size={18} />
              </div>
            </div>
          </div>
          {/* two */}
          <div className="">
            <h3 className="text-2xl mb-10">Top 4 Categories</h3>
            <nav className="flex flex-col text-lg space-y-2">
              <Link to="/">Development</Link>
              <Link to="/">Finance</Link>
              <Link to="/">Design</Link>
              <Link to="/">Business</Link>
            </nav>
          </div>
          {/* three */}
          <div className="">
            <h3 className="text-2xl mb-10">Top 4 Categories</h3>
            <nav className="flex flex-col text-lg space-y-2">
              <Link to="/">Development</Link>
              <Link to="/">Finance</Link>
              <Link to="/">Design</Link>
              <Link to="/">Business</Link>
            </nav>
          </div>
          {/* four */}
          <div className="">
            <h3 className="text-2xl mb-10">Top 4 Categories</h3>
            <nav className="flex flex-col text-lg space-y-2">
              <Link to="/">Development</Link>
              <Link to="/">Finance</Link>
              <Link to="/">Design</Link>
              <Link to="/">Business</Link>
            </nav>
          </div>
        </div>
        <hr className="mt-10"/>
        <div className="flex justify-between mt-10">
            <p>© 2021 - Eduflex. Designed by Templatecookie. All rights reserved</p>
            <DropDown options={langaugeOptions} label="Language"/>
        </div>
      </Wrapper>
    </footer>
  );
};

export default Footer;
