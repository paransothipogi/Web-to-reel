import { FaSpinner } from "react-icons/fa";
export default function Loader() {
  return (
    <div className="flex justify-center items-center p-8 w-full">
      <FaSpinner className="animate-spin text-3xl text-blue-500" />
      <span className="ml-2 text-lg font-semibold text-blue-800">Generating...</span>
    </div>
  );
}
