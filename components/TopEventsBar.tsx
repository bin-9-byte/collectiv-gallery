import React from 'react';
import { TOP_EVENTS } from '../data/events';

export const TopEventsBar: React.FC = () => {
  return (
    <div className="border-b border-gray-100 py-6 mb-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 md:gap-6 items-start">
        <div className="text-sm font-medium text-gray-900">Events</div>
        {TOP_EVENTS.map((event, idx) => (
          <div key={idx} className="flex flex-col">
            <h3 className="text-sm font-medium text-gray-900 leading-tight">{event.title}</h3>
            <p className="text-xs text-gray-500 italic mt-1">{event.date}</p>
            <a href="#" className="text-xs text-blue-600 mt-1 hover:underline">{event.type}</a>
          </div>
        ))}
      </div>
    </div>
  );
};