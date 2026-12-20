export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-700 text-center max-w-md">
        <h1 className="text-3xl font-bold text-indigo-400 mb-2">
          Tailwind v4 Працює! 🚀
        </h1>
        <p className="text-slate-300 text-sm mb-6">
          Якщо ви бачите темний блок із закругленими кутами та фіолетовим заголовком — усе встановилося та зінтегрувалося ідеально.
        </p>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-5 py-2.5 rounded-lg transition-colors cursor-pointer">
          Тестова кнопка
        </button>
      </div>
    </div>
  )
}