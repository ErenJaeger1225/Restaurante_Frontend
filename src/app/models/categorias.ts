// QUE REPRESENTA ESTE ARCHIVO: Es un archivo de Modelo de Datos (interfaz de TypeScript) para las categorias del menu.
// Para que sirve: Define que propiedades debe tener cada objeto "Categoria" que llega desde el backend.

// export interface Categoria: exporta el molde llamado Categoria para usarlo en el servicio CategoriaApi y en componentes.
export interface Categoria{
    // id: numero identificador unico de la categoria en la base de datos.
    id: number;
    // nombre: texto con el nombre de la categoria (ej. "Entradas", "Bebidas", "Postres").
    nombre: string;
}
