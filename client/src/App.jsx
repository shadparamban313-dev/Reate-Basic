import React from 'react'
import EventCard from './components/Eventcard'

function App  ()  {
    const events = [
    {
      id: 1,
      title: 'Music Night 2K26',
      image: "https://images.unsplash.com/photo-1792528832063-7ff425eee0aa?q=80&w=1228&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      month: 'Dec',
      date: '18',
      time: '6:00 PM',
      location: 'College Auditorium'
    },
    {
      id: 2,
      title: 'Tech Fest 2K26',
      image: "https://images.unsplash.com/photo-1792528832063-7ff425eee0aa?q=80&w=1228&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      month: 'Dec',
      date: '20',
      time: '10:00 AM',
      location: 'Main Block'
    },
    {
      id: 3,
      title: 'Design Workshop',
      image: "https://images.unsplash.com/photo-1792528832063-7ff425eee0aa?q=80&w=1228&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      month: 'Dec',
      date: '22',
      time: '2:00 PM',
      location: 'Seminar Hall'
    },
    {
      id: 4,
      title: 'Cultural Fest',
      image: "https://images.unsplash.com/photo-1792528832063-7ff425eee0aa?q=80&w=1228&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      month: 'Dec',
      date: '25',
      time: '5:00 PM',
      location: 'Open Auditorium'
    }
  ]
    
    return (
    <>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
            />
          ))}

        </div>
    </>
  )
}

export default App
