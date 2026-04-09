import LedaMary from "../../src/assets/LedaMaria.png"

function Perfil(){
    return (
        <div className="min-h-screen flex justify-center items-center">
            <img src={LedaMary} alt="Leda Maria Formigoni Marques" className="w-screen h-screen" />
        </div>
    )
}

export default Perfil