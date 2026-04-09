import React from "react";
import Add from "../../src/assets/Add.svg";
import Keyboard from "../../src/assets/Keyboard.svg";
import Mic from "../../src/assets/Mic.svg";
import Lens from "../../src/assets/Lens.svg";
import Search from "../../src/assets/Search.svg";
import { Link } from "react-router-dom";

function Main() {
  return (
    <>
      <div className="mt-10 mb-9.25 gap-15 h-7/11 flex flex-col justify-center items-center">
        <div className="flex flex-col justify-center items-center gap-10">
          <img
            className="w-60 h-20 cursor-pointer"
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/3840px-Google_2015_logo.svg.png"
            alt=""
          />
          <div className="w-fit p-5 h-15 rounded-full shadow-2xl border border-gray-100 flex">
            <div className="flex pl-4 justify-start items-center w-15">
              <img src={Add} alt="" className="cursor-pointer w-5 h-5" />
            </div>
            <div className="flex justify-start items-center w-120">
              <input type="text" className="w-110 focus:outline-none" />
            </div>
            <div className="flex gap-5 justify-center items-center">
              <img src={Keyboard} alt="" className="w-5 h-5 cursor-pointer" />
              <img src={Mic} alt="" className="w-5 h-5 cursor-pointer" />
              <img src={Lens} alt="" className="w-5 h-5 cursor-pointer" />
              <div className="flex justify-center items-center">
                <img src={Search} alt="" className="cursor-pointer"/>
                <p className="font-bold font-sans text-[15px] cursor-pointer">Modo IA</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-10">
          <Link to="/PesquisaGoogle">
            <p className="text-gray-600 cursor-pointer">Pesquisa Google</p>
          </Link>
          <Link to="Sorte">
            <p className="text-gray-600 cursor-pointer/">Estou com sorte</p>
          </Link>
        </div>
      </div>
    </>
  );
}

export default Main;
