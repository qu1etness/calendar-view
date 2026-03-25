import { useState, useEffect } from "react"

export interface CalendarEvent {
     id: string | number
     title: string
     start: Date
     end: Date
     color?: string
}

export const useEvents = () => {
     const [events, setEvents] = useState<CalendarEvent[]>(() => {
          const stored = localStorage.getItem("calendar_events")
          if (!stored) return []
          try {
               const parsed = JSON.parse(stored) as Array<Omit<CalendarEvent, 'start' | 'end'> & { start: string, end: string }>
               return parsed.map((e) => ({
                    ...e,
                    start: new Date(e.start),
                    end: new Date(e.end),
               }))
          } catch (e) {
               console.error("Failed to parse stored events", e)
               return []
          }
     })

     useEffect(() => {
          localStorage.setItem("calendar_events", JSON.stringify(events))
     }, [events])

     const addEvent = (event: Omit<CalendarEvent, "id">) => {
          const newEvent = { ...event, id: Date.now() }
          setEvents((prev) => [...prev, newEvent])
          return newEvent
     }

     const updateEvent = (id: string | number, updates: Partial<CalendarEvent>) => {
          setEvents((prev) => prev.map((e) => {
               if (e.id == id) {
                    const newEvent = { ...e, start: updates.start, end: updates.end }
                    return newEvent
               }
               return e
          }))
     }

     const deleteEvent = (id: string | number) => {
          setEvents((prev) => prev.filter((e) => e.id != id))
     }

     return {
          events,
          addEvent,
          updateEvent,
          deleteEvent,
          setEvents,
     }
}
