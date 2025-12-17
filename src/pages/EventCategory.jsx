import { useParams } from "react-router-dom";
import { events } from "../data/eventsData";

export default function EventCategory() {
  const { type } = useParams();

  return (
    <div className="page-content container">
      <h2 className="text-center mb-4 text-uppercase">{type} Events</h2>

      <div className="row">
        {events[type]?.map((event, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className="card bg-dark text-light h-100">
              <div className="card-body text-center">
                <h5>{event}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
