import CounterDisplay from './components/CounterDisplay';
import CounterControls from './components/CounterControls';
import Alerts from './components/Alerts';
import useCounter from './hooks/useCounter';

function App() {
  const { value, max, setMax, increment, decrement, reset, alerts, remove } = useCounter(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-brand-100 flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-brand-800 drop-shadow-sm">Contador Inteligente</h1>
      </header>
      <main className="flex-1 px-6 pb-16">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10">
          <CounterDisplay value={value} max={max} />
          <CounterControls value={value} max={max} setMax={setMax} onInc={increment} onDec={decrement} onReset={reset} />
        </div>
      </main>
      <footer className="text-center text-xs text-gray-500 py-4">Hecho para Daniel - Registro rápido de eventos</footer>
      <Alerts alerts={alerts} onClose={remove} />
    </div>
  );
}

export default App;