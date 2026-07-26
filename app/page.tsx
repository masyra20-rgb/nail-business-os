export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F6F3] flex justify-center p-6">
      <div className="w-full max-w-md">

        <h1 className="text-3xl font-bold text-[#4B3B2A]">
          Nail Business OS
        </h1>

        <p className="text-gray-500 mt-2">
          Dashboard
        </p>

        <div className="grid grid-cols-2 gap-4 mt-8">

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-gray-500 text-sm">Today</p>
            <p className="text-2xl font-bold mt-2">€0</p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-gray-500 text-sm">This Month</p>
            <p className="text-2xl font-bold mt-2">€0</p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-gray-500 text-sm">Expenses</p>
            <p className="text-2xl font-bold mt-2">€0</p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-gray-500 text-sm">Profit</p>
            <p className="text-2xl font-bold mt-2">€0</p>
          </div>

        </div>

        <button className="fixed bottom-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-[#8B6B4A] text-white text-4xl shadow-lg">
          +
        </button>

      </div>
    </main>
  );
}
