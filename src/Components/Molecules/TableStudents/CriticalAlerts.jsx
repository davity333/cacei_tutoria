import warning from "../../../assets/warning.png"
function CriticalAlerts({students}) {
    return ( 
        <>
    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <img src={warning} className="h-5 w-5 text-red-500 mt-0.5" />
          <div>
            <h3 className="font-medium text-red-800">Estudiantes con alertas críticas</h3>
            <div className="mt-2 space-y-1">
              {students.filter(s => s.faltas >= 3 || s.status === 'Crítico').map(student => (
                <p key={student.id} className="text-sm text-red-700">
                  {student.nombre} - {student.faltas} faltas ({student.status})
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
        </>
    );
}

export default CriticalAlerts;