import React from "react";
import { TriangleAlert } from 'lucide-react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button, ButtonProps } from "@/components/ui/button";

type ConfirmDialogProps = {
    triggerButtonContent: React.ReactNode;
    dialogTitle: string;

    onConfirm?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
    confirmText?: string;
    cancelText?: string;
    triggerButtonProps?: ButtonProps;
    confirmButtonProps?: ButtonProps;
    cancelButtonProps?: ButtonProps;
};

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
    triggerButtonContent,
    dialogTitle,
    onConfirm,
    confirmText = "Delete",
    cancelText = "Cancel",
    triggerButtonProps = {},
    confirmButtonProps = {},
    cancelButtonProps = {},
}) => {
    return (
        <AlertDialog >

            <AlertDialogTrigger asChild>
                <Button {...triggerButtonProps}>

                    {triggerButtonContent}
                </Button>
            </AlertDialogTrigger >
            <AlertDialogContent className="gap-5 py-16">
                <AlertDialogHeader className="flex items-center gap-2 ">
                    <TriangleAlert className="bg-[#D11648] bg-opacity-20 py-3 h-[67px] w-[67px] rounded-full text-[#D11648]" />
                    <AlertDialogTitle>{dialogTitle}</AlertDialogTitle>
                </AlertDialogHeader>
                <AlertDialogFooter className="flex justify-center gap-[16px] items-center w-full sm:justify-center">
                    <AlertDialogAction className="hover:opacity-75 capitalize rounded-lg font-inter px-2 py-2 w-32 bg-[#C3375F] hover:bg-[#C3375F]"
                        {...confirmButtonProps}
                        onClick={(e) => {
                            e.stopPropagation();
                            if (onConfirm) onConfirm(e);
                        }}
                    >
                        {confirmText}
                    </AlertDialogAction>
                    <AlertDialogCancel {...cancelButtonProps} className="hover:opacity-75 capitalize rounded-lg font-inter px-2 py-2 w-32 bg-[#111827]hover:bg-[#111827]">
                        {cancelText}
                    </AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};
