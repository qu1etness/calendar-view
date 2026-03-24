import Header from "../template/header"
import NavBar from "../template/nav-bar"
import type { ComponentProps } from "react"

const MainLayout = ({ children, ...props }: ComponentProps<"div">) => {
     return (
          <div {...props}>
               <Header />
               <>
                    <NavBar />
                    <main>
                         {children}
                    </main>
               </>
          </div>
     )
}

export default MainLayout