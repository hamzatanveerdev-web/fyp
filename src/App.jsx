import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StudentLogin from './StudentLogin';
import Home from './Home';
import CourseNotes from './CourseNotes';
import './App.css';
import NavBar from './NavBar';
import PrintOrder from './PrintOrder';
import NewNotesUpload from './NewNotesUpload';
import BrillientNotes from './BrillientNotes';

function App() {

  return (
    <Router>
      <div className="min-h-screen bg-[#EFF7FF]">

        <NavBar />

        <Routes>
          <Route path="/" element={<StudentLogin />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/CourseNotes" element={<CourseNotes />} />
          <Route path="/PrintOrder" element={<PrintOrder />} />
          <Route path="/NewNotesUpload" element={<NewNotesUpload />} />
          <Route path="/BrilliantNotes" element={<BrillientNotes />} />
        </Routes>

      </div>
    </Router>
  );
}

export default App;