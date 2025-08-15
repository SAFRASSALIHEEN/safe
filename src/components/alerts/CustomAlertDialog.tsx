"use client";
import React, { ReactNode } from 'react'
import {
    AlertDialog,
    AlertDialogTrigger,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogFooter,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogCancel,
    AlertDialogAction,
} from "@/components/ui/alert-dialog";



interface CustomAlertDialogProps {
    triggerButton: ReactNode;
    title?: string;
    description?: string;
    actionButtonText: string;
    cancelButtonText?: string;
    onConfirm: () => void;
}


const DeleteAlertDialog = (
    {
        triggerButton,
        title = "Are you absolutely sure?",
        description = "This action cannot be undone.",
        actionButtonText,
        cancelButtonText = "Cancel",
        onConfirm,
    }: CustomAlertDialogProps
) => {

    


    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>{triggerButton}</AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    <AlertDialogDescription>{description}</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>{cancelButtonText}</AlertDialogCancel>
                    <AlertDialogAction asChild>
                        <button
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition cursor-pointer"
                            onClick={onConfirm}
                        >
                            {actionButtonText}
                        </button>
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}

export default DeleteAlertDialog