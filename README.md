# D’Baby Salva

Tienda en línea para ropa y accesorios de bebé. La interfaz permite explorar productos, elegir talla y color, calcular el envío, crear pedidos y enviar comprobantes de pago. Incluye un panel privado para administrar pedidos, productos y ajustes de la tienda.

## Funcionalidades

- Catálogo con categorías, imágenes, variantes, stock y orden por precio.
- Carrito y flujo de compra con datos de entrega.
- Tarifas de envío por zona y opción de envío gratis desde un monto configurado.
- Pago manual con Yape o Plin y carga de comprobante.
- Panel administrativo con acceso mediante Supabase Auth.
- Gestión de pedidos, productos, variantes, imágenes, zonas de envío y datos de contacto.
- Interfaz adaptable a escritorio y optimizada para móviles, con navegación táctil y formularios aptos para teclado móvil.

## Tecnologías

- HTML, CSS y JavaScript sin proceso de compilación.
- Supabase para base de datos, autenticación, funciones RPC y almacenamiento.
- La librería `supabase-js` se carga desde jsDelivr.

## Requisitos

1. Un proyecto de Supabase configurado con las tablas, relaciones, políticas RLS, funciones RPC y buckets que consume la aplicación.
2. Un usuario de Supabase Auth con acceso administrativo, cuyo `user_id` figure en la tabla `admins`.
3. Un navegador moderno y conexión a internet.

Este repositorio contiene la interfaz (`index.html` y `admin.html`), pero no incluye migraciones SQL ni el esquema de Supabase. Para que la tienda funcione, el backend debe exponer al menos las tablas `categories`, `products`, `product_variants`, `product_images`, `shipping_zones`, `store_settings`, `admins`, `orders`, `order_items` y `payment_proofs`; las funciones `create_order`, `attach_payment_proof`, `review_payment` y `expire_unpaid_orders`; y los buckets `payment-proofs` y `product-images`, con sus permisos correspondientes.

## Configuración

La conexión del navegador se define en [`config.js`](config.js):

```js
window.CONFIG = {
  url: 'https://TU-PROYECTO.supabase.co',
  key: 'TU_CLAVE_PUBLICA'
};
```

Configura la URL y la clave publicable (antes llamada `anon`) de tu proyecto. Esta clave está diseñada para uso en el cliente y no debe conceder permisos por sí sola: protege las tablas y el almacenamiento con políticas RLS apropiadas. **Nunca pongas una `service_role` o `sb_secret` key en `config.js` ni en el navegador.**

El número de WhatsApp inicial aparece en la tienda y el número de Yape, titular y zonas de envío se leen de `store_settings` y `shipping_zones`. Se pueden ajustar desde la sección **Ajustes** del panel.

## Ejecución local

Al ser un sitio estático, no requiere instalar dependencias ni compilarlo. Sirve la carpeta raíz con cualquier servidor web local, por ejemplo:

```bash
python -m http.server 8000
```

Luego abre <http://localhost:8000>. Para entrar al panel, visita <http://localhost:8000/admin.html> e inicia sesión con una cuenta de administrador de Supabase.

Algunas funciones del navegador pueden limitarse al abrir `index.html` directamente como archivo; usa un servidor HTTP local.

## Despliegue

Publica `index.html`, `admin.html` y `config.js` en un hosting de sitios estáticos (por ejemplo, GitHub Pages, Netlify o Vercel). No hay paso de build. Configura también en Supabase las políticas de acceso, los buckets, las funciones y el usuario administrativo antes de recibir pedidos.

## Archivos principales

- `index.html`: tienda y proceso de compra.
- `admin.html`: panel de administración.
- `config.js`: URL y clave publicable de Supabase.

## Experiencia móvil

La tienda y el panel administrativo están optimizados para pantallas táctiles y anchos reducidos, manteniendo una distribución amplia en escritorio.

- La tienda presenta el catálogo en dos columnas en teléfonos, con tarjetas compactas, botones cómodos de tocar y filtros organizados en una cuadrícula.
- Las categorías se recorren horizontalmente con desplazamiento táctil y ajuste de posición.
- El detalle del producto se abre como una hoja inferior desplazable; el carrito, el acceso de clientes y el checkout se muestran en diálogos que se ajustan a la altura visible.
- Los campos conservan un tamaño de texto legible para evitar el zoom automático del navegador móvil al enfocarlos.
- Los diálogos, controles fijos y navegación inferior del panel consideran las áreas seguras de pantalla y el teclado virtual.
- El panel adapta sus tarjetas, formularios, filtros de pedidos y acciones a pantallas pequeñas; su navegación permanece accesible en la parte inferior.
- Los estados de foco y pulsación facilitan el uso táctil, y las animaciones respetan la preferencia de movimiento reducido del dispositivo.

Para revisar el resultado en un teléfono, sirve la carpeta raíz con un servidor HTTP y abre la dirección local desde el dispositivo conectado a la misma red.
