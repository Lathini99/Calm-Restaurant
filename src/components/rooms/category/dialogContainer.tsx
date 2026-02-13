import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogFooter } from "@/components/ui/dialog";

type DialogContainerProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: React.ReactNode;
    children: React.ReactNode;
    footerButtons?: React.ReactNode;
    headerClassName?: string;
    contentClassName?: string;
};

const DialogContainer: React.FC<DialogContainerProps> = ({ open, onOpenChange, title, children, footerButtons, headerClassName = '', contentClassName = '' }) => (
    <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className={` p-0 m-0 max-w-[750px] ${contentClassName}`}>
            <DialogHeader className={`bg-customBlack2 rounded-t-lg p-5 text-white w-full ${headerClassName}`}>
                <h2>{title}</h2>
            </DialogHeader>
            <div className="pt-5 px-8">
                {children}
            </div>
            <DialogFooter className="px-12 pb-14">
                {footerButtons}
            </DialogFooter>
        </DialogContent>
    </Dialog>
);

export default DialogContainer;
