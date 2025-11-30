// src/pages/LoginPage.js
import { useState } from 'react';
import { Form, Button, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api, { LOGIN_ENDPOINT } from '../services/api';

function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setErrors({});
    setSuccessMessage('');
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    setSuccessMessage('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      // your backend accepts either username or email + password
      const payload = {
        email: formData.email,
        password: formData.password,
      };

      const response = await api.post(LOGIN_ENDPOINT, payload);

      // 🔥 your backend sends { jwt_token: '...' }
      const token =
        response.data?.jwt_token ||
        response.data?.token ||
        response.data?.data?.token ||
        null;

      if (!token) {
        setErrors({ api: 'No token received from server.' });
        setIsSubmitting(false);
        return;
      }

      // Save token to localStorage for authenticated requests
      localStorage.setItem('token', token);

      setSuccessMessage('Login successful! Redirecting to employees...');

      setTimeout(() => {
        navigate('/employees');
      }, 800);
    } catch (error) {
      console.error(error);
      if (error.response && error.response.data) {
        setErrors({
          api:
            error.response.data.message ||
            'Invalid credentials. Please try again.',
        });
      } else {
        setErrors({
          api: 'Network error. Please check backend server.',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="mx-auto mt-4" style={{ maxWidth: '500px' }}>
      <Card.Body>
        <Card.Title className="mb-4 text-center">Login</Card.Title>

        {successMessage && (
          <Alert variant="success">{successMessage}</Alert>
        )}

        {errors.api && (
          <Alert variant="danger">{errors.api}</Alert>
        )}

        <Form onSubmit={handleSubmit} noValidate>
          <Form.Group className="mb-3" controlId="loginEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              isInvalid={!!errors.email}
            />
            <Form.Control.Feedback type="invalid">
              {errors.email}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="loginPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              isInvalid={!!errors.password}
            />
            <Form.Control.Feedback type="invalid">
              {errors.password}
            </Form.Control.Feedback>
          </Form.Group>

          <div className="d-grid">
            <Button type="submit" variant="primary" disabled={isSubmitting}>
              {isSubmitting ? 'Logging in...' : 'Login'}
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default LoginPage;
