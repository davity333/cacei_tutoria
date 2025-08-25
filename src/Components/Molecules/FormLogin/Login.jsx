import { useState } from "react";
import Input from "../../Atoms/Input";
import Label from "../../Atoms/Label";
import style from "../../Atoms/atoms.module.css";
import education from "../../../assets/education.png";
import { useNavigate } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [usuario, setUsuario] = useState("");
  const navigate = useNavigate();

  const home = (e)=>{
    e.preventDefault()
    navigate("/dashboard/student-list")
  }
  
  return (
    <div className={style.l_form}>
      <div className="relative">
        {/* Fondo rotado detrás del formulario */}
        <div className="absolute top-0 left-0 w-full h-full bg-white rounded-xl rotate-[-3deg] shadow-md z-0"></div>

        {/* Tachuela decorativa */}
        <div className="absolute top-[-12px] left-1/2 transform -translate-x-1/2 z-10">
          <div className="w-4 h-4 rounded-full bg-red-500 shadow-md border border-white"></div>
        </div>

        {/* Formulario principal */}
        <form className={`${style.form} relative z-10`} onSubmit={home}>
          {/* Encabezado */}
          <div className="flex flex-col items-center mb-6">
            <img src={education} className="w-10 h-10 mb-2" alt="Logo" />
            <h1 className="text-lg font-medium text-gray-800">CACEI TUTORES</h1>
            <p className={style.form__title}>Inicio de sesión</p>
          </div>

          {/* Campo Email */}
          <div className={style.form__div}>
            <Input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" "
              className={style.form__input}
            />
            <Label className={style.form__label} label="Email" />
          </div>

          {/* Campo Contraseña */}
          <div className={style.form__div}>
            <Input
              type="password"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              placeholder=" "
              className={style.form__input}
            />
            <Label className={style.form__label} label="Contraseña" />
          </div>

          {/* Botón y enlace */}
          <div className="mt-4">
            <Input
              type="submit"
              value="Iniciar sesión"
              className={`${style.form__button} w-full`}
            />
          </div>

          <div className="mt-4 text-center">
            <p className="text-sm text-blue-600 cursor-pointer hover:underline">
              Crear cuenta
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
