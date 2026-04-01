import React from "react";
import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";

const App = () => {
  const users = [
    { img: "https://i.pinimg.com/736x/ea/bf/6e/eabf6e92452fadb7c9fc74b092cf1e89.jpg", intro: "", tag: "Satisfied" ,
      color:"orange"},
    { img: "https://i.pinimg.com/736x/19/2b/bc/192bbcdef78d673254a55a0eb88feda0.jpg", intro: "", tag: "Underbank" ,
      color:"gray" },
    { img: "https://i.pinimg.com/736x/97/00/39/970039811e175ebcdc498513345b5df2.jpg", intro: "", tag: "Underseved" },
    {
      img:"https://i.pinimg.com/736x/13/f0/bd/13f0bdd9fc7a37bc69bf303564904694.jpg",
      intro:"",
      tag: "Scarlett",
      color:"red"

    } ,
  
     {
      img:"https://i.pinimg.com/736x/0e/32/56/0e3256697adb2194f475169426269778.jpg",
      intro:"",
      tag: "Madison"
      ,
      color:"blue"
    } ,
  
     {
      img:"https://i.pinimg.com/736x/cc/ab/83/ccab83352c0f4f83eb199f28525e93bd.jpg",
      intro:"",
      tag: "Harper",
      color:"pink"
    } ,
  
     {
      img:"https://i.pinimg.com/736x/15/fb/07/15fb0779f6b94a72081c8758291a78ab.jpg",
      intro:"",
      tag: "Zoey"
      ,
      color:"green"
    } ,
  
     {
      img:"https://i.pinimg.com/736x/21/bd/6b/21bd6b2eb86d972e65bc99c42e99c424.jpg",
      intro:"",
      tag: "Emily"
      ,
      color:"aqua"
    } ,
  
    
    
    
  ];
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  );
};

export default App;
