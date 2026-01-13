# 🚀 Guía Completa de Despliegue - HornyBets

Esta guía te ayudará a desplegar tu aplicación completa (frontend + backend) en producción.

## 📋 Tabla de Contenidos

1. [Opciones de Hosting](#opciones-de-hosting)
2. [Preparación del Proyecto](#preparación-del-proyecto)
3. [Despliegue en Vercel (Recomendado)](#despliegue-en-vercel-recomendado)
4. [Despliegue en Railway](#despliegue-en-railway)
5. [Despliegue en Render](#despliegue-en-render)
6. [Configuración de Base de Datos](#configuración-de-base-de-datos)
7. [Variables de Entorno](#variables-de-entorno)
8. [Dominio Personalizado](#dominio-personalizado)
9. [Verificación Post-Despliegue](#verificación-post-despliegue)

---

## 🌐 Opciones de Hosting

### Recomendaciones por caso de uso:

- **Vercel** (⭐ Recomendado): Ideal para Next.js, despliegue automático, gratis para proyectos pequeños
- **Railway**: Fácil de usar, buena para full-stack apps, $5/mes crédito gratis
- **Render**: Similar a Railway, gratis con limitaciones
- **AWS/GCP/Azure**: Para proyectos enterprise, más complejo pero más control

---

## 🔧 Preparación del Proyecto

### 1. Verificar que todo funciona localmente

```bash
# Instalar dependencias
pnpm install

# Verificar que compile
pnpm build

# Probar localmente
pnpm dev
```

### 2. Preparar el repositorio Git

```bash
# Si no tienes git inicializado
git init
git add .
git commit -m "Initial commit"

# Crear repositorio en GitHub/GitLab
# Luego conectar:
git remote add origin https://github.com/tu-usuario/tu-repo.git
git push -u origin main
```

### 3. Crear archivo `.env.production` (opcional, para referencia)

```env
# Base de datos
DATABASE_URL=tu_url_de_neon_aqui

# Autenticación
AUTH_SECRET=tu_secret_super_seguro_aqui_minimo_32_caracteres

# Entorno
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://tu-dominio.com
```

---

## 🚀 Despliegue en Vercel (Recomendado)

Vercel es la plataforma oficial de Next.js y es la más fácil para este proyecto.

### Paso 1: Crear cuenta en Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Regístrate con GitHub/GitLab/Bitbucket
3. Conecta tu repositorio

### Paso 2: Configurar el proyecto

1. En el dashboard de Vercel, haz clic en "Add New Project"
2. Selecciona tu repositorio
3. Vercel detectará automáticamente que es Next.js

### Paso 3: Configurar Variables de Entorno

En la sección "Environment Variables", agrega:

```
DATABASE_URL = tu_url_de_neon
AUTH_SECRET = genera_un_secret_aleatorio_de_32_caracteres_minimo
NODE_ENV = production
```

**Para generar AUTH_SECRET:**
```bash
# En tu terminal
openssl rand -base64 32
# O usa: https://generate-secret.vercel.app/32
```

### Paso 4: Configurar Build Settings

- **Framework Preset**: Next.js (auto-detectado)
- **Build Command**: `pnpm build` (o `npm run build`)
- **Output Directory**: `.next` (automático)
- **Install Command**: `pnpm install` (o `npm install`)

### Paso 5: Desplegar

1. Haz clic en "Deploy"
2. Espera a que termine el build (2-5 minutos)
3. Tu app estará disponible en `tu-proyecto.vercel.app`

### Paso 6: Configurar Dominio (Opcional)

1. Ve a Settings > Domains
2. Agrega tu dominio personalizado
3. Sigue las instrucciones de DNS

---

## 🚂 Despliegue en Railway

Railway es excelente para aplicaciones full-stack.

### Paso 1: Crear cuenta

1. Ve a [railway.app](https://railway.app)
2. Regístrate con GitHub
3. Haz clic en "New Project"

### Paso 2: Conectar repositorio

1. Selecciona "Deploy from GitHub repo"
2. Elige tu repositorio
3. Railway detectará Next.js automáticamente

### Paso 3: Configurar Variables

En la pestaña "Variables", agrega:

```
DATABASE_URL = tu_url_de_neon
AUTH_SECRET = tu_secret_aleatorio
NODE_ENV = production
PORT = 3000
```

### Paso 4: Configurar Build

Railway detectará automáticamente, pero puedes verificar:

- **Build Command**: `pnpm build`
- **Start Command**: `pnpm start`
- **Root Directory**: `/` (raíz del proyecto)

### Paso 5: Desplegar

Railway desplegará automáticamente. Obtendrás una URL como `tu-proyecto.up.railway.app`

---

## 🎨 Despliegue en Render

Render ofrece un plan gratuito con algunas limitaciones.

### Paso 1: Crear cuenta

1. Ve a [render.com](https://render.com)
2. Regístrate con GitHub
3. Haz clic en "New +" > "Web Service"

### Paso 2: Conectar repositorio

1. Conecta tu repositorio de GitHub
2. Selecciona la rama `main` o `master`

### Paso 3: Configurar servicio

- **Name**: `hornybets` (o el nombre que prefieras)
- **Environment**: `Node`
- **Build Command**: `pnpm install && pnpm build`
- **Start Command**: `pnpm start`
- **Plan**: Free (o el que prefieras)

### Paso 4: Variables de Entorno

En "Environment Variables", agrega:

```
DATABASE_URL = tu_url_de_neon
AUTH_SECRET = tu_secret_aleatorio
NODE_ENV = production
```

### Paso 5: Desplegar

Haz clic en "Create Web Service" y espera el despliegue.

---

## 🗄️ Configuración de Base de Datos

Ya tienes Neon configurado, pero aquí hay algunos tips:

### Verificar conexión

1. Ve a tu dashboard de Neon
2. Copia la connection string
3. Asegúrate de que incluya `?sslmode=require`
4. Verifica que todas las tablas estén creadas ejecutando los scripts SQL en orden:
   - `001-create-schema.sql`
   - `003-advanced-markets-schema.sql`
   - `004-innovative-markets-schema.sql`
   - `007-add-user-fields.sql`

### Optimizaciones para producción

```sql
-- Crear índices adicionales si es necesario
CREATE INDEX IF NOT EXISTS idx_markets_creator ON markets(creator_id);
CREATE INDEX IF NOT EXISTS idx_markets_type ON markets(market_type);
CREATE INDEX IF NOT EXISTS idx_markets_created ON markets(created_at DESC);
```

---

## 🔐 Variables de Entorno

### Variables Requeridas

```env
# Base de datos (Neon)
DATABASE_URL=postgresql://user:password@host/db?sslmode=require

# Autenticación (generar uno nuevo para producción)
AUTH_SECRET=tu_secret_super_seguro_minimo_32_caracteres

# Entorno
NODE_ENV=production
```

### Variables Opcionales

```env
# URL de la aplicación (para CORS, emails, etc.)
NEXT_PUBLIC_APP_URL=https://tu-dominio.com

# Analytics (si usas Vercel Analytics, se configura automáticamente)
# NEXT_PUBLIC_VERCEL_ANALYTICS_ID=...
```

### Generar AUTH_SECRET seguro

```bash
# Opción 1: OpenSSL
openssl rand -base64 32

# Opción 2: Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Opción 3: Online
# https://generate-secret.vercel.app/32
```

---

## 🌍 Dominio Personalizado

### Configurar DNS

1. **Comprar dominio** (Namecheap, GoDaddy, Google Domains, etc.)

2. **Configurar registros DNS:**

   **Para Vercel:**
   ```
   Tipo: CNAME
   Nombre: @ o www
   Valor: cname.vercel-dns.com
   ```

   **Para Railway:**
   ```
   Tipo: CNAME
   Nombre: @ o www
   Valor: tu-proyecto.up.railway.app
   ```

   **Para Render:**
   ```
   Tipo: CNAME
   Nombre: @ o www
   Valor: tu-proyecto.onrender.com
   ```

3. **Esperar propagación DNS** (puede tardar hasta 48 horas, normalmente 1-2 horas)

4. **Configurar SSL** (automático en Vercel/Railway/Render)

---

## ✅ Verificación Post-Despliegue

### Checklist de verificación:

- [ ] La aplicación carga correctamente
- [ ] Puedes conectarte con wallet (MetaMask)
- [ ] El login/registro funciona
- [ ] Puedes crear mercados
- [ ] Los mercados se muestran correctamente
- [ ] La base de datos está conectada (verifica en Neon dashboard)
- [ ] Las cookies de autenticación funcionan (verifica en DevTools > Application > Cookies)
- [ ] El dominio personalizado funciona (si lo configuraste)
- [ ] HTTPS está activo (verifica el candado en el navegador)

### Comandos útiles para debugging:

```bash
# Ver logs en Vercel
# Ve a tu proyecto > Deployments > Click en el deployment > View Function Logs

# Ver logs en Railway
# Ve a tu proyecto > Deployments > Click en el deployment > View Logs

# Ver logs en Render
# Ve a tu servicio > Logs
```

### Errores comunes y soluciones:

**Error: "Database connection failed"**
- Verifica que `DATABASE_URL` esté correctamente configurada
- Asegúrate de que la conexión incluya `?sslmode=require`
- Verifica que el IP de tu servidor esté permitido en Neon (si aplica)

**Error: "AUTH_SECRET is not set"**
- Verifica que la variable de entorno esté configurada
- Asegúrate de que tenga al menos 32 caracteres

**Error: "Cookies not working"**
- Verifica que `NEXT_PUBLIC_APP_URL` esté configurada correctamente
- En producción, las cookies requieren HTTPS
- Verifica que `secure: true` esté configurado en producción

**Error: "Build failed"**
- Revisa los logs de build
- Verifica que todas las dependencias estén en `package.json`
- Asegúrate de que `pnpm install` o `npm install` funcione localmente

---

## 📊 Monitoreo y Mantenimiento

### Recomendaciones:

1. **Configurar alertas** en tu plataforma de hosting
2. **Monitorear logs** regularmente
3. **Hacer backups** de la base de datos (Neon tiene backups automáticos)
4. **Actualizar dependencias** regularmente:
   ```bash
   pnpm update
   ```

### Herramientas útiles:

- **Vercel Analytics**: Automático si usas Vercel
- **Sentry**: Para error tracking (opcional)
- **LogRocket**: Para session replay (opcional)

---

## 🎯 Próximos Pasos

1. ✅ Desplegar la aplicación
2. ✅ Configurar dominio personalizado
3. ✅ Configurar monitoreo y alertas
4. ✅ Optimizar performance (imágenes, caching, etc.)
5. ✅ Configurar CI/CD para despliegues automáticos

---

## 📞 Soporte

Si tienes problemas:

1. Revisa los logs de tu plataforma de hosting
2. Verifica las variables de entorno
3. Asegúrate de que la base de datos esté accesible
4. Revisa la documentación de tu plataforma de hosting

---

## 🎉 ¡Listo!

Tu aplicación debería estar funcionando en producción. ¡Felicitaciones! 🚀
