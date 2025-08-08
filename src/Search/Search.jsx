import React, { useState } from "react";
import { data } from "./SearchData";
import DataTable from "react-data-table-component";

export default function Search() {
  const [details, setDetails] = useState(data);
  const [search, setSearch] = useState("");

  const columns = [
    {
      name: "First_name",
      selector: (row) => row.name,
    },
    {
      name: "Last_name",
      selector: (row) => row.name,
    },
    {
      name: "Email",
      selector: (row) => row.name,
    },
    {
      name: "Phone",
      selector: (row) => row.name,
    },
  ];

  const Data = [
    {
      id: 1,
      First_name: "Adarsh",
      Last_name: "Janjirala",
      Email: "adarshjanjirala745@gmail.com",
      Phone: "7671812449",
    },
    {
      id: 2,
      First_name: "Adarsh",
      Last_name: "Janjirala",
      Email: "adarshjanjirala745@gmail.com",
      Phone: "7671812449",
    },
    {
      id: 3,
      First_name: "Adarsh",
      Last_name: "Janjirala",
      Email: "adarshjanjirala745@gmail.com",
      Phone: "7671812449",
    },
    {
      id: 4,
      First_name: "Adarsh",
      Last_name: "Janjirala",
      Email: "adarshjanjirala745@gmail.com",
      Phone: "7671812449",
    },
    {
      id: 5,
      First_name: "Adarsh",
      Last_name: "Janjirala",
      Email: "adarshjanjirala745@gmail.com",
      Phone: "7671812449",
    },
  ];

  console.log(search);

  console.log("the search data is ", details);
  return (
    <div className="flex mt-10 justify-center">
      <div className="">
        <input
          onChange={(e) => setSearch(e.target.value)}
          className=" border-2 rounded-2xl p-1.5 border-pink-300"
          type="text"
          placeholder="Search.."
        ></input>
        <table className="mt-10">
          {data
            .filter((item) => {
              return search.toLowerCase() === ""
                ? item
                : item.first_name.toLowerCase().includes(search);
            })
            .map((item) => (
              <tr key={item.id} className="flex mt-3 justify-between gap-20">
                <td>{item.first_name}</td>
                <td>{item.last_name}</td>

                <td>{item.email}</td>

                <td>{item.Phone}</td>
              </tr>
            ))}
        </table>
      </div>
    </div>
  );
}
