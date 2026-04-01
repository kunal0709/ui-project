import React from "react";
import Ourservice from "./Ourservice";

const Section2 = () => {
  const services = [
    {
      title: "Settings",
      logo: "⚙️",
      description:
        "Settings option allows users to customize and control application preferences.",
    },
    {
      title: "Call",
      logo: "📞",
      description:
        "Call feature enables users to make voice or video calls easily.",
    },
    {
      title: "Cloud Development",
      logo: "☁️",
      description:
        "Cloud development involves building scalable applications using cloud.",
    },
  ];

  return (
    <div className="h-screen w-ful  flex justify-center items-center">
            <h2 className=" mb-80  absolute  text-2xl ">OUR SERVICES</h2>
      <Ourservice services={services} />
       <div>
       
       </div>

        <div>
              
        </div>
    </div>
  );
};

export default Section2;