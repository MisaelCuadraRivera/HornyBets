#!/bin/bash

# Script de verificación para despliegue
# Ejecuta: bash scripts/check-deployment.sh

echo "🔍 Verificando configuración para despliegue..."
echo ""

# Verificar variables de entorno
echo "📋 Variables de entorno requeridas:"
echo "  - DATABASE_URL: ${DATABASE_URL:+✅ Configurada} ${DATABASE_URL:-❌ No configurada}"
echo "  - AUTH_SECRET: ${AUTH_SECRET:+✅ Configurada} ${AUTH_SECRET:-❌ No configurada}"
echo "  - NODE_ENV: ${NODE_ENV:-❌ No configurada (debería ser 'production')}"
echo ""

# Verificar que el proyecto compile
echo "🔨 Verificando que el proyecto compile..."
if pnpm build > /dev/null 2>&1; then
    echo "✅ Build exitoso"
else
    echo "❌ Error en el build. Ejecuta 'pnpm build' para ver detalles."
    exit 1
fi

echo ""
echo "✅ Verificación completada. El proyecto está listo para desplegar."
echo ""
echo "📚 Siguiente paso: Lee GUIA_DESPLIEGUE.md para instrucciones detalladas."
