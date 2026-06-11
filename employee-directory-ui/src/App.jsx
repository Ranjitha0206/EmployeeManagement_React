import { useEffect, useState } from "react";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";

function App() {
    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = () => {
        fetch("https://localhost:7086/api/Employee")
            .then((response) => response.json())
            .then((data) => setEmployees(data))
            .catch((error) => console.error(error));
    };

    const deleteEmployee = async (id) => {
        await fetch(`https://localhost:7086/api/Employee/${id}`, {
            method: "DELETE",
        })
        fetchEmployees();
    }

    console.log(employees);
    return (
        <>
            <h1>Employee List</h1>
            <EmployeeForm onEmployeeAdded={fetchEmployees} selectedEmployee={selectedEmployee} />
            <EmployeeList employees={employees} onDelete={deleteEmployee} onEdit={setSelectedEmployee} />
        </>

    );
}

export default App;