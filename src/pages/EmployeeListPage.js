// src/pages/EmployeeListPage.js
import { useEffect, useState } from 'react';
import { Table, Button, Alert, Spinner, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api, { EMPLOYEES_ENDPOINT } from '../services/api';

function EmployeeListPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  const navigate = useNavigate();

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError('');
      setActionMessage('');

      const response = await api.get(EMPLOYEES_ENDPOINT);

      // Flexible: [] or { data: [] } or { employees: [] }
      const raw = Array.isArray(response.data)
        ? response.data
        : response.data.data || response.data.employees || [];

      // 🔥 Normalize ID so every employee has _id
      const data = raw.map((emp) => ({
        ...emp,
        _id: emp._id || emp.id || emp.eid || emp.employee_id || emp.emp_id,
      }));

      setEmployees(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load employees. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAddEmployee = () => {
    navigate('/employees/add');
  };

  // pass whole employee as state
  const handleView = (emp) => {
    navigate(`/employees/${emp._id}`, { state: { employee: emp } });
  };

  const handleEdit = (emp) => {
    navigate(`/employees/${emp._id}/edit`, { state: { employee: emp } });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;

    try {
      await api.delete(EMPLOYEES_ENDPOINT, {
        params: { eid: id },
      });
      setActionMessage('Employee deleted successfully.');
      fetchEmployees();
    } catch (err) {
      console.error(err);
      setError('Failed to delete employee. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading employees...</span>
        </Spinner>
      </div>
    );
  }

  return (
    <div>
      <Row className="align-items-center mb-3">
        <Col>
          <h2>Employees List</h2>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={handleAddEmployee}>
            Add Employee
          </Button>
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" onClose={() => setError('')} dismissible>
          {error}
        </Alert>
      )}

      {actionMessage && (
        <Alert
          variant="success"
          onClose={() => setActionMessage('')}
          dismissible
        >
          {actionMessage}
        </Alert>
      )}

      {employees.length === 0 ? (
        <p>No employees found. Click "Add Employee" to create one.</p>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>First name</th>
              <th>Last name</th>
              <th>Email</th>
              <th>Position</th>
              <th>Department</th>
              <th>Date of Joining</th>
              <th style={{ width: '220px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, index) => (
              <tr key={emp._id || index}>
                <td>{index + 1}</td>
                <td>{emp.first_name}</td>
                <td>{emp.last_name}</td>
                <td>{emp.email}</td>
                <td>{emp.position}</td>
                <td>{emp.department}</td>
                <td>
                  {emp.date_of_joining
                    ? new Date(emp.date_of_joining).toLocaleDateString()
                    : ''}
                </td>
                <td>
                  <div className="d-flex gap-2 flex-wrap">
                    <Button
                      size="sm"
                      variant="info"
                      onClick={() => handleView(emp)}
                    >
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="warning"
                      onClick={() => handleEdit(emp)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(emp._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default EmployeeListPage;
