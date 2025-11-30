// src/pages/EditEmployeePage.js
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Form, Button, Alert, Card } from "react-bootstrap";
import api from "../services/api";

function EditEmployeePage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const employee = state?.employee || null;

  const [form, setForm] = useState(() => ({
    first_name: employee?.first_name || "",
    last_name: employee?.last_name || "",
    email: employee?.email || "",
    position: employee?.position || "",
    salary: employee?.salary || "",
    date_of_joining: employee?.date_of_joining
      ? employee.date_of_joining.substring(0, 10)
      : "",
    department: employee?.department || "",
  }));

  const [profileImage, setProfileImage] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProfileImage(e.target.files[0]);
    } else {
      setProfileImage(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!employee || !employee._id) {
      setError("Missing employee ID.");
      return;
    }

    try {
      const fd = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        fd.append(key, value);
      });

      if (profileImage) {
        fd.append("profile_image", profileImage);
      }

      await api.put(`/api/v1/emp/employees/${employee._id}`, fd);

      setSuccess("Employee updated successfully.");

      setTimeout(() => {
        navigate("/employees");
      }, 1200);
    } catch (err) {
      console.error(err);

      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.msg ||
        "Failed to update employee.";

      setError(msg);
    }
  };

  if (!employee) {
    return (
      <Alert variant="danger" className="mt-4">
        No employee data found. Please go back.
        <div className="mt-3">
          <Button variant="secondary" onClick={() => navigate("/employees")}>
            Back to List
          </Button>
        </div>
      </Alert>
    );
  }

  return (
    <Card className="mx-auto mt-4" style={{ maxWidth: "700px" }}>
      <Card.Body>
        <h3 className="mb-3 text-center">Update Employee</h3>

        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>First Name</Form.Label>
            <Form.Control
              type="text"
              name="first_name"
              value={form.first_name}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Last Name</Form.Label>
            <Form.Control
              type="text"
              name="last_name"
              value={form.last_name}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Position</Form.Label>
            <Form.Control
              type="text"
              name="position"
              value={form.position}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Salary</Form.Label>
            <Form.Control
              type="number"
              name="salary"
              value={form.salary}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Date of Joining</Form.Label>
            <Form.Control
              type="date"
              name="date_of_joining"
              value={form.date_of_joining}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Department</Form.Label>
            <Form.Control
              type="text"
              name="department"
              value={form.department}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Profile Picture (optional)</Form.Label>
            <Form.Control
              type="file"
              accept="image/png, image/jpeg"
              onChange={handleFileChange}
            />
          </Form.Group>

          <Button type="submit" className="w-100" variant="primary">
            Update Employee
          </Button>

          <Button
            variant="secondary"
            className="w-100 mt-2"
            onClick={() => navigate("/employees")}
          >
            Cancel
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default EditEmployeePage;
