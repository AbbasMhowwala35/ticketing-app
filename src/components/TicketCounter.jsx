import { Alert } from "react-bootstrap";

export default function TicketCounter({ tickets }) {
  const openCount = tickets.filter(
    (ticket) => ticket.status && ticket.status.toLowerCase() !== "closed"
  ).length;
  return (
    <Alert variant="info" className="mb-3">
      You have <strong>{openCount}</strong> open tickets
    </Alert>
  );
}
