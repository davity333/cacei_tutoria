import { Routes, Route } from 'react-router-dom';
import HeaderSections from '../Components/Organism/StudentsOrganism/HeaderSections';
import StudentsPage from '../Components/Pages/StudentsPage';
import LoginPage from '../Components/Pages/LoginPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path='/' element={<LoginPage />} />
      <Route path='/dashboard' element={<HeaderSections />}>
        <Route index element={<StudentsPage />} />
        <Route path='student-list' element={<StudentsPage />} />
      </Route>
    </Routes>
  );
}
