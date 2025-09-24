// components/ui/use-toast.tsx
"use client";

import * as React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { cn } from "@/lib/utils"; // optional helper for classNames

const ToastProvider = ToastPrimitive.Provider;

function Toast({ className, ...props }: ToastPrimitive.ToastProps) {
  return <ToastPrimitive.Root className={cn("bg-gray-900 text-white p-4 rounded-lg shadow-lg", className)} {...props} />;
}

function ToastTitle({ className, ...props }: ToastPrimitive.ToastTitleProps) {
  return <ToastPrimitive.Title className={cn("font-semibold text-sm", className)} {...props} />;
}

function ToastDescription({ className, ...props }: ToastPrimitive.ToastDescriptionProps) {
  return <ToastPrimitive.Description className={cn("text-sm text-gray-200", className)} {...props} />;
}

function ToastAction({ className, ...props }: ToastPrimitive.ToastActionProps) {
  return <ToastPrimitive.Action className={cn("text-blue-400", className)} {...props} />;
}

function ToastViewport(props: ToastPrimitive.ToastViewportProps) {
  return <ToastPrimitive.Viewport className="fixed bottom-0 right-0 p-6 w-[320px] z-[9999]" {...props} />;
}

// Hook for easier usage
export function useToast() {
  const [open, setOpen] = React.useState(false);
  const [toastProps, setToastProps] = React.useState<any>({});

  const toast = ({ title, description, variant = "default" }: any) => {
    setToastProps({ title, description, variant });
    setOpen(true);
  };

  const ToastComponent = () => (
    <ToastProvider>
      <Toast open={open} onOpenChange={setOpen}>
        <ToastTitle>{toastProps.title}</ToastTitle>
        <ToastDescription>{toastProps.description}</ToastDescription>
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );

  return { toast, ToastComponent };
}

export { ToastProvider, Toast, ToastTitle, ToastDescription, ToastAction, ToastViewport };
