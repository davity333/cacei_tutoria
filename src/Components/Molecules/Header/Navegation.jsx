import user from "../../../assets/usersBlack.png"
import message from "../../../assets/messageBlack.png"
import doc from "../../../assets/docBlack.png"
import act from "../../../assets/actBlack.png"
import calender from "../../../assets/calenderBlack.png"
import book from "../../../assets/bookBlack.png"
import stadics from "../../../assets/graphBlack.png"
import ButtonHeader from "../../Atoms/Button";
function Navegation() {
  const classnameButton = `flex items-center gap-2 p-2 px-8 sm:px-8 lg:px-4 justify-center
            rounded-md text-[#4d4b4b]
            border-[#00000033] border-[0.1vh] hover:bg-[#b2aeae13] 
            cursor-pointer duration-75`

  const classnameImg = `w-5 h-5 opacity-75`
    return (  
        <>
        <nav className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto">
          <div className="flex gap-4 py-4 overflow-x-auto">
            <ButtonHeader img={user} className={classnameButton} classNameImg={classnameImg} text={"Alumnos"}></ButtonHeader>
            <ButtonHeader img={message} className={classnameButton} classNameImg={classnameImg} text={"Anuncios"}></ButtonHeader>
            <ButtonHeader img={doc} className={classnameButton} classNameImg={classnameImg} text={"Convalidaciones"}></ButtonHeader>
            <ButtonHeader img={act} className={classnameButton} classNameImg={classnameImg} text={"Actividades"}></ButtonHeader>
            <ButtonHeader img={calender} className={classnameButton} classNameImg={classnameImg} text={"Eventos"}></ButtonHeader>
            <ButtonHeader img={book} className={classnameButton} classNameImg={classnameImg} text={"Información"}></ButtonHeader>
            <ButtonHeader img={stadics} className={classnameButton} classNameImg={classnameImg} text={"Estadisticas"}></ButtonHeader>
          </div>
        </div>
      </nav>
        </>
     );
}

export default Navegation;