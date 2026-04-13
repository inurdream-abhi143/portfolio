const Navbar = () => {
  const links = ["about", "skills", "projects", "contact"];
  return (
    <nav className="w-full flex px-6 lg:px-10 items-center py-4 justify-between mx-auto sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm">
      <div className="flex gap-2 items-center">
        <div className="items-center justify-center rounded-full p-1.5 bg-blue-500 border border-blue-400/30 backdrop-blur-md">
          <p className="text-lg text-white font-bold">AD</p>
        </div>
        <h1 className="text-xl font-bold text-slate-900">Abhishek Dhiman</h1>
      </div>
      {/* links */}
      <div className="hidden md:block">
        <ul className="flex gap-6">
          {links.map((item, index) => (
            <li
              key={index}
              className="text-sm capitalize font-medium text-slate-700 hover:text-blue-600 transition-colors cursor-pointer"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <button className="bg-blue-500 hover:bg-blue-600 transition-all duration-200 px-4 py-2 rounded-full text-white font-medium text-sm shadow-lg hover:shadow-xl transform hover:scale-105">
          Let's Connect
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
