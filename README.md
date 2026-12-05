<div align="center">

<img src="assets/logo.webp" alt="D’Baby Salva" width="140">

# D’Baby Salva

**Pequeñas prendas, grandes recuerdos.**
Tienda en línea de ropa y accesorios para bebé, hecha con HTML, CSS y JavaScript puro.

[🛍️ Ver la tienda](https://page-d-baby-salva.dbabysalva.workers.dev) · [🔐 Panel de administración](https://page-d-baby-salva.dbabysalva.workers.dev/admin)

</div>

---

## ¿Qué puedes hacer aquí?

| Clientes | Administradora |
| --- | --- |
| Explorar el catálogo por categoría y ordenar por precio | Ver y gestionar pedidos |
| Elegir talla y color con stock en vivo | Crear y editar productos, variantes e imágenes |
| Armar el carrito y calcular el envío por zona | Configurar zonas de envío y envío gratis |
| Pagar con Yape o Plin y subir el comprobante | Aprobar o rechazar comprobantes de pago |
| Ver la ubicación del puesto en Google Maps | Cambiar WhatsApp, Yape y datos de contacto |

---

## Sitio en producción

| Página | Enlace |
| --- | --- |
| Tienda | <https://page-d-baby-salva.dbabysalva.workers.dev> |
| Panel de administración | <https://page-d-baby-salva.dbabysalva.workers.dev/admin> |

### Cómo está armado

```
 GitHub ──────────▶ Cloudflare ──────────▶ Navegador ──────────▶ Supabase
 (código)           (hosting)              (tienda y panel)      (datos, login,
                                                                  RPC y archivos)
```

| Pieza | Para qué sirve |
| --- | --- |
| **GitHub** | Guarda el código y su historial |
| **Cloudflare** | Publica `index.html`, `admin.html`, `config.js` y `assets/` |
| **Supabase** | Base de datos, autenticación, funciones RPC y almacenamiento de imágenes y comprobantes |

---

## Configuración

La conexión con Supabase se define en [`config.js`](config.js):

```js
window.CONFIG = {
  url: 'https://TU-PROYECTO.supabase.co',
  key: 'TU_CLAVE_PUBLICA'
};
```

---

## Estructura del proyecto

```
├── index.html        Tienda y proceso de compra
├── admin.html        Panel de administración
├── config.js         URL y clave pública de Supabase
└── assets/
    ├── logo.webp             Logo principal
    ├── bunny.webp            Conejito (carrito vacío, categorías)
    ├── bebe-banner.webp      Foto del banner de bienvenida
    ├── favicon.png           Ícono de la pestaña
    └── apple-touch-icon.png  Ícono al agregar a la pantalla de inicio
```

> Las páginas buscan las imágenes dentro de `assets/`. Si ves imágenes rotas, revisa que esa carpeta exista con estos archivos.

---

## Personalízala

| Quiero cambiar… | Dónde se hace |
| --- | --- |
| WhatsApp, Yape, titular y datos de contacto | Panel → **Ajustes** |
| Zonas y tarifas de envío, monto de envío gratis | Panel → **Ajustes** |
| Productos, precios, stock e imágenes | Panel → **Productos** |
| Foto del banner | Reemplaza `assets/bebe-banner.webp` (mejor vertical, unos 640 px de ancho) |
| Ubicación del puesto | En `index.html`, busca `footer-map` y cambia el enlace y el `src` del mapa |
| Colores | Variables `--color-*` al inicio del `<style>` de `index.html` |

**Paleta de la marca:** lila `#8E84C8` · ciruela `#4A3F7A` · pistacho `#C4E477` · crema `#FAF5E6`.

---

## Backend (Supabase)

Este repositorio contiene solo la interfaz. El backend se edita directamente en Supabase, con código SQL desde su propio **SQL Editor**.

<details>
<summary><b>Ver lo que la app necesita en Supabase</b></summary>

**Tablas:** `categories`, `products`, `product_variants`, `product_images`, `shipping_zones`, `store_settings`, `admins`, `orders`, `order_items`, `payment_proofs`.

**Funciones RPC:** `create_order`, `attach_payment_proof`, `review_payment`, `expire_unpaid_orders`.

**Buckets de almacenamiento:** `payment-proofs`, `product-images`.

**Acceso:** políticas RLS en tablas y buckets, y un usuario de Supabase Auth cuyo `user_id` esté en la tabla `admins`.

</details>

---

## Publicar cambios

1. Edita los archivos y haz *commit* y *push* a GitHub.
2. Cloudflare publica la nueva versión desde el repositorio. Puede tardar unos minutos en verse.
3. Si cambias algo del backend (tablas, políticas, buckets, funciones), hazlo con SQL en el SQL Editor de Supabase: GitHub y Cloudflare no lo tocan.

No hay paso de build: se publica tal cual. El repositorio debe incluir `index.html`, `admin.html`, `config.js` y la carpeta `assets/`.

---

## Diseño y experiencia móvil

La tienda está pensada primero para teléfonos y se adapta a escritorio.

- **Catálogo** en dos columnas, con categorías que se recorren con el dedo.
- **Detalle del producto** como hoja inferior que se arrastra hacia abajo para cerrar.
- **Estilo liquid glass:** header translúcido que se intensifica al hacer scroll, tarjetas que aparecen escalonadas, respuesta táctil con destello y contador del carrito con rebote.
- **Formularios** con texto legible para evitar el zoom automático del navegador móvil.
- **Accesibilidad:** respeta *reducir movimiento*, *reducir transparencia* y *alto contraste*, con áreas táctiles de al menos 44 px.

---

## Solución de problemas

| Síntoma | Qué revisar |
| --- | --- |
| «No pudimos cargar la tienda» | La `url` y la `key` de `config.js`, y que las tablas existan en Supabase |
| No puedo entrar al panel | Que tu `user_id` esté en la tabla `admins` |
| Imágenes rotas | Que la carpeta `assets/` esté junto a `index.html` |
| El mapa no marca el lugar correcto | En Google Maps: Compartir → Insertar un mapa, y pega el nuevo `src` |

---

## Tecnologías

HTML, CSS y JavaScript sin compilación · [GitHub](https://github.com) (código) · [Cloudflare](https://www.cloudflare.com) (hosting) · [Supabase](https://supabase.com) (base de datos, autenticación, RPC y almacenamiento) · `supabase-js` desde jsDelivr.
