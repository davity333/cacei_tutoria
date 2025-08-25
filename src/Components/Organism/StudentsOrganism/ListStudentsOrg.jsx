import CriticalAlerts from "../../Molecules/TableStudents/CriticalAlerts";
import ListStudents from "../../Molecules/TableStudents/ListStudents";

function ListStudentsOrg() {
    const students = [
    { id: 1, matricula: '233381', nombre: 'Martínez Castillo Ángel Gabriel', grupo: '1C', faltas: 3, alertas: 2, status: 'En riesgo' },
    { id: 2, matricula: '233365', nombre: 'Mendoza Ramírez Christian Raúl', grupo: '1C', faltas: 1, alertas: 0, status: 'Activo' },
    { id: 3, matricula: '233434', nombre: 'Ovando Melgar Arath', grupo: '1C', faltas: 0, alertas: 1, status: 'Activo' },
    { id: 4, matricula: '233399', nombre: 'Pozo Nulutahua Jorge Adid', grupo: '1C', faltas: 2, alertas: 1, status: 'Advertencia' },
    { id: 5, matricula: '233380', nombre: 'Ramírez Santana Alexia Vanelli', grupo: '1C', faltas: 0, alertas: 0, status: 'Activo' },
    { id: 6, matricula: '233408', nombre: 'Rojas López Keren', grupo: '1C', faltas: 1, alertas: 0, status: 'Activo' },
    { id: 7, matricula: '233395', nombre: 'Roque García Luis Alberto', grupo: '1C', faltas: 4, alertas: 3, status: 'Crítico' },
    { id: 8, matricula: '233428', nombre: 'Valencia Díaz Carlos Daniel', grupo: '1C', faltas: 0, alertas: 0, status: 'Activo' },
    { id: 9, matricula: '233793', nombre: 'Valentí Ruiz Alicia Montserrat', grupo: '1C', faltas: 1, alertas: 1, status: 'Activo' },
    { id: 10, matricula: '233409', nombre: 'Velasco Gómez Leonardo Daniel', grupo: '1C', faltas: 2, alertas: 1, status: 'Advertencia' }
  ];

  // Datos de permisos por estudiante
  const permissionsData = [
    { estudianteId: 1, tienePermiso: false, fechaSolicitud: null, motivo: null },
    { estudianteId: 2, tienePermiso: true, fechaSolicitud: '2024-08-15', motivo: 'Cita médica' },
    { estudianteId: 3, tienePermiso: false, fechaSolicitud: null, motivo: null },
    { estudianteId: 4, tienePermiso: true, fechaSolicitud: '2024-08-18', motivo: 'Tramite personal' },
    { estudianteId: 5, tienePermiso: true, fechaSolicitud: '2024-08-20', motivo: 'Asunto familiar' },
    { estudianteId: 6, tienePermiso: false, fechaSolicitud: null, motivo: null },
    { estudianteId: 7, tienePermiso: false, fechaSolicitud: null, motivo: null },
    { estudianteId: 8, tienePermiso: true, fechaSolicitud: '2024-08-16', motivo: 'Cita médica' },
    { estudianteId: 9, tienePermiso: true, fechaSolicitud: '2024-08-19', motivo: 'Trabajo' },
    { estudianteId: 10, tienePermiso: false, fechaSolicitud: null, motivo: null }
  ];
  
    const getStatusColor = (status) => {
    switch (status) {
      case 'Activo': return 'bg-green-100 text-green-800';
      case 'Advertencia': return 'bg-yellow-100 text-yellow-800';
      case 'En riesgo': return 'bg-orange-100 text-orange-800';
      case 'Crítico': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStudentPermission = (studentId) => {
    return permissionsData.find(p => p.estudianteId === studentId);
  };
    return ( 
        <>
        <div className="px-8 space-y-5">
            <CriticalAlerts students={students}></CriticalAlerts>
            <ListStudents students={students} getStudentPermission={getStudentPermission} getStatusColor={getStatusColor}></ListStudents>
        </div>
        </>
    );
}

export default ListStudentsOrg;