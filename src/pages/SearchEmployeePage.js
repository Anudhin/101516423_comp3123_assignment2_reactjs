// src/pages/SearchEmployeePage.js
import { useState } from "react";
import { Form, Button, Card, Alert, Table } from "react-bootstrap";
import api, { EMPLOYEES_ENDPOINT } from "../services/api";

function SearchEmployeePage() {
  const [filters, setFilters] = useState({
    department: "",
    position: "",
  });

  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setSearched(false);
    setLoading(true);

    try {
      const response = await api.get(EMPLOYEES_ENDPOINT);

      const all = Array.isArray(response.data)
        ? response.data
        : response.data.data || response.data.employees || [];

      const dep = filters.department.trim().toLowerCase();
      const pos = filters.position.trim().toLowerCase();

      const filtered = all.filter((emp) => {
        const empDep = (emp.department || "").toLowerCase();
        const empPos = (emp.position || "").toLowerCase();

        let ok = true;

        if (dep) {
          ok = ok && empDep.includes(dep);
        }

        if (pos) {
          ok = ok && empPos.includes(pos);
        }

        return ok;
      });

      setResults(filtered);
      setSearched(true);
    } catch (err) {
      console.error(err);
      setError("Failed to search employees. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Card className="mb-4">
        <Card.Body>
          <h3 className="mb-3 text-center">Search Employees</h3>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSearch}>
            <Form.Group className="mb-3">
              <Form.Label>Department</Form.Label>
              <Form.Control
                type="text"
                name="department"
                value={filters.department}
                onChange={handleChange}
                placeholder="e.g. IT, HR, Finance"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Position</Form.Label>
              <Form.Control
                type="text"
                name="position"
                value={filters.position}
                onChange={handleChange}
                placeholder="e.g. Developer, Manager"
              />
            </Form.Group>

            <Button
              type="submit"
              variant="primary"
              className="w-100"
              disabled={loading}
            >
              {loading ? "Searching..." : "Search"}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {searched && (
        <>
          <h4>Search Results</h4>

          {results.length === 0 ? (
            <p>No employees found for given criteria.</p>
          ) : (
            <Table striped bordered hover responsive className="mt-3">
              <thead>
                <tr>
                  <th>#</th>
                  <th>First name</th>
                  <th>Last name</th>
                  <th>Email</th>
                  <th>Position</th>
                  <th>Department</th>
                  <th>Date of Joining</th>
                </tr>
              </thead>
              <tbody>
                {results.map((emp, index) => (
                  <tr key={emp._id || emp.id || index}>
                    <td>{index + 1}</td>
                    <td>{emp.first_name}</td>
                    <td>{emp.last_name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.position}</td>
                    <td>{emp.department}</td>
                    <td>
                      {emp.date_of_joining
                        ? new Date(emp.date_of_joining).toLocaleDateString()
                        : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </>
      )}
    </div>
  );
}

export default SearchEmployeePage;
