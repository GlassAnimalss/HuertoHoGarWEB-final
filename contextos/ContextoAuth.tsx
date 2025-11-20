'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Usuario, EstadoAuth } from '@/lib/tipos';
import {
  obtenerUsuarioActual,
  guardarUsuarioActual,
  obtenerUsuarios,
  inicializarDatos,
  guardarUsuarios,
} from '@/lib/datos-locales';

interface ContextoAuthType extends EstadoAuth {
  iniciarSesion: (email: string, password: string) => Promise<boolean>;
  cerrarSesion: () => void;
  actualizarUsuario: (usuario: Usuario) => void;
  registrarUsuario: (nombre: string, email: string, password: string) => Promise<{ exito: boolean; mensaje: string }>;
}

const ContextoAuth = createContext<ContextoAuthType | undefined>(undefined);

export function ProveedorAuth({ children }: { children: React.ReactNode }) {
  const [estado, setEstado] = useState<EstadoAuth>({
    usuario: null,
    autenticado: false,
  });
  const [inicializado, setInicializado] = useState(false);

  useEffect(() => {
    inicializarDatos();
    const usuario = obtenerUsuarioActual();
    if (usuario) {
      setEstado({ usuario, autenticado: true });
    }
    setInicializado(true);
  }, []);

  const iniciarSesion = async (
    email: string,
    password: string
  ): Promise<boolean> => {
    const usuarios = obtenerUsuarios();
    const usuario = usuarios.find((u) => u.email === email);

    if (usuario && password === '123456') {
      guardarUsuarioActual(usuario);
      setEstado({ usuario, autenticado: true });
      return true;
    }

    return false;
  };

  const cerrarSesion = () => {
    guardarUsuarioActual(null);
    setEstado({ usuario: null, autenticado: false });
  };

  const actualizarUsuario = (usuario: Usuario) => {
    guardarUsuarioActual(usuario);
    setEstado({ usuario, autenticado: true });
  };

  const registrarUsuario = async (
    nombre: string,
    email: string,
    password: string
  ): Promise<{ exito: boolean; mensaje: string }> => {
    const usuarios = obtenerUsuarios();
    
    // Verificar si el email ya existe
    const usuarioExistente = usuarios.find((u) => u.email === email);
    if (usuarioExistente) {
      return { exito: false, mensaje: 'Este email ya está registrado' };
    }

    // Crear nuevo usuario
    const nuevoUsuario: Usuario = {
      id: Date.now().toString(),
      nombre,
      email,
      rol: 'cliente',
      telefono: '',
      direccion: '',
      fechaRegistro: new Date().toISOString(),
      activo: true,
    };

    // Guardar en la lista de usuarios
    usuarios.push(nuevoUsuario);
    guardarUsuarios(usuarios);

    // Iniciar sesión automáticamente
    guardarUsuarioActual(nuevoUsuario);
    setEstado({ usuario: nuevoUsuario, autenticado: true });

    return { exito: true, mensaje: 'Cuenta creada exitosamente' };
  };

  if (!inicializado) {
    return null;
  }

  return (
    <ContextoAuth.Provider
      value={{ ...estado, iniciarSesion, cerrarSesion, actualizarUsuario, registrarUsuario }}
    >
      {children}
    </ContextoAuth.Provider>
  );
}

export function useAuth() {
  const context = useContext(ContextoAuth);
  if (context === undefined) {
    throw new Error('useAuth debe usarse dentro de un ProveedorAuth');
  }
  return context;
}
