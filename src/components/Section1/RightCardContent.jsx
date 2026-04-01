import React from "react";
import { TiArrowRight } from "react-icons/ti";
const RightCardContent = (props) => {
  return (
    <div>
      <div className="absolute top-0 left-0 h-full w-full  p-10 flex flex-col  justify-between">
        <h2 className="bg-white font-semibold text-2xl rounded-full h-10 w-10  flex justify-center items-center">
       {props.id+1}
        </h2>
        <div>
          <p className="text-lg mt-40 leading-normal text-white ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa
            provident aliquam esse repudiandae iste.
          </p>
        </div>

        <div className="flex justify-between">
          <button    style={{background:props.color}}  className=" text-white font-semibold py-3 px-8 rounded-full ">
            {props.tag} 
          </button>
          <button className="bg-blue-600  text-white font-semibold py-4 px-4    rounded-full ">
            <TiArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
