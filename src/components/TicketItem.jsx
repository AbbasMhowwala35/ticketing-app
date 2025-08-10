import { ListGroup, Badge } from "react-bootstrap";

export default function TicketItem({ ticket }) {
  const priorityColors = {
    Low: "success",
    Medium: "warning",
    High: "danger",
  };

  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-start">
      <div>
        <strong>{ticket.title}</strong>
        <div className="text-muted small">{ticket.description}</div>
      </div>
      <Badge bg={priorityColors[ticket.priority]}>{ticket.priority}</Badge>
    </ListGroup.Item>
  );
}
