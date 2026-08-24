import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ClaimPage() {
  const [orderId, setOrderId] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const navigate = useNavigate();

  const handleClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;

    setStatus('loading');
    
    // Simulating validation delay
    setTimeout(() => {
      if (orderId === '12345') { // Demo order
        navigate('/editor/soundwave?order=12345');
      } else {
        setStatus('error');
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#0a0a0a]">
      <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-2xl p-8 text-center">
        <h1 className="text-2xl font-bold mb-2">Claim Your Order</h1>
        <p className="text-neutral-400 text-sm mb-8">
          Enter your Etsy Order ID to access your digital poster editor.
        </p>

        <form onSubmit={handleClaim} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="e.g. 1234567890"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-center text-lg focus:outline-none focus:border-white transition-colors"
            />
            {status === 'error' && (
              <p className="text-red-400 text-xs mt-2">
                Order not found. Please check your Etsy receipt. (Try '12345' for demo)
              </p>
            )}
          </div>
          
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-white text-black font-semibold rounded-xl py-3 hover:bg-neutral-200 transition-colors disabled:opacity-50"
          >
            {status === 'loading' ? 'Verifying...' : 'Access Editor'}
          </button>
        </form>
      </div>
    </div>
  );
}
