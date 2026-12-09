import React from 'react'
import { IoTimeOutline, IoLocationOutline } from 'react-icons/io5'
import { FaArrowRight } from 'react-icons/fa'

const EventCard = ({ event }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden border border-gray-300 shadow-sm">

      {/* Event Image */}
      <div className="relative">

        <img
          src={event.image}
          alt={event.title}
          className="w-full h-36 object-cover"
        />

        {/* Date Badge */}
        <div className="absolute top-3 left-3 bg-black/80 text-white rounded-full w-14 h-14 flex flex-col items-center justify-center">
          <span className="text-lg font-semibold">
            {event.month}
          </span>
          <span className="text-sm">
            {event.date}
          </span>
        </div>

      </div>

      {/* Event Details */}
      <div className="p-3">

        <h2 className="text-lg font-bold text-black mb-2">
          {event.title}
        </h2>

        {/* Time and Location */}
        <div className="flex justify-between items-center text-sm mb-3">

          <div className="flex items-center gap-2">
            <IoTimeOutline size={21} />
            <span>{event.time}</span>
          </div>

          <div className="flex items-center gap-2">
            <IoLocationOutline size={21} />
            <span>{event.location}</span>
          </div>

        </div>

        {/* View Details Button */}
        <div className="flex justify-center">

          <button
            onClick={() => event.onDetails?.(event)}
            className="bg-[#E9C99B] hover:bg-[#D8B786] px-5 py-1 rounded-full flex items-center justify-center gap-6 w-1/2"
          >
            <span>View Details</span>
            <FaArrowRight />
          </button>

        </div>

      </div>

    </div>
  )
}

export default EventCard