import { useCallback, useEffect, useRef, useState } from 'react';
import ConfirmDialog from '@/components/ui/ConfirmDialog';

export default function useReminderConfirmation() {
  const [open, setOpen] = useState(false);
  const pendingConfirmation = useRef<((confirmed: boolean) => void) | null>(null);

  const askSent = useCallback(() => new Promise<boolean>((resolve) => {
    pendingConfirmation.current?.(false);
    pendingConfirmation.current = resolve;
    setOpen(true);
  }), []);

  const finishConfirmation = useCallback((confirmed: boolean) => {
    const resolve = pendingConfirmation.current;
    pendingConfirmation.current = null;
    setOpen(false);
    resolve?.(confirmed);
  }, []);

  useEffect(() => () => {
    pendingConfirmation.current?.(false);
    pendingConfirmation.current = null;
  }, []);

  const confirmationDialog = (
    <ConfirmDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen) setOpen(true);
        else finishConfirmation(false);
      }}
      title="Did you send this reminder on WhatsApp?"
      description="SplitLocal cannot detect whether WhatsApp sent the message. Confirm only after sending to add it to reminder history."
      confirmText="Yes, I sent it"
      cancelText="Cancel"
      onConfirm={() => finishConfirmation(true)}
    />
  );

  return { askSent, confirmationDialog };
}
