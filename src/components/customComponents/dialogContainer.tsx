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
    width?: string
};

const DialogContainer: React.FC<DialogContainerProps> = ({ width = "full", open, onOpenChange, title, children, footerButtons, headerClassName = '', contentClassName = '' }) => (
    <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className={`p-0 m-0 w-${width} ${contentClassName}`} style={{ maxWidth: '52rem', maxHeight: '70rem', width: '100%', margin: 'auto' }}>
            <DialogHeader className={`bg-customBlack2 rounded-t-lg p-4 text-white w-full ${headerClassName}`}>
                <h2>{title}</h2>
            </DialogHeader>
            <div className="px-8">
                {children}
            </div>
            <DialogFooter className="pb-8 px-8">
                {footerButtons}
            </DialogFooter>
        </DialogContent>
    </Dialog>
);

export default DialogContainer;
