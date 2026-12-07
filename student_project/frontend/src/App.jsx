import { useEffect, useState } from "react";
import { get_students } from "./services/student_api";
import Chatbot from "./components/Chatbot";

function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await get_students();
        setStudents(res.data.data); // matches { success: true, data: [...] }
      } catch (err) {
        console.error("Error fetching students:", err);
      }
    };

    fetchStudents();
  }, []);

  return (
    <div>
      <h1>Students</h1>
      {students.map((s) => (
        <div key={s._id}>
          <h3>{s.name}</h3>
          <p>{s.course} - Year {s.year}</p>
          {s.image?.url && <img src={s.image.url} alt={s.name} width={120} />}
        </div>
      ))}
      <Chatbot />
    </div>
  );
}

export default App;