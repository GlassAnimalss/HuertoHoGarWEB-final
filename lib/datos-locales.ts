import type { Usuario, Categoria, Producto, Orden, ItemCarrito } from "./tipos"

const STORAGE_KEYS = {
  USUARIOS: "huertohogar_usuarios",
  CATEGORIAS: "huertohogar_categorias",
  PRODUCTOS: "huertohogar_productos",
  ORDENES: "huertohogar_ordenes",
  USUARIO_ACTUAL: "huertohogar_usuario_actual",
  CARRITO: "huertohogar_carrito",
}

// Inicializar datos por defecto
export function inicializarDatos() {
  if (typeof window === "undefined") return

  const usuariosExistentes = localStorage.getItem(STORAGE_KEYS.USUARIOS)
  if (usuariosExistentes) {
    const usuarios: Usuario[] = JSON.parse(usuariosExistentes)
    const adminAntiguo = usuarios.find((u) => u.email === "adminhuertohogar.cl")
    if (adminAntiguo) {
      adminAntiguo.email = "admin@huertohogar.cl"
      localStorage.setItem(STORAGE_KEYS.USUARIOS, JSON.stringify(usuarios))
    }
  }

  // Usuarios por defecto
  if (!localStorage.getItem(STORAGE_KEYS.USUARIOS)) {
    const usuarios: Usuario[] = [
      {
        id: "1",
        email: "cliente@gmail.cl",
        nombre: "Cliente",
        apellido: "Demo",
        telefono: "+56912345678",
        direccion: "Av. Libertador Bernardo O'Higgins 1234",
        ciudad: "Santiago",
        region: "Metropolitana",
        codigoPostal: "8320000",
        rol: "cliente",
        fechaCreacion: new Date().toISOString(),
      },
      {
        id: "2",
        email: "admin@huertohogar.cl",
        nombre: "Admin",
        apellido: "Huerto Hogar",
        telefono: "+56987654321",
        direccion: "Calle Admin 100",
        ciudad: "Santiago",
        region: "Metropolitana",
        codigoPostal: "8320000",
        rol: "admin",
        fechaCreacion: new Date().toISOString(),
      },
    ]
    localStorage.setItem(STORAGE_KEYS.USUARIOS, JSON.stringify(usuarios))
  }

  // Categorías por defecto
  if (!localStorage.getItem(STORAGE_KEYS.CATEGORIAS)) {
    const categorias: Categoria[] = [
      {
        id: "1",
        nombre: "Frutas Frescas",
        descripcion: "Frutas frescas de temporada",
        imagen: "/frutas-frescas-naturales.jpg",
        activa: true,
      },
      {
        id: "2",
        nombre: "Verduras",
        descripcion: "Verduras y hortalizas del día",
        imagen: "/verduras-frescas.jpg",
        activa: true,
      },
      {
        id: "3",
        nombre: "Frutas Exóticas",
        descripcion: "Frutas importadas y exóticas",
        imagen: "/frutas-exoticas.jpg",
        activa: true,
      },
      {
        id: "4",
        nombre: "Hierbas y Especias",
        descripcion: "Hierbas aromáticas y especias",
        imagen: "/hierbas-aromaticas.jpg",
        activa: true,
      },
    ]
    localStorage.setItem(STORAGE_KEYS.CATEGORIAS, JSON.stringify(categorias))
  }

  // Productos por defecto
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTOS)) {
    const productos: Producto[] = [
      {
        id: "1",
        nombre: "Manzanas Rojas",
        descripcion: "Manzanas rojas frescas y crujientes",
        precio: 1990,
        stock: 50,
        categoria: "1",
        imagen: "/manzanas-rojas-frescas.jpg",
        unidad: "kg",
        destacado: true,
        enOferta: false,
        activo: true,
      },
      {
        id: "2",
        nombre: "Tomates",
        descripcion: "Tomates frescos de invernadero",
        precio: 1590,
        precioOferta: 1290,
        stock: 80,
        categoria: "2",
        imagen: "/tomates-frescos.jpg",
        unidad: "kg",
        destacado: true,
        enOferta: true,
        activo: true,
      },
      {
        id: "3",
        nombre: "Plátanos",
        descripcion: "Plátanos maduros ideales para consumo",
        precio: 1490,
        stock: 100,
        categoria: "1",
        imagen: "/platanos-maduros.jpg",
        unidad: "kg",
        destacado: true,
        enOferta: false,
        activo: true,
      },
      {
        id: "4",
        nombre: "Lechugas",
        descripcion: "Lechugas verdes frescas",
        precio: 890,
        stock: 60,
        categoria: "2",
        imagen: "/lechugas-verdes.jpg",
        unidad: "unidad",
        destacado: false,
        enOferta: false,
        activo: true,
      },
      {
        id: "5",
        nombre: "Paltas",
        descripcion: "Paltas Hass premium",
        precio: 2990,
        stock: 40,
        categoria: "1",
        imagen: "/paltas-hass.jpg",
        unidad: "kg",
        destacado: true,
        enOferta: false,
        activo: true,
      },
      {
        id: "6",
        nombre: "Zanahorias",
        descripcion: "Zanahorias frescas y dulces",
        precio: 790,
        stock: 70,
        categoria: "2",
        imagen: "/zanahorias-frescas.jpg",
        unidad: "kg",
        destacado: false,
        enOferta: false,
        activo: true,
      },
      {
        id: "7",
        nombre: "Mangos",
        descripcion: "Mangos tropicales dulces",
        precio: 3490,
        precioOferta: 2990,
        stock: 30,
        categoria: "3",
        imagen: "/mangos-tropicales.jpg",
        unidad: "kg",
        destacado: true,
        enOferta: true,
        activo: true,
      },
      {
        id: "8",
        nombre: "Papas",
        descripcion: "Papas blancas para cocinar",
        precio: 1290,
        stock: 120,
        categoria: "2",
        imagen: "/papas-blancas.jpg",
        unidad: "kg",
        destacado: false,
        enOferta: false,
        activo: true,
      },
      {
        id: "9",
        nombre: "Albahaca",
        descripcion: "Albahaca fresca aromática",
        precio: 1490,
        stock: 5,
        categoria: "4",
        imagen: "/albahaca-fresca.jpg",
        unidad: "manojo",
        destacado: false,
        enOferta: false,
        activo: true,
      },
      {
        id: "10",
        nombre: "Fresas",
        descripcion: "Fresas frescas y dulces",
        precio: 2490,
        stock: 45,
        categoria: "1",
        imagen: "/fresas-frescas.jpg",
        unidad: "kg",
        destacado: true,
        enOferta: false,
        activo: true,
      },
    ]
    localStorage.setItem(STORAGE_KEYS.PRODUCTOS, JSON.stringify(productos))
  }

  // Órdenes por defecto
  if (!localStorage.getItem(STORAGE_KEYS.ORDENES)) {
    localStorage.setItem(STORAGE_KEYS.ORDENES, JSON.stringify([]))
  }
}

// Funciones de usuarios
export function obtenerUsuarios(): Usuario[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEYS.USUARIOS)
  return data ? JSON.parse(data) : []
}

export function guardarUsuarios(usuarios: Usuario[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.USUARIOS, JSON.stringify(usuarios))
}

export function obtenerUsuarioActual(): Usuario | null {
  if (typeof window === "undefined") return null
  const data = localStorage.getItem(STORAGE_KEYS.USUARIO_ACTUAL)
  return data ? JSON.parse(data) : null
}

export function guardarUsuarioActual(usuario: Usuario | null) {
  if (typeof window === "undefined") return
  if (usuario) {
    localStorage.setItem(STORAGE_KEYS.USUARIO_ACTUAL, JSON.stringify(usuario))
  } else {
    localStorage.removeItem(STORAGE_KEYS.USUARIO_ACTUAL)
  }
}

// Funciones de categorías
export function obtenerCategorias(): Categoria[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEYS.CATEGORIAS)
  return data ? JSON.parse(data) : []
}

export function guardarCategorias(categorias: Categoria[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.CATEGORIAS, JSON.stringify(categorias))
}

// Funciones de productos
export function obtenerProductos(): Producto[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEYS.PRODUCTOS)
  return data ? JSON.parse(data) : []
}

export function guardarProductos(productos: Producto[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.PRODUCTOS, JSON.stringify(productos))
}

// Funciones de órdenes
export function obtenerOrdenes(): Orden[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEYS.ORDENES)
  return data ? JSON.parse(data) : []
}

export function guardarOrdenes(ordenes: Orden[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.ORDENES, JSON.stringify(ordenes))
}

// Funciones de carrito
export function obtenerCarrito(): any {
  if (typeof window === "undefined") return { items: [], total: 0 }
  const data = localStorage.getItem(STORAGE_KEYS.CARRITO)
  return data ? JSON.parse(data) : { items: [], total: 0 }
}

export function guardarCarrito(carrito: any) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.CARRITO, JSON.stringify(carrito))
}

export function limpiarCarrito() {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEYS.CARRITO)
}

export function descontarStockProductos(items: ItemCarrito[]) {
  if (typeof window === "undefined") return

  const productos = obtenerProductos()
  let actualizado = false

  items.forEach((item) => {
    const productoIndex = productos.findIndex((p) => p.id === item.productoId)
    if (productoIndex !== -1) {
      // Restar la cantidad comprada del stock
      productos[productoIndex].stock -= item.cantidad

      // Evitar stock negativo
      if (productos[productoIndex].stock < 0) {
        productos[productoIndex].stock = 0
      }

      actualizado = true
    }
  })

  // Solo guardar si hubo cambios
  if (actualizado) {
    guardarProductos(productos)
  }
}
