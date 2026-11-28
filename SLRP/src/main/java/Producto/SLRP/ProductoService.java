package Producto.SLRP;

import java.util.ArrayList;
import org.springframework.stereotype.Service;

@Service
public class ProductoService {

    private ArrayList<Producto> productos = new ArrayList<>();
    private int idProducto = 0;

    public ArrayList<Producto> listar() {
        return productos;
    }

    public Producto guardarOActualizar(Producto producto) {
        if (producto.getId() == null) {
            idProducto++;
            producto.setId(idProducto);
            productos.add(producto);
            return producto;
        } else {
            for (Producto p : productos) {
                if (p.getId().equals(producto.getId())) {
                    p.setNombre(producto.getNombre());
                    p.setPrecio(producto.getPrecio());
                    p.setStock(producto.getStock());
                    return p;
                }
            }
            return null;
        }
    }

    public void eliminar(Integer id) {
        productos.removeIf(p -> p.getId().equals(id));
    }
}