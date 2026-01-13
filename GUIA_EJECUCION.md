# 🚀 GUÍA DE EJECUCIÓN - HORNYBETS

Esta guía te ayudará a ejecutar el proyecto completo (frontend + backend) en tu máquina local.

## 📋 PREREQUISITOS

Antes de comenzar, asegúrate de tener instalado:

1. **Node.js** (versión 18 o superior)
   ```bash
   node --version
   ```

2. **pnpm** (gestor de paquetes)
   ```bash
   npm install -g pnpm
   # o
   brew install pnpm  # macOS
   ```

3. **PostgreSQL** (base de datos)
   - Opción 1: Instalar PostgreSQL localmente
   - Opción 2: Usar Neon (recomendado para desarrollo) - https://neon.tech

4. **MetaMask** o cualquier wallet Web3 (para conectar en el navegador)

---

## 🔧 CONFIGURACIÓN INICIAL

### Paso 1: Clonar/Descargar el Proyecto

Si aún no lo tienes, asegúrate de estar en el directorio del proyecto:
```bash
cd prediction-market-mvp
```

### Paso 2: Instalar Dependencias

```bash
pnpm install
```

Esto instalará todas las dependencias necesarias (puede tardar unos minutos).

### Paso 3: Configurar Base de Datos

#### Opción A: Usar Neon (Recomendado - Gratis)

1. Ve a https://neon.tech y crea una cuenta gratuita
2. Crea un nuevo proyecto
3. Copia la **Connection String** (se ve así: `postgresql://user:password@host/database?sslmode=require`)

#### Opción B: PostgreSQL Local

1. Instala PostgreSQL en tu máquina
2. Crea una base de datos:
   ```bash
   createdb hornybets
   ```
3. Tu connection string será: `postgresql://usuario:password@localhost:5432/hornybets`

### Paso 4: Crear Archivo de Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```bash
touch .env.local
```

Agrega la siguiente variable:

```env
DATABASE_URL=tu_connection_string_aqui
```

**Ejemplo con Neon:**
```env
DATABASE_URL=postgresql://usuario:password@ep-xxx.region.aws.neon.tech/dbname?sslmode=require
```

**Ejemplo con PostgreSQL local:**
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/hornybets
```

### Paso 5: Inicializar la Base de Datos

Ejecuta los scripts SQL para crear las tablas y datos iniciales:

#### Si usas Neon:
1. Ve al dashboard de Neon
2. Abre el SQL Editor
3. Ejecuta los scripts en este orden:
   - `scripts/001-create-schema.sql`
   - `scripts/002-seed-sample-markets.sql`
   - `scripts/003-advanced-markets-schema.sql` (si existe)

#### Si usas PostgreSQL local:

```bash
# Conecta a tu base de datos
psql hornybets

# Luego ejecuta los scripts (copia y pega el contenido):
\i scripts/001-create-schema.sql
\i scripts/002-seed-sample-markets.sql
\i scripts/003-advanced-markets-schema.sql  # si existe
```

**O desde la terminal:**
```bash
psql $DATABASE_URL -f scripts/001-create-schema.sql
psql $DATABASE_URL -f scripts/002-seed-sample-markets.sql
```

---

## ▶️ EJECUTAR EL PROYECTO

### Modo Desarrollo (Recomendado)

Este comando ejecuta **tanto el frontend como el backend** en un solo servidor:

```bash
pnpm dev
```

El proyecto estará disponible en:
- **Frontend**: http://localhost:3000
- **API Routes (Backend)**: http://localhost:3000/api/*

**Nota**: Next.js integra frontend y backend, así que con un solo comando tienes todo corriendo.

### Modo Producción

Si quieres probar el build de producción:

```bash
# 1. Construir el proyecto
pnpm build

# 2. Ejecutar en modo producción
pnpm start
```

---

## 🎯 VERIFICAR QUE TODO FUNCIONA

1. **Abre tu navegador** en http://localhost:3000
2. Deberías ver la página de inicio de HornyBets
3. **Navega a `/mercados`** para ver los mercados de ejemplo
4. **Intenta conectar tu wallet** (botón en el header)

---

## 🔍 TROUBLESHOOTING

### Error: "DATABASE_URL is not defined"

**Solución**: Asegúrate de que el archivo `.env.local` existe y tiene la variable `DATABASE_URL` correctamente configurada.

### Error: "Cannot connect to database"

**Soluciones**:
- Verifica que tu connection string es correcta
- Si usas Neon, asegúrate de que el proyecto esté activo
- Si usas PostgreSQL local, verifica que el servicio esté corriendo:
  ```bash
  # macOS
  brew services start postgresql
  
  # Linux
  sudo systemctl start postgresql
  ```

### Error: "Module not found" o errores de dependencias

**Solución**: 
```bash
# Elimina node_modules y reinstala
rm -rf node_modules
pnpm install
```

### Error: "Port 3000 already in use"

**Solución**: 
```bash
# Usa otro puerto
pnpm dev -- -p 3001
```

O mata el proceso que está usando el puerto:
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### La página carga pero no hay datos

**Solución**: Verifica que ejecutaste los scripts SQL para poblar la base de datos con datos de ejemplo.

---

## 📁 ESTRUCTURA DE ARCHIVOS IMPORTANTES

```
prediction-market-mvp/
├── .env.local              # Variables de entorno (CREAR ESTE ARCHIVO)
├── app/                     # Frontend + API Routes (Backend)
│   ├── page.tsx            # Página principal
│   ├── api/                 # Endpoints del backend
│   │   ├── markets/        # API de mercados
│   │   ├── orders/         # API de órdenes
│   │   └── ...
│   └── ...
├── lib/
│   └── db/
│       └── index.ts        # Conexión a la base de datos
├── scripts/                 # Scripts SQL
│   ├── 001-create-schema.sql
│   └── 002-seed-sample-markets.sql
└── package.json
```

---

## 🎨 COMANDOS ÚTILES

```bash
# Desarrollo
pnpm dev                    # Inicia servidor de desarrollo

# Producción
pnpm build                  # Construye para producción
pnpm start                  # Inicia servidor de producción

# Utilidades
pnpm lint                   # Ejecuta el linter
```

---

## 🌐 CONECTAR WALLET

Para usar las funcionalidades de Web3:

1. Instala **MetaMask** en tu navegador
2. Crea o importa una wallet
3. En la aplicación, haz clic en "Conectar Wallet"
4. Acepta la conexión en MetaMask

**Nota**: Para desarrollo local, puedes usar la red de prueba de Base o cualquier red configurada.

---

## 📝 NOTAS IMPORTANTES

1. **Frontend y Backend están integrados**: Next.js maneja ambos, no necesitas ejecutar servidores separados.

2. **Base de datos es necesaria**: Sin la base de datos configurada, la aplicación no funcionará correctamente.

3. **Variables de entorno**: El archivo `.env.local` NO se sube a git (está en .gitignore), así que cada desarrollador debe crearlo.

4. **Datos de ejemplo**: Los scripts SQL incluyen mercados de ejemplo para probar la aplicación.

---

## ✅ CHECKLIST DE SETUP

- [ ] Node.js instalado (v18+)
- [ ] pnpm instalado
- [ ] Base de datos configurada (Neon o PostgreSQL local)
- [ ] Archivo `.env.local` creado con `DATABASE_URL`
- [ ] Scripts SQL ejecutados
- [ ] Dependencias instaladas (`pnpm install`)
- [ ] Servidor corriendo (`pnpm dev`)
- [ ] Aplicación accesible en http://localhost:3000

---

## 🆘 ¿NECESITAS AYUDA?

Si encuentras problemas:

1. Verifica que todos los prerrequisitos estén instalados
2. Revisa los logs en la terminal donde ejecutaste `pnpm dev`
3. Verifica la consola del navegador (F12) para errores del frontend
4. Asegúrate de que la base de datos esté accesible y tenga las tablas creadas

---

**¡Listo!** Ahora deberías tener el proyecto corriendo completamente. 🎉
