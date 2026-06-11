
import { FaEdit, FaTrash } from "react-icons/fa";
import "./EmployeeList.css";
function EmployeeList({ employees, onDelete, onEdit }) {
    return (
        <table border="1">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Email</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {employees.map((employee) => (
                    <tr key={employee.id}>
                        <td>{employee.id}</td>
                        <td>{employee.name}</td>
                        <td>{employee.department}</td>
                        <td>{employee.email}</td>

                        <td>
                            <button className="action-btn edit-btn" onClick={() => onEdit(employee)}><FaEdit /></button>
                            <button className="action-btn delete-btn" onClick={() => {
                                if (window.confirm("Delete this employee?")) {
                                    onDelete(employee.id);
                                }
                            }}
                            >
                                <FaTrash /></button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}


export default EmployeeList;