import { useState } from "react";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import SearchBar from "./components/SearchBar";
import TicketCounter from "./components/TicketCounter";
import "./App.css";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const addTicket = (ticket) => {
    setTickets((prev) => [
      ...prev,
      { ...ticket, id: Date.now(), status: "open" }
    ]);
  };

  const filteredTickets = tickets.filter(
    (t) =>
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-bg">
      <div className="main-wrapper">
        <div className="search-wrap">
          <SearchBar searchTerm={searchTerm} onChange={setSearchTerm} />
        </div>
        <div className="ticket-container">
          <TicketForm onAdd={addTicket} />
          <div className="list-wrap">
            <TicketCounter tickets={tickets} />
            <TicketList tickets={filteredTickets} />
          </div>
        </div>
      </div>
    </div>
  );
}
