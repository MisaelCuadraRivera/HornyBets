# ⚡ Despliegue Rápido - HornyBets

## 🚀 Opción Más Rápida: Vercel (5 minutos)

### 1. Preparar el código
```bash
# Asegúrate de que todo esté en Git
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 2. Desplegar en Vercel
1. Ve a [vercel.com](https://vercel.com) y regístrate con GitHub
2. Click en "Add New Project"
3. Selecciona tu repositorio
4. Configura estas variables de entorno:

```
DATABASE_URL = tu_url_de_neon
AUTH_SECRET = [genera con: openssl rand -base64 32]
NODE_ENV = production
```

5. Click en "Deploy"
6. ✅ ¡Listo! Tu app estará en `tu-proyecto.vercel.app`

---

## 🔐 Generar AUTH_SECRET

```bash
# Opción 1: Terminal
openssl rand -base64 32

# Opción 2: Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

---

## ✅ Checklist Pre-Despliegue

- [ ] Código en GitHub/GitLab
- [ ] Base de datos Neon configurada
- [ ] Scripts SQL ejecutados en Neon
- [ ] Variables de entorno preparadas
- [ ] `pnpm build` funciona localmente

---

## 📚 Guía Completa

Para más detalles, lee `GUIA_DESPLIEGUE.md`

---

## 🆘 Problemas Comunes

**Error: "Database connection failed"**
→ Verifica que `DATABASE_URL` tenga `?sslmode=require`

**Error: "AUTH_SECRET is not set"**
→ Asegúrate de que tenga mínimo 32 caracteres

**Error: "Build failed"**
→ Ejecuta `pnpm build` localmente para ver el error específico
