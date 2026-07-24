import { Pencil, Trash2, Package } from 'lucide-react';

export default function ProductoCard({ producto, onEditar, onEliminar }) {
  const sinStock = producto.stock === 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-amber-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div className="h-40 bg-amber-50 flex items-center justify-center overflow-hidden">
        {producto.imagen_url ? (
          <img
            src={producto.imagen_url}
            alt={producto.nombre}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        ) : (
          <Package className="text-amber-300" size={48} />
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-medium text-amber-700 bg-amber-100 rounded-full px-2 py-0.5 w-fit mb-2">
          {producto.categoria || 'Sin categoría'}
        </span>

        <h3 className="font-semibold text-gray-900 text-lg leading-tight">
          {producto.nombre}
        </h3>

        {producto.descripcion && (
          <p className="text-gray-500 text-sm mt-1 line-clamp-2">
            {producto.descripcion}
          </p>
        )}

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-bold text-amber-800">
            ${Number(producto.precio).toFixed(2)}
          </span>
          <span
            className={`text-xs font-medium px-2 py-1 rounded-full ${
              sinStock
                ? 'bg-red-100 text-red-700'
                : 'bg-green-100 text-green-700'
            }`}
          >
            {sinStock ? 'Sin stock' : `Stock: ${producto.stock}`}
          </span>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100 flex gap-2">
          <button
            onClick={() => onEditar(producto)}
            className="flex-1 flex items-center justify-center gap-1.5 text-sm font-medium text-amber-700 hover:bg-amber-50 border border-amber-200 rounded-lg py-1.5 transition-colors"
          >
            <Pencil size={15} />
            Editar
          </button>
          <button
            onClick={() => onEliminar(producto)}
            className="flex-1 flex items-center justify-center gap-1.5 text-sm font-medium text-red-600 hover:bg-red-50 border border-red-200 rounded-lg py-1.5 transition-colors"
          >
            <Trash2 size={15} />
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}