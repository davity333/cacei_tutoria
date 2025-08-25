import user from "../../../assets/userBlue.png"
import bell from "../../../assets/bell.png"
import si from "../../../assets/correct.png"
import no from "../../../assets/incorrect.png"
function ListStudents({students, getStudentPermission, getStatusColor}) {
    return ( 
        <>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Lista de Tutorados - Grupo 1C</h2>
          <p className="text-sm text-gray-600">Ingeniería en Software</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estudiante</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Matrícula</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Faltas</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Alertas</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Permiso</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((student) => {
                const permission = getStudentPermission(student.id);
                return (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <img src={user} className="h-4 w-4" />
                        </div>
                        <span className="font-medium text-gray-900">{student.nombre}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.matricula}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        student.faltas >= 3 ? 'bg-red-100 text-red-800' : 
                        student.faltas >= 2 ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-green-100 text-green-800'
                      }`}>
                        {student.faltas}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {student.alertas > 0 && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                          <img src={bell} className="h-3 w-3" />
                          {student.alertas}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(student.status)}`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {permission?.tienePermiso ? (
                          <div className="flex items-center gap-1">
                            <img src={si} className="h-4 w-4 text-green-600" />
                            <span className="text-xs text-green-600 font-medium">Sí</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1">
                            <img src={no} className="h-4 w-4 text-red-600" />
                            <span className="text-xs text-red-600 font-medium">No</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        //onClick={() => setSelectedStudent(student)}
                        className="cursor-pointer text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Ver perfil
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
        </>
     );
}

export default ListStudents;