// QUE REPRESENTA ESTE ARCHIVO: Es un archivo de Modelos de Datos (interfaces de TypeScript) para la autenticacion (login y sesion).
// Para que sirve: Define la forma exacta (que campos y que tipos de dato) tienen los objetos JSON que se envian y reciben del backend al iniciar sesion. No ejecuta logica; sirve para evitar errores de escritura y dar autocompletado.

// export: permite usar esta interfaz en otros archivos; interface: crea un "molde" o contrato de estructura para un objeto.
// LoginRequest: estructura de los datos que enviamos al servidor cuando alguien inicia sesion.
export interface LoginRequest {
  // correo: texto (string) que guarda el email escrito por el usuario.
  correo: string;
  // contraseña: texto (string) que guarda la clave escrita por el usuario.
  contraseña: string;
}

// UsuarioSesion: molde de los datos del usuario que el servidor devuelve tras iniciar sesion correctamente.
export interface UsuarioSesion {
  // id: numero entero unico (number) que identifica al usuario en la base de datos.
  id: number;
  // nombre: texto con el nombre completo o visible del empleado/usuario.
  nombre: string;
  // correo: texto con el correo electronico registrado.
  correo: string;
  // rol: texto con el permiso del usuario ('Administrador', 'Mesero' o 'Cocina').
  rol: string;
}

// LoginRespuesta: molde de la respuesta completa que entrega el backend cuando el login es exitoso.
export interface LoginRespuesta {
  // token: cadena de texto larga (JWT) usada como pase de seguridad en cada peticion futura.
  token: string;
  // expira: texto con la fecha/hora en la que el token dejara de ser valido.
  expira: string;
  // usuario: objeto anidado que sigue el molde UsuarioSesion declarado arriba.
  usuario: UsuarioSesion;
}
