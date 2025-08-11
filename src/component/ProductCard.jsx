import React from "react";
// import contactCard from "./Contact";

function ProductCard(props) {
  return (
    <>
      <div className="bg-amber-200 p-16 gap-10 flex flex-col rounded-2xl ">
        <picture className="h-80 bg-red-800">
          <img
            src={
              props.imgURL ||
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ32FMPhxqjOh8c13TBzC--T5JSnbInFjrzw&s"
            }
            alt=""
            className="w-full h-full object-cover"
          />
        </picture>
        <div className="flex flex-col gap-5">
          <h1 className="font-extrabold text-2xl">{props.country || "NIL"}</h1>
          <p>{props.pTxt || "No description about"}</p>
          <button className="bg-amber-700 p-5 rounded-[10px] text-white w-30">
            {props.btn}
          </button>
        </div>
      </div>
    </>
  );
}

export default ProductCard;
