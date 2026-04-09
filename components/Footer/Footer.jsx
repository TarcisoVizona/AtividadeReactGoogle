import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <footer className="flex flex-col mt-auto border-3 border-gray-200">
        <div className="flex h-13 justify-start items-center pl-7 bg-gray-100 border-b-3 border-gray-200">
          <p>Brasil</p>
        </div>
        <div className="flex justify-between items-center pl-7 bg-gray-100">
          <div className="flex h-13 justify-start items-center gap-7">
            <Link to="/Sobre">
              <p className="cursor-pointer hover:underline">Sobre</p>
            </Link>
            <Link to="Publicidade">
              <p className="cursor-pointer hover:underline">Publicidade</p>
            </Link>
            <Link to="Negocios">
              <p className="cursor-pointer hover:underline">Negócios</p>
            </Link>
            <Link to="ComoFuncionaPesq">
              <p className="cursor-pointer hover:underliner">
                Como funciona a Pesquisa
              </p>
            </Link>
          </div>
          <div className="flex gap-7 pr-7">
            <Link to="Privacidade">
              <p className="cursor-pointer hover:underline">Privacidade</p>
            </Link>
            <Link to="Termos">
              <p className="cursor-pointer hover:underline">Termos</p>
            </Link>
            <Link to="Configuracoes">
              <p className="cursor-pointer hover:underline">Configurações</p>
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
