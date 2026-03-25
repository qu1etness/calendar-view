import type { ComponentProps, ReactNode } from "react"


interface INavLink extends ComponentProps<"a"> {
     label: string
     icon: ReactNode
}

const NavLink = ({ label, icon, ...props }: INavLink) => {
     return (
          <a
               href="#"
               className="p-4 w-full rounded-md flex items-center justify-start gap-3 hover:border-l-4 hover:border-chart-3 hover:bg-chart-4 [&_svg:not([class*='size-'])]:size-4 "
               {...props}
          >
               {icon}
               <span className="text-white text-sm">{label}</span>
          </a>
     )
}

export default NavLink