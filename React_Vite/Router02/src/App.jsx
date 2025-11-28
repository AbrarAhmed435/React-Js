import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Navbar from "./Navbar";
import Login from "./Login";
import PageNotFound from "./pageNotFound";
import College from "./College";
import Student from "./Student";
import More from "./More";
import Department from "./Department";
import CollegeNav from "./CollegeNav";

function App() {
  return (
    <Routes>
      {/* Routes that include the Navbar */}
      <Route element={<Navbar />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Routes WITHOUT the Navbar */}
      <Route element={<CollegeNav />}>
        <Route path="/college" element={<College />}>
          <Route path="student" element={<Student />} />
          <Route path="department" element={<Department />} />
          <Route path="more" element={<More />} />
        </Route>
      </Route>

      {/* Catch-all route */}
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App;
