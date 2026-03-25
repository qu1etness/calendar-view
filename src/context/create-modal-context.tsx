import { createContext, useContext, type ReactNode } from "react";

type IModalProviderProps<T> = T & {
     children: ReactNode;
};

const createModalContext = <T,>() => {
     const ModalContext = createContext<T | null>(null);

     const ModalProvider = ({ children, ...props }: IModalProviderProps<T>) => {
          return (
               <ModalContext value={props as T}>
                    {children}
               </ModalContext>
          );
     }

     const useModalContext = () => {
          const context = useContext(ModalContext);
          if (context === undefined || context === null) {
               throw new Error("useModalContext must be used within a ModalProvider");
          }
          return context;
     }

     return [ModalProvider, useModalContext] as const;
}

export default createModalContext;
