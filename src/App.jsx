import React from "react";
import CardDesign from "./component/ProductCard";
import contactCard from "./component/Contact";
import headerList from "./component/Header";

function Name() {
  return (
    <>
      <div className="bg-gray-800 flex flex-col gap-10">
        <div className=" p-8 h-6 border-b-[1px] border-gray-400 flex items-center justify-between ">
          <div className="ml-24">
            <ul className="text-white flex gap-10">
              {headerList.map((headerItems) => (
                <li>{headerItems}</li>
              ))}
            </ul>
          </div>
          <div className="mr-24">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/c/cd/Facebook_logo_%28square%29.png"
              alt=""
              style={{ width: "50px" }}
            />
          </div>
        </div>
        <p className="text-white font-black text-5xl ml-27">Images</p>

        {/* header section  */}

        {/* creaet product card  */}
        <div className="grid grid-cols-3 gap-10 mb-30 mr-30 ml-30">
          {/* {contactCard.map((CardDesign, id) => (
            <contactCard key={id} {...CardDesign} />
          ))} */}

          {contactCard.map((items) => (
            <CardDesign key={items.id} {...items} />
          ))}

          {/* {contactCard.map((items, id) => (
            <CardDesign key={id} props={(items.btn, items.pTxt)} />
          ))} */}

          {/* <CardDesign imgURL="https://www.cfr.org/sites/default/files/styles/open_graph_article/public/image/2019/08/Nigeria-Lagos-Victoria-Island-Urbanization.jpg?h=49d06cac" />
        <CardDesign country="Ghana" />
        <CardDesign contactCard="country:Ghana" /> */}
        </div>
      </div>
    </>
  );
}

export default Name;
