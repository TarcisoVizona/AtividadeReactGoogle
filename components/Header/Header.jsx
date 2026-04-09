import AppIcon from "../../src/assets/appsIcon.svg";
import { Link } from "react-router-dom";

function Header() {
  return (
    <>
      <header className="flex justify-end items-center h-20">
        <div className="flex items-center gap-5 p-5">
          <Link to="/Gmail">
            <p className=" hover:underline">Gmail</p>
          </Link>
          <Link to="/Imagens">
            <p className="text-fuchsia-700 hover:underline">Imagens</p>
          </Link>
          <img src={AppIcon} alt="" className="w-8 h-8 cursor-pointer" />
          <Link to="/Perfil">
          <img
            className="w-10 h-10 rounded-full cursor-pointer"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQN7ZS1iWhsLxfW9-ZdiGiWERqKNvO7ApcYfhaGPT9faQLSw-3TdRiLkGp4aKol8PmTdj-y6N5hdiRSerhzCfJgVSFj_YYYtgUcnTQsA&s=10"
            alt=""
          />
          </Link>
        </div>
      </header>
    </>
  );
}

export default Header;
