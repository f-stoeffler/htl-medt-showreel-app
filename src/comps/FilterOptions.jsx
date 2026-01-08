function FilterOptions ({ setFilter, filter }) {
  return (
    <ul className="grid w-full gap-2 lg:gap-3 2xl:gap-6 lg:grid-cols-6 grid-cols-2 px-2">
      <li className="col-span-2 lg:col-auto">
        <input
          type="radio"
          id="all"
          name="branch"
          value="all"
          className="hidden peer"
          onClick={() => setFilter("all")}
          checked={filter === "all"}
          readOnly
        />
        <label
          htmlFor="all"
          className="inline-flex w-full text-center text-indigo-600 bg-white border-2 border-indigo-600 rounded-full cursor-pointer peer-checked:from-[#7E4BB8] peer-checked:from-10% peer-checked:to-[#4B7CDC] peer-checked:to-90% peer-checked:text-gray-100 bg-gradient-to-r transition-all hover:text-gray-600 hover:bg-gray-100">
          <div className="w-full">Alle</div>
        </label>
      </li>
      <li className="hidden lg:flex"></li>
      <li>
        <input
          type="radio"
          id="3d"
          name="branch"
          value="3d"
          className="hidden peer"
          onClick={() => setFilter("3D")}
          checked={filter === "3D"}
          readOnly
        />
        <label
          htmlFor="3d"
          className="inline-flex w-full text-center text-indigo-600 bg-white border-2 border-indigo-600 rounded-full cursor-pointer peer-checked:from-[#7E4BB8] peer-checked:from-10% peer-checked:to-[#4B7CDC] peer-checked:to-90% peer-checked:text-gray-100 transition-all bg-gradient-to-r hover:text-gray-600 hover:bg-gray-100">
          <div className="w-full">3D</div>
        </label>
      </li>
      <li>
        <input
          type="radio"
          id="web"
          name="branch"
          value="web"
          className="hidden peer"
          onClick={() => setFilter("Web")}
          checked={filter === "Web"}
          readOnly
        />
        <label
          htmlFor="web"
          className="inline-flex w-full text-center text-indigo-600 bg-white border-2 border-indigo-600 rounded-full cursor-pointer peer-checked:from-[#7E4BB8] peer-checked:from-10% peer-checked:to-[#4B7CDC] peer-checked:to-90% peer-checked:text-gray-100 transition-all bg-gradient-to-r hover:text-gray-600 hover:bg-gray-100">
          <div className="w-full">WEB</div>
        </label>
      </li>
      <li>
        <input
          type="radio"
          id="games"
          name="branch"
          value="games"
          className="hidden peer"
          onClick={() => setFilter("Games")}
          checked={filter === "Games"}
          readOnly
        />
        <label
          htmlFor="games"
          className="inline-flex w-full text-center text-indigo-600 bg-white border-2 border-indigo-600 rounded-full cursor-pointer peer-checked:from-[#7E4BB8] peer-checked:from-10% peer-checked:to-[#4B7CDC] peer-checked:to-90% peer-checked:text-gray-100 transition-all bg-gradient-to-r hover:text-gray-600 hover:bg-gray-100">
          <div className="w-full">GAMES</div>
        </label>
      </li>
      <li>
        <input
          type="radio"
          id="media"
          name="branch"
          value="media"
          className="hidden peer"
          onClick={() => setFilter("Medien")}
          checked={filter === "Medien"}
          readOnly
        />
        <label
          htmlFor="media"
          className="inline-flex w-full text-center text-indigo-600 bg-white border-2 border-indigo-600 rounded-full cursor-pointer peer-checked:from-[#7E4BB8] peer-checked:from-10% peer-checked:to-[#4B7CDC] peer-checked:to-90% peer-checked:text-gray-100 transition-all bg-gradient-to-r hover:text-gray-600 hover:bg-gray-100">
          <div className="w-full">MEDIEN</div>
        </label>
      </li>
    </ul>
  );
};

export default FilterOptions;
