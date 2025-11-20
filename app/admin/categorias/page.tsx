'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contextos/ContextoAuth';
import { useToast } from '@/hooks/use-toast';
import { obtenerCategorias, guardarCategorias } from '@/lib/datos-locales';
import { Categoria } from '@/lib/tipos';
import NavegacionAdmin from '@/componentes/NavegacionAdmin';

export default function PaginaAdminCategorias() {
  const router = useRouter();
  const { usuario } = useAuth();
  const { toast } = useToast();
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    if (!usuario || usuario.rol !== 'admin') {
      router.push('/login');
      return;
    }
    cargarDatos();
  }, [usuario, router]);

  const cargarDatos = () => {
    setCategorias(obtenerCategorias());
  };

  const eliminarCategoria = (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta categoría?')) return;

    const categoriasActualizadas = categorias.filter((c) => c.id !== id);
    guardarCategorias(categoriasActualizadas);
    setCategorias(categoriasActualizadas);

    toast({
      title: 'Categoría eliminada',
      description: 'La categoría ha sido eliminada exitosamente',
    });
  };

  const toggleActiva = (id: string) => {
    const categoriasActualizadas = categorias.map((c) =>
      c.id === id ? { ...c, activa: !c.activa } : c
    );
    guardarCategorias(categoriasActualizadas);
    setCategorias(categoriasActualizadas);

    toast({
      title: 'Estado actualizado',
      description: 'El estado de la categoría ha sido actualizado',
    });
  };

  const categoriasFiltradas = categorias.filter((categoria) =>
    categoria.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  if (!usuario || usuario.rol !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <NavegacionAdmin />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Gestión de Categorías</h1>
            <p className="text-muted-foreground mt-1">
              Administra las categorías de productos
            </p>
          </div>
          <Link href="/admin/categorias/nueva">
            <Button>Agregar Categoría</Button>
          </Link>
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <Input
              type="text"
              placeholder="Buscar categorías..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoriasFiltradas.length === 0 ? (
            <Card className="col-span-full">
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">No se encontraron categorías</p>
              </CardContent>
            </Card>
          ) : (
            categoriasFiltradas.map((categoria) => (
              <Card key={categoria.id}>
                <CardContent className="p-6">
                  <img
                    src={categoria.imagen || "/placeholder.svg"}
                    alt={categoria.nombre}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-semibold text-foreground">
                      {categoria.nombre}
                    </h3>
                    <Badge variant={categoria.activa ? 'default' : 'secondary'}>
                      {categoria.activa ? 'Activa' : 'Inactiva'}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    {categoria.descripcion}
                  </p>
                  <div className="flex items-center gap-2">
                    <Link href={`/admin/categorias/${categoria.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        Editar
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleActiva(categoria.id)}
                    >
                      {categoria.activa ? 'Desactivar' : 'Activar'}
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => eliminarCategoria(categoria.id)}
                    >
                      Eliminar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
