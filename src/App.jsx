import { useEffect, useState } from 'react';
import Header from './components/Header';
import ProductoCard from './components/ProductoCard';
import ProductoModal from './components/ProductoModal';
import ConfirmDialog from './components/ConfirmDialog';
import { getProductos, crearProducto, actualizarProducto, eliminarProducto } from './api/productos';
import { Search, Loader2, Inbox } from 'lucide-react';

function App() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [busqueda, setBusqueda] = useState('');

  const [modalAbierto, setModalAbierto] = useState(false);
  const [productoEditar, setProductoEditar] = useState(null);
  const [productoEliminar, setProductoEliminar] = useState(null);

  const cargarProductos = async () => {
    setCargando(true);
    setError('');
    try {
      const res = await getProductos();
      console.log('Respuesta del backend:', res.data); // <-- para diagnosticar
      setProductos(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setError('No se pudo conectar con el servidor. Verifica que el backend esté corriendo.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const abrirNuevo = () => {
    setProductoEditar(null);
    setModalAbierto(true);
  };

  const abrirEditar = (producto) => {
    setProductoEditar(producto);
    setModalAbierto(true);
  };

  const guardarProducto = async (datos) => {
    try {
      if (productoEditar) {
        await actualizarProducto(productoEditar.id, datos);
      } else {
        await crearProducto(datos);
      }
      setModalAbierto(false);
      cargarProductos();
    } catch (err) {
      console.error(err);
      alert('Error al guardar el producto');
    }
  };

  const confirmarEliminar = async () => {
    try {
      await eliminarProducto(productoEliminar.id);
      setProductoEliminar(null);
      cargarProductos();
    } catch (err) {
      console.error(err);
      alert('Error al eliminar el producto');
    }
  };

  const productosFiltrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    (p.categoria || '').toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-amber-50/40">
      <Header onNuevo={abrirNuevo} />

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar producto o categoría..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        {cargando && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Loader2 className="animate-spin mb-2" size={32} />
            Cargando productos...
          </div>
        )}

        {!cargando && error && (
          <div className="text-center py-20 text-red-600 bg-red-50 rounded-xl border border-red-100">
            {error}
          </div>
        )}

        {!cargando && !error && productosFiltrados.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Inbox size={40} className="mb-2" />
            {productos.length === 0 ? 'Aún no hay productos registrados' : 'No se encontraron resultados'}
          </div>
        )}

        {!cargando && !error && productosFiltrados.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {productosFiltrados.map((producto) => (
              <ProductoCard
                key={producto.id}
                producto={producto}
                onEditar={abrirEditar}
                onEliminar={setProductoEliminar}
              />
            ))}
          </div>
        )}
      </main>

      {modalAbierto && (
        <ProductoModal
          producto={productoEditar}
          onGuardar={guardarProducto}
          onCerrar={() => setModalAbierto(false)}
        />
      )}

      {productoEliminar && (
        <ConfirmDialog
          producto={productoEliminar}
          onConfirmar={confirmarEliminar}
          onCancelar={() => setProductoEliminar(null)}
        />
      )}
    </div>
  );
}

export default App;