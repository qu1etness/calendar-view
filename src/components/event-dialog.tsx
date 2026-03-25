import React, { useState } from "react"
import type { CalendarEvent } from "../hooks/use-events"

interface EventDialogProps {
     isOpen: boolean
     onClose: () => void
     onSave: (event: Omit<CalendarEvent, "id">) => void
     onDelete?: () => void
     initialEvent?: CalendarEvent | Partial<CalendarEvent>
}

const COLORS = [
     { name: "Blue", value: "#3b82f6" },
     { name: "Green", value: "#22c55e" },
     { name: "Red", value: "#ef4444" },
     { name: "Yellow", value: "#eab308" },
     { name: "Purple", value: "#a855f7" },
]

const EventDialog: React.FC<EventDialogProps> = ({ isOpen, onClose, onSave, onDelete, initialEvent }) => {
     const [title, setTitle] = useState(initialEvent?.title || "")
     const [color, setColor] = useState(initialEvent?.color || "#3b82f6")

     if (!isOpen) return null

     const handleSubmit = (e: React.FormEvent) => {
          e.preventDefault()
          if (!title || title.length > 30) return
          onSave({
               title,
               color,
               start: initialEvent?.start || new Date(),
               end: initialEvent?.end || new Date(),
          })
          onClose()
     }

     return (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-in fade-in">
               <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 border border-border">
                    <h2 className="text-xl font-bold mb-4">{initialEvent?.id ? "Edit Event" : "Create Event"}</h2>
                    <form onSubmit={handleSubmit}>
                         <div className="mb-4">
                              <label className="block text-sm font-medium mb-1">Title (max 30 symbols)</label>
                              <input
                                   autoFocus
                                   type="text"
                                   value={title}
                                   onChange={(e) => setTitle(e.target.value)}
                                   maxLength={30}
                                   className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-accent outline-none"
                                   placeholder="Event name"
                                   required
                              />
                              <p className="text-xs text-muted-foreground mt-1">{title.length}/30</p>
                         </div>

                         <div className="mb-6">
                              <label className="block text-sm font-medium mb-2">Color</label>
                              <div className="flex gap-2">
                                   {COLORS.map((c) => (
                                        <button
                                             key={c.value}
                                             type="button"
                                             onClick={() => setColor(c.value)}
                                             className={`w-8 h-8 rounded-full border-2 transition-all ${color === c.value ? "border-black scale-110" : "border-transparent"}`}
                                             style={{ backgroundColor: c.value }}
                                             title={c.name}
                                        />
                                   ))}
                              </div>
                         </div>

                         <div className="flex justify-between gap-3">
                              {onDelete && initialEvent?.id && (
                                   <button
                                        type="button"
                                        onClick={onDelete}
                                        className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
                                   >
                                        Delete
                                   </button>
                              )}
                              <div className="flex gap-3 ml-auto">
                                   <button
                                        type="button"
                                        onClick={onClose}
                                        className="px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors"
                                   >
                                        Cancel
                                   </button>
                                   <button
                                        type="submit"
                                        disabled={!title}
                                        className="px-4 py-2 bg-accent text-white rounded-lg hover:brightness-110 transition-colors font-bold disabled:opacity-50"
                                   >
                                        Save
                                   </button>
                              </div>
                         </div>
                    </form>
               </div>
          </div>
     )
}

export default EventDialog
