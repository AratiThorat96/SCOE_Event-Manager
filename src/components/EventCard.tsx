import { Link } from 'react-router-dom';
import { EventItem } from '../types';
import './EventCard.css';

interface EventCardProps {
  event: EventItem;
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <article className="event-card">
      <img src={event.image} alt={event.title} />
      <div className="event-card-body">
        <div className="event-meta-top">
          <span className="pill">{event.category}</span>
          <span className="muted">
            {event.attendees}/{event.capacity} joined
          </span>
        </div>
        <h3>{event.title}</h3>
        <p>{event.summary}</p>
        <div className="event-meta">
          <span>{event.date}</span>
          <span>{event.location}</span>
        </div>
        <div className="event-actions">
          <Link className="button primary small" to={`/events/${event.id}`}>
            View details
          </Link>
          <Link className="button ghost small" to={`/register/${event.id}`}>
            Register
          </Link>
        </div>
      </div>
    </article>
  );
}
