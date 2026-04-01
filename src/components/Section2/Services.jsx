import React from "react";

const Services = ({ logo, title, description }) => {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 w-64 flex flex-col items-center text-center gap-3">
      <div className="text-4xl">{logo}</div>
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default Services;