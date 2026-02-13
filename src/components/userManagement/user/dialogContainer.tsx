import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogFooter } from "@/components/ui/dialog";

type DialogContainerProps = {
    open: boolean;
    onOpenChange?: (open: boolean) => void;
    title: React.ReactNode;
    children: React.ReactNode;
    footerButtons?: React.ReactNode;
    headerClassName?: string;
    contentClassName?: string;
    onClose?: () => void; 
};

const DialogContainer: React.FC<DialogContainerProps> = ({ open, onOpenChange, title, children, footerButtons, headerClassName = '', contentClassName = '', onClose }) => (
    <div className='w-full h-full relative'>
        <Dialog open={open} onOpenChange={onOpenChange} >
            <DialogContent className={`max-w-[1095px] p-0  m-0 ${contentClassName}`} onClose={onClose}>
                <DialogHeader className={`bg-customBlack2 rounded-t-lg text-white w-full ${headerClassName}`}>
                    <h2>{title}</h2>
                </DialogHeader>
                <div className="p-10">
                    {children}
                </div>
                <DialogFooter className="px-10 pb-10 gap-2">
                    {footerButtons}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </div>
);

export default DialogContainer;
