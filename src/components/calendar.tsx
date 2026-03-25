import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import type { EventInput } from '@fullcalendar/core'
import useCalendar from '../hooks/use-calendar'

import EventDialog from './event-dialog'
import './calendar.css'

export default function Calendar() {

     const { events, handleDateSelect, handleEventClick, handleEventChange, isDialogOpen, setIsDialogOpen, selectedEvent, handleSaveEvent, handleDeleteEvent } = useCalendar()

     return (
          <div className='calendar-container'>
               <div className='calendar-main'>
                    <h5>Calendar View</h5>
                    <FullCalendar
                         plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                         headerToolbar={{
                              left: 'today,prev,next',
                              center: 'title',
                              right: 'dayGridMonth,timeGridWeek,timeGridDay'
                         }}
                         buttonIcons={false}
                         initialView='dayGridMonth'

                         editable={true}
                         selectable={true}
                         selectMirror={true}
                         dayMaxEvents={true}
                         eventDurationEditable={true}
                         eventResizableFromStart={true}
                         fixedWeekCount={true}
                         events={events as EventInput[]}

                         select={handleDateSelect}
                         eventClick={handleEventClick}
                         eventChange={handleEventChange}
                         eventRemove={handleDeleteEvent}

                         eventTimeFormat={{
                              hour: 'numeric',
                              minute: '2-digit',
                              meridiem: false
                         }}
                    />
               </div>

               <EventDialog
                    key={isDialogOpen ? (selectedEvent?.id || 'new') : 'closed'}
                    isOpen={isDialogOpen}
                    onClose={() => setIsDialogOpen(false)}
                    onSave={handleSaveEvent}
                    onDelete={handleDeleteEvent}
                    initialEvent={selectedEvent || undefined}
               />
          </div>
     )
}