import { Coffee, Plus } from 'lucide-react';

export default function Header({ onNuevo }) {
  return (
    <header className="bg-amber-900 text-amber-50 shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Coffee size={32} strokeWidth={2} />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Cafetería</h1>
            <p className="text-amber-200 text-sm">Gestión de productos</p>
          </div>
        </div>
        <button
          onClick={onNuevo}
          className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-amber-950 font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
        >
          <Plus size={20} />
          Nuevo producto
        </button>
      </div>
    </header>
  );
}