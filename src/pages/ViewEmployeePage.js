// src/pages/ViewEmployeePage.js
import { useLocation, useNavigate } from "react-router-dom";
import { Card, Button, Alert } from "react-bootstrap";
import { API_BASE_URL } from "../services/api";

function ViewEmployeePage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const employee = state?.employee;

  if (!employee) {
    return (
      <Alert variant="danger" className="mt-4">
        No employee data found. Please go back to the list.
        <div className="mt-3">
          <Button variant="secondary" onClick={() => navigate("/employees")}>
            Back to List
          </Button>
        </div>
      </Alert>
    );
  }

  const imageUrl = employee.profile_image
    ? `${API_BASE_URL}${employee.profile_image}`
    : null;

  return (
    <Card className="mx-auto mt-4" style={{ maxWidth: "600px" }}>
      <Card.Body>
        <h3 className="text-center mb-3">Employee Details</h3>

        {imageUrl && (
          <div className="d-flex justify-content-center mb-3">
            <img
              src={imageUrl}
              alt="Profile"
              style={{
                width: "140px",
                height: "140px",
                objectFit: "cover",
                borderRadius: "50%",
                border: "2px solid #ddd",
              }}
            />
          </div>
        )}

        <p><strong>First Name:</strong> {employee.first_name}</p>
        <p><strong>Last Name:</strong> {employee.last_name}</p>
        <p><strong>Email:</strong> {employee.email}</p>
        <p><strong>Position:</strong> {employee.position}</p>
        <p><strong>Department:</strong> {employee.department}</p>
        <p><strong>Salary:</strong> ${employee.salary}</p>
        <p>
          <strong>Date of Joining:</strong>{" "}
          {employee.date_of_joining
            ? new Date(employee.date_of_joining).toLocaleDateString()
            : ""}
        </p>

        <Button
          variant="secondary"
          className="w-100 mt-3"
          onClick={() => navigate("/employees")}
        >
          Back to List
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ViewEmployeePage;
