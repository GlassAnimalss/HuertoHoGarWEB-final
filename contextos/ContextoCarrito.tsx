'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ItemCarrito, Producto } from '@/lib/tipos';
import {
  obtenerCarrito,
  guardarCarrito,
  limpiarCarrito as limpiarCarritoStorage,
  obtenerProductos,
} from '@/lib/datos-locales';

interface ContextoCarritoType {
  items: ItemCarrito[];
  total: number;
  agregarItem: (producto: Producto, cantidad: number) => void;
  eliminarItem: (productoId: string) => void;
  actualizarCantidad: (productoId: string, cantidad: number) => void;
  limpiarCarrito: () => void;
  obtenerProductosPorId: (ids: string[]) => Producto[];
}

const ContextoCarrito = createContext<ContextoCarritoType | undefined>(
  undefined
);

export function ProveedorCarrito({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const carritoGuardado = obtenerCarrito();
    setItems(carritoGuardado.items || []);
  }, []);

  useEffect(() => {
    const nuevoTotal = items.reduce(
      (sum, item) => sum + item.precio * item.cantidad,
      0
    );
    setTotal(nuevoTotal);
    guardarCarrito({ items, total: nuevoTotal });
  }, [items]);

  const agregarItem = (producto: Producto, cantidad: number) => {
    const itemExistente = items.find((i) => i.productoId === producto.id);

    if (itemExistente) {
      setItems(
        items.map((i) =>
          i.productoId === producto.id
            ? { ...i, cantidad: i.cantidad + cantidad }
            : i
        )
      );
    } else {
      const precio = producto.precioOferta || producto.precio;
      setItems([...items, { productoId: producto.id, cantidad, precio }]);
    }
  };

  const eliminarItem = (productoId: string) => {
    setItems(items.filter((i) => i.productoId !== productoId));
  };

  const actualizarCantidad = (productoId: string, cantidad: number) => {
    if (cantidad <= 0) {
      eliminarItem(productoId);
    } else {
      setItems(
        items.map((i) =>
          i.productoId === productoId ? { ...i, cantidad } : i
        )
      );
    }
  };

  const limpiarCarrito = () => {
    setItems([]);
    limpiarCarritoStorage();
  };

  const obtenerProductosPorId = (ids: string[]): Producto[] => {
    const productos = obtenerProductos();
    return productos.filter((p) => ids.includes(p.id));
  };

  return (
    <ContextoCarrito.Provider
      value={{
        items,
        total,
        agregarItem,
        eliminarItem,
        actualizarCantidad,
        limpiarCarrito,
        obtenerProductosPorId,
      }}
    >
      {children}
    </ContextoCarrito.Provider>
  );
}

export function useCarrito() {
  const context = useContext(ContextoCarrito);
  if (context === undefined) {
    throw new Error('useCarrito debe usarse dentro de un ProveedorCarrito');
  }
  return context;
}
