export default function AdminPortal() {
  return (
    <div className="min-h-screen p-8 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold">Admin Portal</h1>
            <p className="text-neutral-400">Manage orders, edit designs, and review tickets.</p>
          </div>
          <button className="bg-neutral-800 hover:bg-neutral-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
            Logout
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl">
            <h3 className="text-neutral-400 text-sm font-semibold mb-2 uppercase tracking-wider">Total Orders</h3>
            <div className="text-4xl font-bold">1,284</div>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl">
            <h3 className="text-neutral-400 text-sm font-semibold mb-2 uppercase tracking-wider">Active Designs</h3>
            <div className="text-4xl font-bold">42</div>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl">
            <h3 className="text-neutral-400 text-sm font-semibold mb-2 uppercase tracking-wider">Open Tickets</h3>
            <div className="text-4xl font-bold text-amber-400">3</div>
          </div>
        </div>
      </div>
    </div>
  );
}
