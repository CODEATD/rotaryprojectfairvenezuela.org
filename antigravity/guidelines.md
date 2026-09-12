# Paleta de colores (usar exactamente estos valores)

### Variables CSS Principales (`:root`)
- `--color-bg`: `#ffffff` (Fondo general)
- `--color-surface`: `#f4f4f4` (Superficie / fondo secundario)
- `--color-text`: `#1a1a1a` (Texto principal y títulos)
- `--color-text-muted`: `#555555` (Texto atenuado / subtítulos)
- `--color-neon`: `#019fcb` (Azul Rotary / Cian de acento)
- `--color-neon-rgb`: `1, 159, 203` (RGB numérico para opacidades)
- `--color-border`: `rgba(0, 0, 0, 0.1)` (Borde sutil)

### Sombras y transparencias clave
- Sombra botón hover: `rgba(1, 159, 203, 0.4)` (`rgba(var(--color-neon-rgb), 0.4)`)
- Sombra secundaria: `rgba(0, 0, 0, 0.05)`
- Sombra de tarjetas: `rgba(0, 0, 0, 0.1)`
- Borde hover: `rgba(0, 0, 0, 0.2)`

# Tipografía

- **Familia principal**: `"Open Sans", sans-serif`
  - `--font-heading`: `"Open Sans", sans-serif`
  - `--font-body`: `"Open Sans", sans-serif`
- **Google Fonts**: Open Sans (pesos `300`, `400`, `500`, `600`, `700`, `800`)
- **Jerarquía en styles.css**:
  - Base: `16px` / `line-height: 1.6`
  - Hero Title (`.hero__title`): `clamp(2rem, 5vw, 3.75rem)` | Peso: `500` | `line-height: 1.15` | `letter-spacing: -0.02em`
  - Hero Subtitle (`.hero__subtitle`): `clamp(0.875rem, 1.5vw, 1.05rem)` | Peso: `400` | `line-height: 1.7`
  - Enlaces (`.header__link`): `0.95rem` | Peso: `600`
  - Botón Cabecera (`.header__btn`): `0.9rem` | Peso: `600` | `letter-spacing: 0.05em` | `text-transform: uppercase`
  - Botón CTA (`.hero__cta`): `0.9rem` | Peso: `500`

# Prioridades

- Trabaja pensando en reutilizar componentes y estilos.
- Crea componentes para las tarjetas o cualquier elemento que se repita
- Maneja carpetas y subcarpetas acorde a las páginas que estás trabajando
- No hagas configuraciones ni instalaciones de librerías sin consultar primero.