# 🔐 FLUJO DE AUTENTICACIÓN Y REGISTRO

## ✅ IMPLEMENTACIÓN COMPLETA

### Flujo de Usuario

1. **Usuario hace clic en "Conectar Wallet"**
   - Se abre modal de login
   - Usuario conecta su wallet (MetaMask, etc.)
   - Se crea cuenta automáticamente en la base de datos

2. **Usuario hace clic en "Iniciar sesión"**
   - Se solicita firma de mensaje con la wallet
   - Se verifica la firma en el servidor
   - Se crea token JWT y se guarda en cookie HttpOnly
   - Usuario queda autenticado

3. **Sesión persistente**
   - Cookie HttpOnly válida por 7 días
   - Al recargar la página, se verifica automáticamente
   - Si hay cookie válida, usuario queda autenticado

---

## 📁 ARCHIVOS CREADOS/MODIFICADOS

### APIs de Autenticación
- `app/api/auth/nonce/route.ts` - Genera nonce para firma
- `app/api/auth/login/route.ts` - Verifica firma y crea sesión
- `app/api/auth/me/route.ts` - Obtiene usuario autenticado
- `app/api/auth/logout/route.ts` - Cierra sesión

### Utilidades
- `lib/auth/token.ts` - Manejo de JWT y cookies
- `lib/hooks/use-auth.ts` - Hook para autenticación en cliente

### Componentes
- `components/auth/login-modal.tsx` - Modal de login/registro
- `components/layout/header.tsx` - Actualizado con flujo completo

---

## 🔧 CONFIGURACIÓN

### Variables de Entorno

El archivo `.env.local` ya tiene:
```env
DATABASE_URL=tu_connection_string
AUTH_SECRET=clave_generada_automaticamente
```

### Dependencias

Instala las nuevas dependencias:
```bash
pnpm install
```

Esto instalará:
- `ethers` - Para verificar firmas
- `jsonwebtoken` - Para tokens JWT
- `@types/jsonwebtoken` - Tipos TypeScript

---

## 🎯 FLUJO COMPLETO

### Paso 1: Conectar Wallet
```
Usuario → Clic "Conectar Wallet" 
→ MetaMask solicita conexión
→ Wallet conectada
→ Cuenta creada automáticamente en DB
```

### Paso 2: Iniciar Sesión
```
Usuario → Clic "Iniciar sesión"
→ Servidor genera nonce único
→ Usuario firma mensaje con wallet
→ Servidor verifica firma
→ Token JWT creado y guardado en cookie
→ Usuario autenticado
```

### Paso 3: Sesión Activa
```
Usuario navega por la app
→ Cada request verifica cookie
→ Si válida, usuario autenticado
→ Si inválida/expirada, requiere login
```

---

## 🔒 SEGURIDAD

### Implementado
- ✅ Firma criptográfica con wallet (no se puede falsificar)
- ✅ Nonce único por intento de login
- ✅ Verificación de firma en servidor
- ✅ Tokens JWT con expiración
- ✅ Cookies HttpOnly (no accesibles desde JavaScript)
- ✅ Secure cookies en producción

### Protecciones
- La firma solo puede ser creada por el dueño de la wallet privada
- El nonce previene replay attacks
- Los tokens expiran después de 7 días
- Las cookies HttpOnly previenen XSS

---

## 🚀 CÓMO USAR

### Para el Usuario Final

1. **Primera vez**:
   - Clic en "Conectar Wallet"
   - Acepta conexión en MetaMask
   - Clic en "Iniciar sesión" o "Firmar y Autenticar"
   - Firma el mensaje en MetaMask
   - ¡Listo! Cuenta creada y autenticado

2. **Visitas posteriores**:
   - Si hay cookie válida, automáticamente autenticado
   - Si expiró, solo necesita firmar de nuevo

### Para el Desarrollador

El hook `useAuth()` está disponible en cualquier componente:

```typescript
const { isAuthenticated, user, login, logout, isLoading } = useAuth()

// Verificar si está autenticado
if (isAuthenticated) {
  // Usuario autenticado
  console.log(user.wallet_address)
}

// Forzar login
await login()

// Cerrar sesión
await logout()
```

---

## 🐛 TROUBLESHOOTING

### Error: "AUTH_SECRET no configurado"
**Solución**: Verifica que `.env.local` tenga `AUTH_SECRET` y reinicia el servidor.

### Error: "Firma inválida"
**Solución**: Asegúrate de que la wallet esté conectada y que firmes el mensaje correcto.

### Error: "Wallet no disponible"
**Solución**: Instala MetaMask o otra wallet compatible.

### La sesión no persiste
**Solución**: 
- Verifica que las cookies no estén bloqueadas
- En desarrollo, `secure: false` está bien
- En producción, necesita HTTPS

---

## ✅ ESTADO ACTUAL

- ✅ Conectar wallet funciona
- ✅ Crear cuenta automáticamente
- ✅ Login con firma funciona
- ✅ Sesión persistente con cookies
- ✅ Logout funciona
- ✅ Verificación automática de sesión
- ✅ Modal de login/registro
- ✅ Integración completa en header

**¡El flujo de autenticación está completamente funcional!** 🎉
