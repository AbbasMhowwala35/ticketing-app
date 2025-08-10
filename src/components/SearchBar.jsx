import { Form } from "react-bootstrap";

export default function SearchBar({ searchTerm, onChange }) {
  return (
    <Form.Group className="mb-4" controlId="searchTickets">
      <Form.Control
        type="text"
        placeholder="🔍 Search tickets..."
        value={searchTerm}
        onChange={(e) => onChange(e.target.value)}
      />
    </Form.Group>
  );
}
