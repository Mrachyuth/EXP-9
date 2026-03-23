import React, { useEffect, useState } from "react";
import { getEmployees } from "../services/api";

function EmployeeList() {

  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    getEmployees().then(response => {
      setEmployees(response.data);
    });
  }, []);

  return (
    <div>
      <h2>Company Employees</h2>

      <ul>
        {employees.map(emp => (
          <li key={emp.id}>
            {emp.name} - {emp.department}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default EmployeeList;
