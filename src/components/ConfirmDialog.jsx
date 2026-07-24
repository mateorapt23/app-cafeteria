import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({ producto, onConfirmar, onCancelar }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6 text-center">
        <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
          <AlertTriangle className="text-red-600" size={24} />
        </div>
        <h3 className="text-lg font-bold text-gray-900">¿Eliminar producto?</h3>
        <p className="text-gray-500 text-sm mt-2">
          Esta acción no se puede deshacer. Se eliminará <strong>{producto.nombre}</strong> permanentemente.
        </p>
        <div className="flex gap-3 mt-6">
          <button
            onClick={onCancelar}
            className="flex-1 border border-gray-300 text-gray-700 rounded-lg py-2 font-medium hover:bg-gray-50"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirmar}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-lg py-2 font-medium"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}