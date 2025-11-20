'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import NavegacionPublica from '@/componentes/NavegacionPublica';
import PiePagina from '@/componentes/PiePagina';
import { useAuth } from '@/contextos/ContextoAuth';
import { obtenerOrdenes } from '@/lib/datos-locales';
import { Orden, Producto } from '@/lib/tipos';
import { formatearPrecio } from '@/lib/utilidades';
import { useCarrito } from '@/contextos/ContextoCarrito';

export default function PaginaPedidos() {
  const router = useRouter();
  const { usuario, autenticado } = useAuth();
  const { obtenerProductosPorId } = useCarrito();
  const [ordenes, setOrdenes] = useState<Orden[]>([]);
  const [productosMap, setProductosMap] = useState<Record<string, Producto>>({});

  useEffect(() => {
    if (!autenticado) {
      router.push('/login');
      return;
    }

    if (usuario) {
      const todasLasOrdenes = obtenerOrdenes();
      const ordenesUsuario = todasLasOrdenes
        .filter((o) => o.usuarioId === usuario.id)
        .sort((a, b) => new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime());
      setOrdenes(ordenesUsuario);

      // Obtener todos los productos únicos
      const todosLosProductosIds = new Set<string>();
      ordenesUsuario.forEach((orden) => {
        orden.items.forEach((item) => todosLosProductosIds.add(item.productoId));
      });
      
      const productos = obtenerProductosPorId(Array.from(todosLosProductosIds));
      const map: Record<string, Producto> = {};
      productos.forEach((p) => {
        map[p.id] = p;
      });
      setProductosMap(map);
    }
  }, [autenticado, usuario, router, obtenerProductosPorId]);

  if (!autenticado || !usuario) {
    return null;
  }

  const obtenerColorEstado = (estado: string) => {
    switch (estado) {
      case 'pendiente':
        return 'bg-secondary text-secondary-foreground';
      case 'procesando':
        return 'bg-primary text-primary-foreground';
      case 'enviado':
        return 'bg-primary text-primary-foreground';
      case 'entregado':
        return 'bg-primary text-primary-foreground';
      case 'cancelado':
        return 'bg-destructive text-destructive-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <>
      <NavegacionPublica />
      <main className="min-h-screen py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/mi-cuenta">
            <Button variant="ghost" className="mb-6 gap-2">
              <ArrowLeft className="h-4 w-4" /> Volver a Mi Cuenta
            </Button>
          </Link>

          <h1 className="text-4xl font-bold text-foreground mb-8">Mis Pedidos</h1>

          {ordenes.length > 0 ? (
            <div className="space-y-4">
              {ordenes.map((orden) => (
                <Card key={orden.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">
                          Orden #{orden.id}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(orden.fechaCreacion).toLocaleDateString('es-CL', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                      <Badge className={obtenerColorEstado(orden.estado)}>
                        {orden.estado.charAt(0).toUpperCase() + orden.estado.slice(1)}
                      </Badge>
                    </div>

                    <div className="space-y-3 mb-4">
                      {orden.items.slice(0, 2).map((item) => {
                        const producto = productosMap[item.productoId];
                        if (!producto) return null;
                        return (
                          <div key={item.productoId} className="flex gap-3">
                            <div className="relative h-16 w-16 flex-shrink-0 rounded overflow-hidden">
                              <Image
                                src={producto.imagen || "/placeholder.svg"}
                                alt={producto.nombre}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold line-clamp-1">
                                {producto.nombre}
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Cantidad: {item.cantidad}
                              </p>
                            </div>
                            <p className="font-semibold">
                              {formatearPrecio(item.precio * item.cantidad)}
                            </p>
                          </div>
                        );
                      })}
                      {orden.items.length > 2 && (
                        <p className="text-sm text-muted-foreground">
                          + {orden.items.length - 2} productos más
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="font-semibold">Total:</span>
                      <span className="text-xl font-bold text-primary">
                        {formatearPrecio(orden.total)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-2">
                No tienes pedidos
              </h2>
              <p className="text-muted-foreground mb-6">
                Cuando realices un pedido aparecerá aquí
              </p>
              <Link href="/productos">
                <Button>Explorar Productos</Button>
              </Link>
            </div>
          )}
        </div>
      </main>
      <PiePagina />
    </>
  );
}
