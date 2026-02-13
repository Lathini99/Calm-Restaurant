import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
} from '@/components/ui/dialog';

type InvoiceContainerProps = {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  footerButtons?: React.ReactNode;
  headerClassName?: string;
  contentClassName?: string;
};

const InvoiceContainer: React.FC<InvoiceContainerProps> = ({
  open,
  onOpenChange,
  title,
  children,
  footerButtons,
  headerClassName = '',
  contentClassName = '',
}) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent
      className={`max-w-[810px] max-h-[850px] p-0 m-auto overflow-auto ${contentClassName}`}
    >
      <DialogHeader
        className={`bg-customBlack2 rounded-t-lg text-white w-full ${headerClassName}`}
      >
        <h2>{title}</h2>
      </DialogHeader>
      <div className="p-0">{children}</div>
      <DialogFooter className="gap-2 px-10 pb-10">{footerButtons}</DialogFooter>
    </DialogContent>
  </Dialog>
);

export default InvoiceContainer;