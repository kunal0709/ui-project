// import React from "react";

// const Navbar = () => {
//   return (
//     <div className="flex items-center justify-between  py-6 px-16  ">
//       <h4 className="bg-black text-white rounded-full uppercase px-5 py-3 ">
//         Target Audience
//       </h4>
//       <button>Digital Banking PlatForm</button>
//     </div>
//   );
// };

// export default Navbar;






import React from "react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-8 px-18 md:px-16">
      
      <h4 className="bg-black text-white rounded-full uppercase px-5 py-2  font-semibold tracking-wide text-sm">
        Target Audience
      </h4>

      <button className=" bg-gray-200 px-6 py-2 uppercase rounded-full tracking-widest text-sm">
        Digital Banking Platform
      </button>

    </nav>
  );
};

export default Navbar;
