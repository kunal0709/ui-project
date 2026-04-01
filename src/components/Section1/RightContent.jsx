import React from "react";
import RightCard from "./RightCard";

const RightContent = (props) => {
  return (
    <div id='right' className="h-full flex  rounded-4xl flex-no-w overflow-auto scroll-smooth  flex-nowrap  gap-3 overflow-x w-2/3 p-4">
      {props.users.map((elem, index) => {
        return <RightCard key={index} id={index} color={elem.color} img={elem.img} tag={elem.tag} />;
      })}

    
    </div>
  );
};

export default RightContent;
