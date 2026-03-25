import type { ComponentProps } from "react"
import { cn } from "../../lib/utils"

interface InputFieldProps extends ComponentProps<'input'> {
     title: string
     setTitle: (title: string) => void
}

const InputField = ({ title, setTitle, ...props }: InputFieldProps) => {
     return (
          <label className="block text-sm font-medium mb-1">
               <span>Title (max 30 symbols)</span>
               <input
                    {...props}
                    className={cn("w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-accent outline-none mt-1", props.className)}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={30}
               />
          </label>
     )
}

export default InputField