// QUE REPRESENTA ESTE ARCHIVO: Es un archivo de Modelo de Datos (interfaz de TypeScript) para un Plato del menu.
// Para que sirve: Garantiza que tanto el menu del cliente como el panel de administracion usen los mismos nombres y tipos de campos para cada plato.

// export interface Plato: exporta la estructura de datos que describe un plato del restaurante.
export interface Plato{
    // id: numero identificador unico del plato en la base de datos.
    id: number;
    // nombre: nombre del plato (ej. "Lomo Saltado").
    nombre: string;
    // descripcion: texto descriptivo con los ingredientes o detalles del plato.
    descripcion: string;
    // precio: valor numerico (puede tener decimales) del costo del plato.
    precio: number;
    // disponible: valor numerico (por ejemplo 1 o 0) que indica si el plato esta disponible para la venta.
    disponible: number;
    // categoriaId: numero del ID de la categoria a la que pertenece este plato.
    categoriaId: number;
    // categoria: nombre en texto de la categoria asociada.
    categoria: string;
}
