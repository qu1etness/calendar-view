import { useState, type SyntheticEvent } from "react"
import type { CalendarEvent } from "../hooks/use-events"
import InputField from "./ui/input-field"
import Button from "./ui/button"
import { Modal, ModalContent, ModalHeader, ModalFooter, ModalTitle } from "./ui/modal"
import { cn } from "../lib/utils"

interface EventDialogProps {
     isOpen: boolean
     onClose: () => void
     onSave: (event: Omit<CalendarEvent, "id">) => void
     onDelete?: () => void
     initialEvent?: CalendarEvent | Partial<CalendarEvent>
}

const colors = [
     { name: "Blue", value: "#3b82f6" },
     { name: "Green", value: "#22c55e" },
     { name: "Red", value: "#ef4444" },
     { name: "Yellow", value: "#eab308" },
     { name: "Purple", value: "#a855f7" },
]

const EventDialog = ({ isOpen, onClose, onSave, onDelete, initialEvent }: EventDialogProps) => {
     const [title, setTitle] = useState(initialEvent?.title || "")
     const [color, setColor] = useState(initialEvent?.color || "#3b82f6")

     const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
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
          <Modal isOpen={isOpen} onOpenChange={onClose}>
               <ModalContent>
                    <ModalHeader>
                         <ModalTitle>{initialEvent?.id ? "Edit Event" : "Create Event"}</ModalTitle>
                    </ModalHeader>

                    <form onSubmit={handleSubmit}>
                         <div className="p-4 space-y-2">
                              <InputField
                                   title={title}
                                   setTitle={setTitle}
                                   autoFocus
                                   placeholder="Event name"
                                   required
                              />
                              <div className="flex justify-end pr-1">
                                   <span className={cn("text-sm mt-1", title.length >= 30 ? "text-destructive" : "text-muted-foreground")}>
                                        {title.length}/30
                                   </span>
                              </div>

                              <div>
                                   <span className="block text-sm font-medium mb-3">Pick a color</span>
                                   <div className="flex gap-3">
                                        {colors.map((c) => (
                                             <Button
                                                  key={c.value}
                                                  type="button"
                                                  size="round"
                                                  onClick={() => setColor(c.value)}
                                                  className={`transition-all duration-200 ring-offset-2 ${color === c.value ? "ring-2 ring-black scale-110" : "hover:scale-105"}`}
                                                  style={{ backgroundColor: c.value }}
                                                  title={c.name}
                                             />
                                        ))}
                                   </div>
                              </div>
                         </div>

                         <ModalFooter>
                              {onDelete && initialEvent?.id && (
                                   <Button
                                        type="button"
                                        variant="danger"
                                        onClick={onDelete}
                                        className="mr-auto"
                                   >
                                        Delete
                                   </Button>
                              )}
                              <Button
                                   type="button"
                                   variant="primary"
                                   onClick={onClose}
                              >
                                   Cancel
                              </Button>
                              <Button
                                   type="submit"
                                   disabled={!title || title.length > 30}
                                   variant="primary"
                                   className="font-bold px-8 shadow-md"
                              >
                                   Save
                              </Button>
                         </ModalFooter>
                    </form>
               </ModalContent>
          </Modal>
     )
}

export default EventDialog
