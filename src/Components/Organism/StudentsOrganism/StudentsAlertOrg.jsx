import ButtonHeader from "../../Atoms/Button";
import StudentsAlert from "../../Molecules/Alerts/StudentsAlert";
import message from "../../../assets/messageWhite.png"
function StudentsAlertOrg() {
    const classnameButton = `flex items-center gap-2 p-2 px-8 sm:px-8 lg:px-4 justify-center
            rounded-md text-[#ffffff] bg-green-500 cursor-pointer duration-75`

    const clasnameImg = `w-5 h-5`
    return ( 
        <>
        <div className="px-8 sm:px-6 lg:px-8 py-6">
            <StudentsAlert></StudentsAlert>

            <div className="py-5 flex justify-end">
            <ButtonHeader text={"Mensaje a tutorados"} img={message} 
            className={classnameButton} classNameImg={clasnameImg}></ButtonHeader>
            </div>
        </div>
        </>
    );
}

export default StudentsAlertOrg;