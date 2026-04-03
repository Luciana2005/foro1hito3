# Plan de Implementación MVP Sitio Tipo Nike

## 1. Objetivo

Construir un MVP de un sitio ecommerce inspirado en Nike, funcionando completamente en local, sin base de datos y utilizando:

- HTML
- CSS
- JavaScript
- jQuery
- Bootstrap
- localStorage

El objetivo del MVP es simular una experiencia moderna de catálogo y compra básica, permitiendo navegar productos, filtrarlos, ver detalle, agregarlos al carrito y mantener la información en el navegador.

## 2. Alcance del MVP

### Funcionalidades incluidas

- Página de inicio con banner principal y secciones destacadas
- Catálogo de productos
- Filtros por categoría, talla y precio
- Búsqueda de productos por nombre
- Vista de detalle de producto
- Carrito de compras
- Guardado del carrito en `localStorage`
- Lista de favoritos en `localStorage`
- Página de checkout simulada
- Diseño responsive con Bootstrap

### Funcionalidades fuera de alcance

- Backend
- Base de datos
- Login real
- Pasarela de pagos
- Panel de administración real
- Gestión de stock en tiempo real

## 3. Enfoque técnico

El sistema será una aplicación frontend estática. Toda la información se manejará del lado del cliente.

### Persistencia local

Se usará `localStorage` para almacenar:

- Carrito de compras
- Favoritos
- Preferencias de usuario
- Historial simple de pedidos simulados

### Fuente de datos

Los productos se cargarán desde un archivo JavaScript o JSON local, por ejemplo:

- `data/products.js`
- `data/products.json`

Ejemplo de estructura de producto:

```js
{
  id: 1,
  nombre: "Nike Air Max Pulse",
  categoria: "Hombre",
  subcategoria: "Zapatillas",
  precio: 899,
  tallas: [38, 39, 40, 41, 42],
  colores: ["Negro", "Blanco"],
  imagenes: ["img/p1-1.jpg", "img/p1-2.jpg"],
  destacado: true,
  descripcion: "Zapatilla urbana con amortiguación ligera."
}
```

## 4. Estructura propuesta del proyecto

```text
/
|-- index.html
|-- pages/
|   |-- catalogo.html
|   |-- producto.html
|   |-- carrito.html
|   |-- checkout.html
|   |-- favoritos.html
|-- assets/
|   |-- css/
|   |   |-- styles.css
|   |-- js/
|   |   |-- app.js
|   |   |-- products.js
|   |   |-- storage.js
|   |   |-- cart.js
|   |   |-- filters.js
|   |   |-- ui.js
|   |-- img/
|-- docs/
|   |-- plan-implementacion-mvp-nike.md
```

## 5. Módulos del sistema

### 5.1 Inicio

Responsabilidades:

- Mostrar banner principal
- Mostrar productos destacados
- Mostrar categorías principales
- Redirigir al catálogo o detalle

### 5.2 Catálogo

Responsabilidades:

- Renderizar todos los productos
- Aplicar filtros
- Aplicar búsqueda por texto
- Ordenar por precio o relevancia

### 5.3 Detalle de producto

Responsabilidades:

- Mostrar imágenes
- Mostrar nombre, precio y descripción
- Seleccionar talla y color
- Agregar al carrito
- Agregar a favoritos

### 5.4 Carrito

Responsabilidades:

- Listar productos agregados
- Modificar cantidad
- Eliminar productos
- Calcular subtotal y total
- Guardar cambios en `localStorage`

### 5.5 Checkout simulado

Responsabilidades:

- Capturar datos básicos del comprador
- Mostrar resumen del pedido
- Confirmar compra de forma local
- Guardar pedido en `localStorage`
- Vaciar carrito al finalizar

### 5.6 Favoritos

Responsabilidades:

- Guardar productos favoritos
- Mostrar favoritos guardados
- Permitir mover al carrito

## 6. Diseño de almacenamiento en localStorage

Claves sugeridas:

```js
localStorage.setItem("nike_mvp_cart", JSON.stringify([]));
localStorage.setItem("nike_mvp_favorites", JSON.stringify([]));
localStorage.setItem("nike_mvp_orders", JSON.stringify([]));
localStorage.setItem("nike_mvp_preferences", JSON.stringify({}));
```

### Estructura del carrito

```js
[
  {
    productId: 1,
    nombre: "Nike Air Max Pulse",
    precio: 899,
    talla: 41,
    color: "Negro",
    cantidad: 2,
    imagen: "img/p1-1.jpg"
  }
]
```

### Estructura de pedido simulado

```js
[
  {
    orderId: "ORD-001",
    fecha: "2026-04-02",
    cliente: {
      nombre: "Juan Perez",
      telefono: "70000000",
      direccion: "Av. Ejemplo 123"
    },
    items: [],
    total: 1798,
    estado: "confirmado"
  }
]
```

## 7. Flujo principal del usuario

1. El usuario entra a `index.html`.
2. Visualiza banners y productos destacados.
3. Ingresa al catálogo.
4. Filtra o busca productos.
5. Entra al detalle de un producto.
6. Selecciona talla, color y cantidad.
7. Agrega el producto al carrito.
8. Revisa el carrito.
9. Finaliza una compra simulada en checkout.
10. El pedido queda guardado en `localStorage`.

## 8. Librerías y recursos

### Bootstrap

Uso recomendado:

- Grid responsive
- Navbar
- Cards
- Modal
- Offcanvas para carrito o menú móvil
- Formularios

### jQuery

Uso recomendado:

- Manejo de eventos
- Renderizado dinámico simple
- Filtros
- Manipulación de DOM
- Lectura y escritura en `localStorage` con helpers propios

## 9. Reglas de interfaz

- Estética limpia, deportiva y moderna
- Uso de colores neutros: negro, blanco, gris y acentos puntuales
- Tipografía fuerte y legible
- Tarjetas de producto con imagen destacada
- Diseño responsive para móvil, tablet y escritorio
- Botones visibles para comprar, filtrar y guardar favoritos

## 10. Fases de implementación

### Fase 1. Base del proyecto

- Crear estructura de carpetas
- Configurar Bootstrap y jQuery
- Crear `index.html`
- Crear hoja de estilos general
- Crear archivo de productos de prueba

### Fase 2. Catálogo y renderizado

- Renderizar productos dinámicamente
- Crear tarjetas de producto
- Implementar búsqueda
- Implementar filtros
- Implementar ordenamiento

### Fase 3. Detalle y carrito

- Crear página de detalle
- Capturar producto por `id` desde URL
- Agregar selección de talla, color y cantidad
- Implementar agregado al carrito
- Persistir carrito en `localStorage`

### Fase 4. Favoritos y checkout

- Implementar favoritos
- Crear página de carrito
- Crear checkout simulado
- Guardar pedidos localmente

### Fase 5. Mejora visual y validaciones

- Mejorar experiencia responsive
- Validar formularios
- Agregar mensajes de éxito o error
- Revisar consistencia visual

## 11. Historias de usuario mínimas

- Como visitante, quiero ver productos destacados para explorar rápidamente.
- Como visitante, quiero buscar productos por nombre para encontrarlos más fácil.
- Como visitante, quiero filtrar productos por categoría, talla y precio.
- Como visitante, quiero ver el detalle de un producto antes de comprarlo.
- Como visitante, quiero agregar productos al carrito y que se mantengan guardados.
- Como visitante, quiero marcar productos como favoritos.
- Como visitante, quiero simular una compra sin necesidad de backend.

## 12. Criterios de aceptación del MVP

- El sitio funciona completamente en entorno local
- No depende de base de datos
- Los productos se muestran dinámicamente
- El carrito persiste al recargar la página
- Los favoritos persisten al recargar la página
- El diseño es responsive
- El checkout simulado guarda pedidos localmente

## 13. Riesgos y limitaciones

- `localStorage` depende del navegador y puede ser limpiado por el usuario
- No existe seguridad real para datos sensibles
- El stock no se puede sincronizar
- No existe autenticación real
- El proyecto es útil para demostración, aprendizaje y prototipo, no para producción real

## 14. Recomendación de siguiente paso

Después de aprobar este plan, el siguiente paso ideal es crear:

1. La estructura base de carpetas y archivos
2. El archivo de productos de ejemplo
3. La home y el catálogo funcional
4. El carrito con persistencia en `localStorage`

## 15. Entregable esperado

Un sitio tipo ecommerce deportivo inspirado en Nike, completamente funcional en local, con navegación básica, catálogo, detalle de producto, carrito, favoritos y checkout simulado, construido solo con tecnologías frontend.
