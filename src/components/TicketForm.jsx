import { useState } from "react";
import { Form, FloatingLabel, Button } from "react-bootstrap";

export default function TicketForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    let formErrors = {};
    if (!title.trim()) formErrors.title = "Title is required";
    if (!description.trim()) formErrors.description = "Description is required";
    setErrors(formErrors);
    if (Object.keys(formErrors).length > 0) return;
    onAdd({ title, description, priority });
    setTitle("");
    setDescription("");
    setPriority("Low");
    setErrors({});
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    if (errors.title && e.target.value.trim()) {
      setErrors((prev) => ({ ...prev, title: null }));
    }
  };

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
    if (errors.description && e.target.value.trim()) {
      setErrors((prev) => ({ ...prev, description: null }));
    }
  };

  return (
    <div className="ticket-form">
      <Form onSubmit={handleSubmit} noValidate>
        <h2 className="mb-4">Create Ticket</h2>
        <Form.Group className="mb-3" controlId="formTicketTitle">
          <FloatingLabel label="Title">
            <Form.Control
              type="text"
              placeholder="Title"
              value={title}
              isInvalid={!!errors.title}
              onChange={handleTitleChange}
            />
            <Form.Control.Feedback type="invalid">
              {errors.title}
            </Form.Control.Feedback>
          </FloatingLabel>
        </Form.Group>
        <Form.Group className="mb-3" controlId="formTicketDesc">
          <FloatingLabel label="Description">
            <Form.Control
              as="textarea"
              placeholder="Description"
              value={description}
              style={{ height: "100px" }}
              isInvalid={!!errors.description}
              onChange={handleDescriptionChange}
            />
            <Form.Control.Feedback type="invalid">
              {errors.description}
            </Form.Control.Feedback>
          </FloatingLabel>
        </Form.Group>
        <Form.Group className="mb-3" controlId="formTicketPriority">
          <FloatingLabel label="Priority">
            <Form.Select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </Form.Select>
          </FloatingLabel>
        </Form.Group>

        <Button variant="primary" type="submit" className="w-100">
          Submit Ticket
        </Button>
      </Form>
    </div>
  );
}