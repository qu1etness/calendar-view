import { type ComponentProps, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from 'lucide-react';
import Button from "./button";
import createModalContext from "../../context/create-modal-context";

export interface IModalProps {
     children?: ReactNode;
     isOpen?: boolean;
     defaultOpen?: boolean;
     onOpenChange?(open: boolean): void;
     modal?: boolean;
}

const [ModalProvider, useModalContext] = createModalContext<IModalProps>();

const Modal = ({ children, ...props }: IModalProps) => {
     return (
          <ModalProvider {...props}>
               {children}
          </ModalProvider>
     );
}

const ModalHeader = ({ children, ...props }: ComponentProps<"div">) => {
     const context = useModalContext();
     const handleClose = () => context?.onOpenChange?.(false);

     return (
          <div
               {...props}
               className="flex items-center justify-between p-4 border-b border-border mb-4"
          >
               <div className="font-semibold text-lg">{children}</div>
               <Button onClick={handleClose} variant="ghost" size="round" className="text-foreground/50 hover:text-foreground">
                    <X size={20} />
               </Button>
          </div>
     )
}

const ModalTitle = ({ children, ...props }: ComponentProps<"div">) => {
     return (
          <div {...props} className="text-xl font-bold">
               {children}
          </div>
     )
}

const ModalDescription = ({ children, ...props }: ComponentProps<"div">) => {
     return (
          <div {...props} className="px-4 mb-4 text-sm text-muted-foreground leading-relaxed">
               {children}
          </div>
     )
}

const ModalTrigger = ({ children, ...props }: ComponentProps<"div">) => {
     const context = useModalContext();
     const handleOpen = () => context?.onOpenChange?.(true);

     return (
          <div onClick={handleOpen} {...props} className="cursor-pointer">
               {children}
          </div>
     )
}

const ModalContent = ({ children, ...props }: ComponentProps<"div">) => {
     const { isOpen, onOpenChange } = useModalContext();

     const handleBackdropClick = (e: React.MouseEvent) => {
          if (e.target === e.currentTarget) {
               onOpenChange?.(false);
          }
     };

     if (!isOpen) return null;

     return createPortal(
          <div
               className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-[10000] flex justify-center items-center p-4"
               onClick={handleBackdropClick}
          >
               <div
                    {...props}
                    className="relative w-full max-w-[600px] bg-white rounded-xl shadow-2xl z-[1001] overflow-hidden"
               >
                    {children}
               </div>
          </div>,
          document.body
     )
}

const ModalFooter = ({ children, ...props }: ComponentProps<"div">) => {
     return (
          <div
               {...props}
               className="flex justify-end gap-2 items-center p-4 mt-4 bg-chart-1/30 border-t border-border"
          >
               {children}
          </div>
     )
}

export { Modal, ModalHeader, ModalTrigger, ModalDescription, ModalTitle, ModalContent, ModalFooter };