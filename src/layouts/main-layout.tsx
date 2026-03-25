import Header from "../template/header"
import NavBar from "../template/nav-bar"
import type { ComponentProps } from "react"

const MainLayout = ({ children, ...props }: ComponentProps<"div">) => {
     return (
          <div
               className="flex w-full min-h-screen "
               {...props}
          >
               <NavBar />
               <div className="flex-1">
                    <Header />
                    <main className="flex-1 bg-secondary">
                         {children}
                    </main>
               </div>
          </div>
     )
}

export default MainLayout