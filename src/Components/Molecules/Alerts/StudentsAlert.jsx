import CardAlert from "../../Atoms/CardAlerts";
import user from "../../../assets/usersBlue.png"
import warning from "../../../assets/warning.png"
import verified from "../../../assets/verified.png"
import fail from "../../../assets/fail.png"

function StudentsAlert() {
    return ( 
        <>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <CardAlert img={user} title={"Total de estudiantes"} 
        className={`text-2xl font-bold text-gray-900`} value={10}></CardAlert>

        <CardAlert img={warning} title={"Alertas activas"} 
        className={`text-2xl font-bold text-red-600`} value={8}></CardAlert>

        <CardAlert img={verified} title={"Abrobación"} 
        className={`text-2xl font-bold text-green-600`} value={100+"%"}></CardAlert>

        <CardAlert img={fail} title={"Reprobación"} 
        className={`text-2xl font-bold text-orange-600`} value={90+"%"}></CardAlert>
        </div>
        </>
    );
}

export default StudentsAlert;