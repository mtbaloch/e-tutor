import Select from "react-select";

const DropDown = ({ options,name }) => {
  return (
    <>
      <Select
        className="basic-single"
        classNamePrefix="select"
        name={name}
        options={options}
      />
    </>
  );
};

export { DropDown };
