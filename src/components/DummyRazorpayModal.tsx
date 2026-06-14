import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// Razorpay-style checkout used as a placeholder until live keys are wired in.
// Walks through contact capture, method selection, processing, and a
// success/failure outcome with a retry option. No SDK or backend, no real
// money is moved.

const RZP_NAVY = '#0C2451';
const RZP_BLUE = '#3395FF';
const GREEN    = '#0E9F6E';
const RED      = '#E02424';

type Method = 'upi' | 'card' | 'netbanking';
type Screen = 'details' | 'method' | 'processing' | 'success' | 'failed';

interface Props {
  open: boolean;
  onClose: () => void;
  amount: number;
  name: string;
  email: string;
  donorType: 'individual' | 'csr' | string;
  // When true, the modal opens on a contact/amount form first (standalone use).
  collectDetails?: boolean;
  // When true, the details step lets the donor switch between Individual / CSR.
  allowType?: boolean;
}

const banks = ['HDFC Bank', 'State Bank of India', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra', 'Punjab National Bank'];
const failReasons = [
  'Payment was declined by your bank. No money was deducted.',
  'The transaction timed out before confirmation. Please try again.',
  'Your UPI app reported the request as cancelled.',
];

function randomId(prefix: string) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let s = '';
  for (let i = 0; i < 14; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `${prefix}_${s}`;
}

export default function DummyRazorpayModal({
  open, onClose, amount, name, email, donorType, collectDetails = false, allowType = false,
}: Props) {
  const [screen, setScreen] = useState<Screen>('method');
  const [method, setMethod] = useState<Method>('upi');

  // Local copies so the standalone details step can edit them.
  const [aAmount, setAAmount] = useState('');
  const [aName, setAName]     = useState('');
  const [aEmail, setAEmail]   = useState('');
  const [aType, setAType]     = useState<string>('individual');

  const [vpa, setVpa]       = useState('');
  const [cardNo, setCardNo] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv]       = useState('');
  const [bank, setBank]     = useState(banks[0]);

  const [paymentId, setPaymentId] = useState('');
  const [failReason, setFailReason] = useState('');

  // Reset whenever the modal is freshly opened.
  useEffect(() => {
    if (open) {
      setScreen(collectDetails ? 'details' : 'method');
      setMethod('upi');
      setAAmount(amount ? String(amount) : '');
      setAName(name); setAEmail(email); setAType(donorType || 'individual');
      setVpa(''); setCardNo(''); setExpiry(''); setCvv('');
      setBank(banks[0]); setPaymentId(''); setFailReason('');
    }
  }, [open, collectDetails, amount, name, email, donorType]);

  // Lock body scroll while open.
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [open]);

  if (!open) return null;

  const payAmount = parseInt(aAmount) || 0;
  const amountStr = `₹${payAmount.toLocaleString('en-IN')}`;
  const closable = screen !== 'processing';

  const continueToPay = () => {
    if (!aName.trim() || !aEmail.trim()) { alert('Please enter your name and email.'); return; }
    if (payAmount < 47) { alert('Minimum amount is ₹47.'); return; }
    setScreen('method');
  };

  const pay = () => {
    setScreen('processing');
    // Simulate the gateway round-trip, then a success or failure outcome.
    window.setTimeout(() => {
      const ok = Math.random() < 0.8;
      if (ok) {
        setPaymentId(randomId('pay'));
        setScreen('success');
      } else {
        setFailReason(failReasons[Math.floor(Math.random() * failReasons.length)]);
        setScreen('failed');
      }
    }, 2200);
  };

  const fmtCard = (v: string) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const fmtExp  = (v: string) => {
    const d = v.replace(/\D/g, '').slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const inputCls = 'w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2';
  const inputStyle = { borderColor: '#E5E7EB' };

  // Render through a portal to document.body so the overlay always floats over
  // the whole viewport, even when a transformed ancestor would otherwise trap a
  // position:fixed element.
  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.55)' }}
      onClick={closable ? onClose : undefined}
      role="dialog"
      aria-modal="true"
      aria-label="Razorpay donation checkout"
    >
      <div
        className="w-full max-w-[400px] bg-white rounded-xl overflow-hidden shadow-2xl animate-fade-in"
        style={{ maxHeight: '92vh' }}
        onClick={e => e.stopPropagation()}
      >
        {/* ── Branded header ─────────────────────────────────────────────── */}
        <div className="px-5 pt-5 pb-4 text-white relative" style={{ background: RZP_NAVY }}>
          {closable && (
            <button
              onClick={onClose}
              aria-label="Close checkout"
              className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
              style={{ color: 'rgba(255,255,255,0.7)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center font-extrabold text-lg flex-shrink-0"
              style={{ background: 'white', color: RZP_NAVY }}>U</div>
            <div className="min-w-0">
              <div className="font-bold text-sm leading-tight">Unnmay Foundation</div>
              <div className="text-xs truncate" style={{ color: 'rgba(255,255,255,0.6)' }}>{aEmail || 'donor@example.com'}</div>
            </div>
            {payAmount > 0 && (
              <div className="ml-auto text-right">
                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>Amount</div>
                <div className="font-extrabold text-base">{amountStr}</div>
              </div>
            )}
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded"
            style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.85)' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#F59E0B' }} />
            TEST MODE, no real payment is processed
          </div>
        </div>

        {/* ── Details capture (standalone) ───────────────────────────────── */}
        {screen === 'details' && (
          <div className="p-5 space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Your name / Organisation</label>
              <input value={aName} onChange={e => setAName(e.target.value)} placeholder="Ravi Kumar / Acme Ltd."
                className={inputCls} style={inputStyle} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Email</label>
              <input type="email" value={aEmail} onChange={e => setAEmail(e.target.value)} placeholder="you@example.com"
                className={inputCls} style={inputStyle} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Amount (₹)</label>
              <input type="number" min={47} value={aAmount} onChange={e => setAAmount(e.target.value)} placeholder="197"
                className={inputCls} style={inputStyle} />
            </div>
            {allowType && (
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">Contribution type</label>
                <select value={aType} onChange={e => setAType(e.target.value)}
                  className={`${inputCls} bg-white`} style={inputStyle}>
                  <option value="individual">Individual, 80G deduction</option>
                  <option value="csr">Corporate CSR, Schedule VII</option>
                </select>
              </div>
            )}
            <button onClick={continueToPay}
              className="w-full py-3 rounded-lg text-white font-bold text-sm transition-all hover:opacity-95"
              style={{ background: RZP_BLUE }}>
              Continue to Pay{payAmount >= 47 ? ` ${amountStr}` : ''}
            </button>
          </div>
        )}

        {/* ── Method selection ───────────────────────────────────────────── */}
        {screen === 'method' && (
          <div className="flex flex-col" style={{ maxHeight: 'calc(92vh - 110px)' }}>
            <div className="flex border-b text-sm" style={{ borderColor: '#E5E7EB' }}>
              {([['upi', 'UPI'], ['card', 'Card'], ['netbanking', 'Netbanking']] as [Method, string][]).map(([m, label]) => (
                <button
                  key={m}
                  onClick={() => setMethod(m)}
                  className="flex-1 py-3 font-semibold transition-colors relative"
                  style={{ color: method === m ? RZP_BLUE : '#6B7280' }}
                >
                  {label}
                  {method === m && <span className="absolute bottom-0 left-0 right-0 h-0.5" style={{ background: RZP_BLUE }} />}
                </button>
              ))}
            </div>

            <div className="p-5 overflow-y-auto">
              {method === 'upi' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">UPI ID</label>
                  <input value={vpa} onChange={e => setVpa(e.target.value)} placeholder="yourname@upi"
                    className={inputCls} style={inputStyle} />
                  <p className="text-xs text-gray-400 mt-2">A collect request would be sent to your UPI app.</p>
                </div>
              )}

              {method === 'card' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">Card number</label>
                    <input value={cardNo} onChange={e => setCardNo(fmtCard(e.target.value))}
                      placeholder="4111 1111 1111 1111" inputMode="numeric"
                      className={inputCls} style={inputStyle} />
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Expiry</label>
                      <input value={expiry} onChange={e => setExpiry(fmtExp(e.target.value))}
                        placeholder="MM/YY" inputMode="numeric" className={inputCls} style={inputStyle} />
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">CVV</label>
                      <input value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                        placeholder="123" inputMode="numeric" type="password" className={inputCls} style={inputStyle} />
                    </div>
                  </div>
                </div>
              )}

              {method === 'netbanking' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Select bank</label>
                  <select value={bank} onChange={e => setBank(e.target.value)}
                    className={`${inputCls} bg-white`} style={inputStyle}>
                    {banks.map(b => <option key={b}>{b}</option>)}
                  </select>
                  <p className="text-xs text-gray-400 mt-2">You would be redirected to your bank's secure login.</p>
                </div>
              )}
            </div>

            <div className="px-5 pb-5 mt-auto">
              <button onClick={pay}
                className="w-full py-3 rounded-lg text-white font-bold text-sm transition-all hover:opacity-95"
                style={{ background: RZP_BLUE }}>
                Pay {amountStr}
              </button>
              <div className="flex items-center justify-center gap-1.5 mt-3 text-xs text-gray-400">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Secured by <span className="font-semibold" style={{ color: '#6B7280' }}>Razorpay</span>
              </div>
            </div>
          </div>
        )}

        {/* ── Processing ─────────────────────────────────────────────────── */}
        {screen === 'processing' && (
          <div className="p-10 flex flex-col items-center justify-center text-center" style={{ minHeight: 240 }}>
            <div className="w-12 h-12 rounded-full border-4 animate-spin mb-5"
              style={{ borderColor: '#E5E7EB', borderTopColor: RZP_BLUE }} />
            <div className="font-semibold text-foreground text-sm">Processing payment…</div>
            <div className="text-xs text-gray-400 mt-1">Do not press back or refresh.</div>
          </div>
        )}

        {/* ── Success / receipt ──────────────────────────────────────────── */}
        {screen === 'success' && (
          <div className="p-6 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#ECFDF5' }}>
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2.5">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <h3 className="text-lg font-extrabold text-foreground mb-1">Payment successful</h3>
            <p className="text-sm text-muted-foreground mb-5">
              Thank you{aName ? `, ${aName.split(' ')[0]}` : ''}. Your contribution of <strong className="text-foreground">{amountStr}</strong> is confirmed.
            </p>

            <div className="rounded-lg border text-left text-sm divide-y" style={{ borderColor: '#E5E7EB' }}>
              {[
                ['Payment ID', paymentId],
                ['Amount', amountStr],
                ['Type', aType === 'csr' ? 'Corporate CSR' : 'Individual, 80G'],
                ['Status', 'Captured'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between px-4 py-2.5">
                  <span className="text-gray-500">{k}</span>
                  <span className={`font-semibold ${k === 'Status' ? '' : 'text-foreground'}`}
                    style={k === 'Status' ? { color: GREEN } : undefined}>{v}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-400 mt-4 leading-relaxed">
              An 80G receipt and impact report schedule would be emailed to {aEmail || 'your address'}.
              This is a test transaction, no money was charged.
            </p>

            <button onClick={onClose}
              className="w-full py-3 rounded-lg text-white font-bold text-sm mt-5 transition-all hover:opacity-95"
              style={{ background: GREEN }}>
              Done
            </button>
          </div>
        )}

        {/* ── Failure / retry fallback ───────────────────────────────────── */}
        {screen === 'failed' && (
          <div className="p-6 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#FEF2F2' }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={RED} strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </div>
            <h3 className="text-lg font-extrabold text-foreground mb-1">Payment failed</h3>
            <p className="text-sm text-muted-foreground mb-5">{failReason}</p>

            <button onClick={() => setScreen('method')}
              className="w-full py-3 rounded-lg text-white font-bold text-sm transition-all hover:opacity-95"
              style={{ background: RZP_BLUE }}>
              Retry Payment
            </button>
            <button onClick={onClose}
              className="w-full py-2.5 rounded-lg font-semibold text-sm mt-2.5 transition-colors hover:bg-gray-50 border"
              style={{ borderColor: '#E5E7EB', color: '#6B7280' }}>
              Cancel
            </button>
            <p className="text-xs text-gray-400 mt-4">No amount was deducted. You can safely retry.</p>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
