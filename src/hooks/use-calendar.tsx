import { useState } from "react"
import type { CalendarEvent } from "./use-events"
import type { DateSelectArg, EventClickArg, EventChangeArg } from "@fullcalendar/core"
import { useEvents } from "./use-events"


const useCalendar = () => {
     const [isDialogOpen, setIsDialogOpen] = useState(false)
     const { events, addEvent, updateEvent, deleteEvent } = useEvents()
     const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)

     const handleDateSelect = (selectInfo: DateSelectArg) => {
          setSelectedEvent({
               id: '',
               title: '',
               start: selectInfo.start,
               end: selectInfo.end,
               color: '#3b82f6'
          })
          setIsDialogOpen(true)
     }

     const handleEventClick = (clickInfo: EventClickArg) => {
          setSelectedEvent({
               id: clickInfo.event.id,
               title: clickInfo.event.title,
               start: clickInfo.event.start!,
               end: clickInfo.event.end || clickInfo.event.start!,
               color: clickInfo.event.backgroundColor
          } as CalendarEvent)
          setIsDialogOpen(true)
     }

     const handleSaveEvent = (data: Omit<CalendarEvent, 'id'>) => {
          if (selectedEvent?.id) {
               updateEvent(selectedEvent.id, data)
          } else {
               addEvent(data)
          }
          setIsDialogOpen(false)
     }

     const handleDeleteEvent = () => {
          if (selectedEvent?.id) {
               deleteEvent(selectedEvent.id)
               setIsDialogOpen(false)
          }
     }

     const handleEventChange = (changeInfo: EventChangeArg) => {
          updateEvent(changeInfo.event.id, {
               start: changeInfo.event.start!,
               end: changeInfo.event.end!,
               title: changeInfo.event.title,
               color: changeInfo.event.backgroundColor
          })
     }

     return {
          isDialogOpen,
          setIsDialogOpen,
          events,
          addEvent,
          updateEvent,
          deleteEvent,
          selectedEvent,
          setSelectedEvent,
          handleDateSelect,
          handleEventClick,
          handleSaveEvent,
          handleDeleteEvent,
          handleEventChange,
     }
}

export default useCalendar