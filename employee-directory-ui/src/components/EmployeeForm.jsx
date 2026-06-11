import { useEffect, useState } from "react";

function EmployeeForm({ onEmployeeAdded, selectedEmployee }) {
    const [name, setName] = useState("");
    const [department, setDepartment] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        if (selectedEmployee) {
            setName(selectedEmployee.name);
            setDepartment(selectedEmployee.department);
            setEmail(selectedEmployee.email);
        }
    }, [selectedEmployee]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const employee = { name, department, email };
        if (selectedEmployee) {
            await fetch(`https://localhost:7086/api/EMployee/${selectedEmployee.id}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        id: selectedEmployee.id,
                        name,
                        department,
                        email
                    })
                }
            );
        }
        else {
            await fetch("https://localhost:7086/api/Employee", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(employee),
            });
        }


        onEmployeeAdded();

        setName("");
        setDepartment("");
        setEmail("");
        setSelectedEmployee(null);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Name</label>
                <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                <label>Department</label>
                <select value={department} onChange={(e) => setDepartment(e.target.value)} >
                    <option value="">Select</option>
                    <option value="HR">HR</option>
                    <option value="IT">IT</option>
                    <option value="Sales">Sales</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Finance">Finance</option>
                </select>
                <label>Email</label>
                <input type="text" placeholder="Enail" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <button type="submit">{selectedEmployee ? "Update Employee" : "Add Employee"}</button>
        </form>
    );
}
export default EmployeeForm;