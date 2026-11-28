import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'

function App() {
  const [productos, setProductos] = useState([])
  const [id, setId] = useState(null)
  const [nombre, setNombre] = useState('')
  const [precio, setPrecio] = useState('')
  const [stock, setStock] = useState('')

  const url = 'http://localhost:8080/productos'

  const obtenerProductos = async () => {
    const res = await fetch(url)
    const data = await res.json()
    setProductos(data)
  }

  useEffect(() => {
    obtenerProductos()
  }, [])

  const guardarProducto = async (e) => {
    e.preventDefault()

    const nuevoProducto = {
      id: id,
      nombre: nombre,
      precio: parseFloat(precio),
      stock: parseInt(stock)
    }

    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoProducto)
    })

    setId(null)
    setNombre('')
    setPrecio('')
    setStock('')
    obtenerProductos()
  }

  const editarProducto = (p) => {
    setId(p.id)
    setNombre(p.nombre)
    setPrecio(p.precio)
    setStock(p.stock)
  }

  const eliminarProducto = async (idProducto) => {
    await fetch(`${url}/${idProducto}`, {
      method: 'POST'
    })
    obtenerProductos()
  }

  return (
    <><div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h2>Registro de Productos</h2>

      <div className="card">
        <form onSubmit={guardarProducto}>
          <input
            type="text"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
          <input
            type="number"
            step="0.01"
            placeholder="Precio"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Stock"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
          <button type="submit">
            {id ? 'Actualizar' : 'Guardar'}
          </button>
        </form>
      </div>

      <div className="card">
        <table border="1" style={{ width: '100%', marginTop: '10px' }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.length === 0 ? (
              <tr>
                <td colSpan="5">No hay productos registrados</td>
              </tr>
            ) : (
              productos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nombre}</td>
                  <td>${p.precio}</td>
                  <td>{p.stock}</td>
                  <td>
                    <button onClick={() => editarProducto(p)}>Editar</button>
                    <button onClick={() => eliminarProducto(p.id)}>Eliminar</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default App