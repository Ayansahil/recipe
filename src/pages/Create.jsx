import { useForm } from "react-hook-form";

const Create = () => {
  return (
    <form>
      <input type="file" />
      <input type="text" placeholder="Recipe Title" />
      <input type="text" placeholder="" />
    </form>
  );
};

export default Create;
