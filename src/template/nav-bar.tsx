import type { ComponentProps, ReactNode } from "react"
import { House, ChartNoAxesColumn, Inbox, Package, FileText, Users, MessageSquare, Calendar, LifeBuoy, Settings } from 'lucide-react';
import NavLink from "../components/ui/navlink";

interface INavItem {
     label: string
     icon: ReactNode
}

const navItems: INavItem[] = [
     { label: "Home", icon: <House /> },
     { label: "Dashboard", icon: <ChartNoAxesColumn /> },
     { label: "Inbox", icon: <Inbox /> },
     { label: "Products", icon: <Package /> },
     { label: "Invoices", icon: <FileText /> },
     { label: "Customers", icon: <Users /> },
     { label: "Chat room", icon: <MessageSquare /> },
     { label: "Calendar", icon: <Calendar /> },
     { label: "Help Center", icon: <LifeBuoy /> },
     { label: "Settings", icon: <Settings /> },
]

const NavBar = ({ ...props }: ComponentProps<"nav">) => {
     return (
          <nav
               className="flex flex-col bg-chart-2 w-64 bg justify-start text-chart-1"
               {...props}
          >
               <h3 className="uppercase px-6 py-5 bg-chart-4 text-white bold text-sm">impeakable</h3>
               <ul className="flex flex-col w-full">
                    {navItems.map((item) => (
                         <NavLink
                              key={item.label}
                              label={item.label}
                              icon={item.icon}
                         />
                    ))}
               </ul>
          </nav>
     )
}

export default NavBar