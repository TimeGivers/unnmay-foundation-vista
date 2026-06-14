import { useState } from 'react';
import DummyRazorpayModal from './DummyRazorpayModal';

// Donate trigger button. The caller styles the button; clicking it opens the
// checkout with its own contact/amount capture, so any page can collect a
// donation (individual 80G or corporate CSR) on its own.

interface Props {
  children: React.ReactNode;
  className?: string;
  presetAmount?: number;
  presetType?: 'individual' | 'csr';
  allowType?: boolean;
}

export default function DonateButton({
  children, className, presetAmount = 197, presetType = 'individual', allowType = true,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      <DummyRazorpayModal
        open={open}
        onClose={() => setOpen(false)}
        amount={presetAmount}
        name=""
        email=""
        donorType={presetType}
        collectDetails
        allowType={allowType}
      />
    </>
  );
}
