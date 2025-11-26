import React from 'react';
import { Event } from '../types/event';

interface EventListProps {
  title: string;
  events: Event[];
}

export const EventList: React.FC<EventListProps> = ({ title, events }) => {
  return (
    <div className="mb-16">
      {title && <h3 className="text-xl md:text-2xl font-medium mb-8 text-gray-900">{title}</h3>}
      {/* Changed to grid-cols-2 on mobile based on Image 6 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-4 md:gap-x-6">
        {events.map((event, idx) => (
          <div key={idx} className="flex flex-col">
            <h4 className="text-sm font-medium text-gray-900 leading-tight">{event.title}</h4>
            <p className="text-xs text-gray-500 italic mt-1">{event.date}</p>
            <a href="#" className="text-xs text-blue-600 mt-2 hover:underline">{event.type}</a>
          </div>
        ))}
      </div>
    </div>
  );
};