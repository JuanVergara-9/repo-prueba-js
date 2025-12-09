# DeliBook - La Esencia de lo Casero

SPA (Single Page Application) con sistema de autenticación completo, desarrollada según las especificaciones técnicas del proyecto.

## Características

-  Sistema de registro y login completo
-  Validaciones de formularios (email, duplicados, contraseña)
-  Control de acceso a secciones privadas
-  Diseño completamente responsivo
-  Código modular y organizado
-  LocalStorage estructurado
-  Usuarios pre-cargados para pruebas

## 📁 Estructura del Proyecto

```
Proyecto instancia de recuperación/
├── index.html          # Página principal
├── css/
│   └── style.css      # Estilos principales
├── js/
│   ├── storage.js     # Gestión de LocalStorage
│   ├── auth.js        # Funciones de autenticación
│   ├── navigation.js  # Navegación entre pantallas
│   └── main.js        # Aplicación principal
├── assets/
│   ├── pescado pa proyecto.jpeg
│   └── silueta persona.jpg
└── README.md
```

##  Pantallas Implementadas

### 1. Home / Bienvenida (Pública)
- Logo y nombre de la aplicación
- Botones de acceso: "Iniciar Sesión" y "Registrarse"
- Cuando hay sesión activa, muestra saludo personalizado

### 2. Registro (Pública)
- Formulario completo con validaciones:
  - Nombre y apellido
  - Email (validación de formato)
  - Usuario (verificación de duplicados)
  - Contraseña (mínimo 6 caracteres)

### 3. Login (Pública)
- Formulario de usuario/email y contraseña
- Validación de credenciales
- Mensajes de error claros

### 4. Espacio de Trabajo (Privada)
- Requiere sesión activa
- Muestra información del usuario
- Botón de logout visible
- Lista de notas rápidas

### 5. Logout
- Mensaje personalizado con nombre del usuario
- Limpia la sesión del localStorage
- Redirige automáticamente al inicio

##  Sistema de Autenticación

### Estructura de LocalStorage

**Usuarios:**
```javascript
localStorage.getItem("usuariosDeliBook")
// Array de objetos: [{ nombre, apellido, email, usuario, pass }, ...]
```

**Sesión:**
```javascript
localStorage.getItem("sesionDeliBook")
// Objeto: { isLogged: true, username: "ejemplo" }
```

### Usuarios Pre-cargados

El sistema incluye 3 usuarios de prueba:
- **Usuario:** tomas | **Email:** tomas@mail.com | **Contraseña:** 123456
- **Usuario:** maria | **Email:** maria@mail.com | **Contraseña:** password123
- **Usuario:** juan | **Email:** juan@mail.com | **Contraseña:** clave123

##  Diseño

- Diseño moderno y limpio
- Paleta de colores azul suave
- Completamente responsivo (móvil y desktop)
- Animaciones suaves
- Tipografía legible
- Botones accesibles y bien dimensionados

##  Tecnologías Utilizadas

- HTML5
- CSS3 (Variables CSS, Flexbox, Grid)
- JavaScript Vanilla (ES6+)
- LocalStorage API

##  Responsive Design

La aplicación se adapta perfectamente a:
-  Móviles (320px+)
-  Tablets (768px+)
-  Desktop (1024px+)

##  Despliegue

Para desplegar en GitHub Pages o Netlify:

1. Sube todos los archivos a tu repositorio
2. Asegúrate de mantener la estructura de carpetas
3. Configura GitHub Pages o Netlify para servir desde la raíz
4. El archivo `index.html` es el punto de entrada

##  Notas Técnicas

- El código está modularizado para facilitar la adición de funcionalidades en la Etapa 3
- Todas las funciones de storage están centralizadas
- El control de acceso redirige automáticamente a login si no hay sesión
- Los mensajes de error son claros e informativos
- La validación de email usa expresiones regulares

##  Autor

Proyecto desarrollado para Intensificación 2025 - Colegio del Carmen Roberto Argumedo

---

**DeliBook** - La esencia de lo casero 

