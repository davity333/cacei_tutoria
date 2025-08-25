import style from "./header.module.css"
import user from "../../../assets/user.png"
function Header() {
    return ( 
        <>
        <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Sistema de Gestión Tutorial</h1>
              <p className="text-sm text-gray-600">
                Tutor(a): Rocio Crystal Hernández Camacho | Ingeniería en Software | Período: Agosto - Diciembre 2023
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
              </div>
              <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
                <img src={user} className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>
        </>
    );
}

export default Header;