import { useState } from "react";

const Form = () => {
  const [input, setInput] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    message: "",
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!input.email.includes("@")) {
      alert("Ingresa un email válido");
    }

    if (input.fullName.length < 5) {
      alert("Debe llenar el campo con su nombre y apellido");
    }
    return console.log(input);
  }

  return (
    <form
      action=""
      className="flex flex-col items-center lg:border max-w-4xl mx-auto px-10 py-8 my-3 rounded-2xl bg-white"
      onSubmit={handleSubmit}
    >
      <h1 className="text-center text-blue-500 text-4xl font-bold">
        Contact Form
      </h1>
      <p className="text-lg font-semibold">Write to us for more information</p>
      <label
        htmlFor="name"
        className="flex flex-col text-lg font-semibold w-full my-3 gap-2"
      >
        FULL NAME
        <input
          type="text"
          id="fullName"
          placeholder="Enter Your Name"
          name="fullName"
          onChange={(e) =>
            setInput({ ...input, [e.target.name]: e.target.value })
          }
          className="border-2 border-blue-800 px-3 py-2 rounded-2xl"
          required
        />
      </label>
      <label
        htmlFor="email"
        className="flex flex-col text-lg font-semibold w-full rounded-2xl my-3 gap-2"
      >
        EMAIL
        <input
          type="email"
          id="email"
          placeholder="Enter Your Email"
          name="email"
          onChange={(e) =>
            setInput({ ...input, [e.target.name]: e.target.value })
          }
          className="border-2 border-blue-800 px-3 py-2 rounded-2xl"
          required
        />
      </label>
      <label
        htmlFor="phone"
        className="flex flex-col text-lg font-semibold w-full my-4 gap-2"
      >
        PHONE
        <input
          type="number"
          id="phone"
          placeholder="Enter Your Phone"
          name="phone"
          onChange={(e) =>
            setInput({ ...input, [e.target.name]: e.target.value })
          }
          className="border-2 border-blue-800 px-3 py-2 rounded-2xl"
          required
        />
      </label>
      <label
        htmlFor="gender"
        className="flex flex-col text-lg font-semibold w-full my-4 gap-2"
      >
        CHOOSE A GENDER
        <select
          name="gender"
          id="gender"
          onChange={(e) =>
            setInput({ ...input, [e.target.name]: e.target.value })
          }
          className="border-2 border-blue-800 text-lg font-semibold px-3 py-2 rounded-2xl "
        >
          <option value="">I prefer not to say it</option>
          <option value="Male">Male</option>
          <option value="Famele">Famele</option>
        </select>
      </label>
      <label
        htmlFor="message"
        className="flex flex-col text-lg font-semibold w-full my-4 gap-2"
      >
        MESSAGE
        <textarea
          placeholder="Your message here..."
          id="message"
          name="message"
          onChange={(e) =>
            setInput({ ...input, [e.target.name]: e.target.value })
          }
          className="border-2 border-blue-800 px-3 py-2 rounded-2xl h-64"
          required
        ></textarea>
      </label>
      <button className="bg-blue-500 text-white font-bold text-xl w-full px-3 py-2 rounded-2xl cursor-pointer">
        Send
      </button>
      <p className="text-sm font-medium my-2">
        <span className="text-red-700">*</span>All fields are required
      </p>
    </form>
  );
};
export default Form;
