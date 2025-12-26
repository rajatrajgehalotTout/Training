import { useState } from "react";

function Form() {
  const [checked, setChecked] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [topping, setTopping] = useState("Medium");
  const [ddvalue, setDdvalue] = useState("someOption");

  console.log("checked:" + checked);
  console.log("topping:" + topping);
  console.log("ddvalue:" + ddvalue);
  console.log("message:" + message);
  console.log("name:" + name);
  console.log("email:" + email);
  console.log("=====================");

  const onOptionChange = (e) => {
    setTopping(e.target.value);
  };
  return (
    <form className="box-border rounded-xs border-solid size-auto h-auto bg-slate-400 m-[10px] p-[20px] flex flex-col">
      <label className="m-[5px]">
        Name:
        <input
          className="appearance-none rounded-md bg-gray-800 py-1.5 pr-7 pl-3 text-base text-gray-400 *:bg-gray-800 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
          type="text"
          name="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
      </label>
      <label className="m-[5px]">
        Email:
        <input
          className="appearance-none rounded-md bg-gray-800 py-1.5 pr-7 pl-3 text-base text-gray-400 *:bg-gray-800 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
          type="email"
          name="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
      </label>
      <label className="m-[5px]">
        Message:
        <textarea
          className="appearance-none rounded-md bg-gray-800 py-1.5 pr-7 pl-3 text-base text-gray-400 *:bg-gray-800 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
          name="message"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
          }}
        />
      </label>
      <label>
        <input
          type="checkbox"
          name="subscribe"
          checked={checked}
          onChange={() => {
            setChecked(!checked);
          }}
        />
        Subscribe to newsletter
      </label>

      {/* ---------- */}
      <div>
        <input
          type="radio"
          name="topping"
          value="Regular"
          id="regular"
          checked={topping === "Regular"}
          onChange={onOptionChange}
        />
        <label htmlFor="regular">Regular</label>
      </div>

      <div>
        <input
          type="radio"
          name="topping"
          value="Medium"
          id="medium"
          checked={topping === "Medium"}
          onChange={onOptionChange}
        />
        <label htmlFor="medium">Medium</label>
      </div>

      <div>
        <input
          type="radio"
          name="topping"
          value="Large"
          id="large"
          checked={topping === "Large"}
          onChange={onOptionChange}
        />
        <label htmlFor="large">Large</label>
      </div>

      <select
        className="m-[5px]"
        value={ddvalue}
        onChange={(e) => {
          setDdvalue(e.target.value);
        }}
      >
        <option value="someOption">Some option</option>
        <option value="otherOption">Other option</option>
      </select>

      <button
        type="submit"
        className="bg-sky-800 border border-b w-[100px] mx-auto"
      >
        Send
      </button>
    </form>
  );
}

export default Form;
