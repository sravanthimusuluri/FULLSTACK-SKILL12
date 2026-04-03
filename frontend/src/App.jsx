import axios from "axios";
import { useEffect, useState } from "react";
import AddStudent from "./AddStudent";
import StudentList from "./StudentList";

function App() {
  const [students, setStudents] = useState([]);

  const loadStudents = () => {
    axios.get("http://localhost:8082/students")
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const deleteStudent = (id) => {
    axios.delete("http://localhost:8082/students/" + id)
      .then(() => {
        loadStudents();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>
      <AddStudent loadStudents={loadStudents} />
      <StudentList students={students} deleteStudent={deleteStudent} />
    </div>
  );
}

export default App;