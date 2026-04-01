import React from "react";
import Services from "./Services";

const Ourservice = (props) => {
  return (
    <div className="w-[80% p-6   rounded-2xl">
      
      {/* Cards container */}
      <div className="flex justify-center gap-6 flex-wrap shadow-2xl">
        {props.services.map((item, index) => {
          return (
            <Services
              key={index}
              title={item.title}
              logo={item.logo}
              description={item.description}
            />
          );
        })}


          <div>
         
          </div>
      </div>

    </div>
  );
};

export default Ourservice;