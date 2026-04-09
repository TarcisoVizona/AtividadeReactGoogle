import React from "react";
import Home from "../pages/Home/Home";
import Gmail from "../pages/Gmail/Gmail";
import Imagens from "../pages/Imagens/Imagens";
import Negocios from "../pages/Negocios/Negocios";
import Perfil from "../pages/Perfil/Perfil";
import PesquisaGoogle from "../pages/PesquisaGoogle/PesquisaGoogle";
import Privacidade from "../pages/Privacidade/Privacidade";
import Publicidade from "../pages/Publicidade/Publicidade";
import Sobre from "../pages/Sobre/Sobre";
import Termos from "../pages/Termos/Termos";
import Sorte from "../pages/Sorte/Sorte";
import ComoFuncionaPesq from "../pages/ComoFuncionaPesq/ComoFuncionaPesq"
import Configuracoes from "../pages/Configuracoes/Configuracoes";
import Error from "../pages/Error/Error";
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Gmail" element={<Gmail />} />
          <Route path="/Imagens" element={<Imagens />} />
          <Route path="/Perfil" element={<Perfil />} />
          <Route path="/PesquisaGoogle" element={<PesquisaGoogle />} />
          <Route path="/Sorte" element={<Sorte />} />
          <Route path="/Sobre" element={<Sobre />} />
          <Route path="/Publicidade" element={<Publicidade />} />
          <Route path="/Negocios" element={<Negocios />} />
          <Route path="/ComoFuncionaPesq" element={<ComoFuncionaPesq />} />
          <Route path="/Privacidade" element={<Privacidade />} />
          <Route path="/Termos" element={<Termos />} />
          <Route path="/Configuracoes" element={<Configuracoes />} />
          <Route path="/*" element={<Error />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
