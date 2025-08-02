import { NavLink } from "react-router";
import Wrapper from "../global/Wrapper";
import { DropDown } from "./DropDown";

const options = [
  { value: "USD", label: "Dollar" },
  { value: "PKR", label: "Rupee" },
  { value: "IND", label: "Rupee" },
];

const langagueOptions = [
  { value: "EN", label: "English" },
  { value: "Ur", label: "Urdu" },
];

const TopNav = () => {
  const navigationItems = [
    {
      href: "/",
      label: "Home",
    },
    {
      href: "/courses",
      label: "Courses",
    },
    {
      href: "/about",
      label: "About",
    },
    {
      href: "/contact",
      label: "Contact",
    },
    {
      href: "/become-an-instructor",
      label: "Become an Instructor",
    },
  ];

  return (
    <div className="bg-black py-1.5">
      <Wrapper>
        <div className="flex justify-end md:justify-between items-center text-sm">
          {/* Left Part */}
          <nav className="space-x-2 hidden md:block">
            {navigationItems.map((item, index) => {
              return (
                <NavLink
                  key={index}
                  to={item.href}
                  className={({ isActive }) =>
                    isActive ? "text-white" : "text-zinc-300" + ""
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
          {/* Right Part */}
          <div className="flex space-x-1.5">
            <DropDown options={options} name="currency"/>
            <DropDown options={langagueOptions} name="language"/>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default TopNav;
