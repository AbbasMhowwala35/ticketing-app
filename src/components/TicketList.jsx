import TicketItem from "./TicketItem";
import { ListGroup, Card } from "react-bootstrap";

export default function TicketList({ tickets }) {
  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h5 className="mb-3">Ticket List</h5>
        {tickets.length === 0 ? (
          <p className="text-muted">No tickets found.</p>
        ) : (
          <ListGroup variant="flush">
            {tickets.map((ticket) => (
              <TicketItem key={ticket.id} ticket={ticket} />
            ))}
          </ListGroup>
        )}
      </Card.Body>
    </Card>
  );
}
