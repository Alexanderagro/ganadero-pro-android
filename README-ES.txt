# GANADERO PRO — proyecto Android inicial

Este paquete envuelve el prototipo web 0.4 en Capacitor para generar un APK Android de prueba.

## Requisitos
- Cuenta GitHub gratuita.
- Repositorio público para aprovechar minutos gratuitos de GitHub Actions.
- Conexión a Internet al compilar.
- Android 7 o posterior como objetivo inicial; compatibilidad final debe probarse en el dispositivo.

## Compilar APK desde GitHub (sin PC)
1. Crear un repositorio público llamado `ganadero-pro-android`.
2. Subir TODOS los archivos y carpetas de este ZIP, conservando la estructura.
3. Abrir la pestaña **Actions** del repositorio.
4. Seleccionar **Construir APK Android** y pulsar **Run workflow** (o esperar la primera compilación tras subir a `main`).
5. Cuando termine correctamente, abrir la ejecución y descargar el artefacto `GANADERO-PRO-debug`.
6. Descomprimirlo en el teléfono e instalar `app-debug.apk`. Android puede pedir autorización para instalar desde esa fuente.

## Notificaciones
El proyecto integra `@capacitor/local-notifications`. Android 13 o posterior requiere permiso de notificaciones; Android 12+ puede requerir autorización para alarmas exactas si se necesita puntualidad exacta. El usuario puede restringir notificaciones o alarmas desde Ajustes.

## Datos actuales y migración
Los datos guardados en el navegador `content://` de Acode NO se transfieren automáticamente al APK: el origen/almacenamiento de la aplicación cambia. Antes de instalar la APK, exporta un respaldo JSON desde GANADERO PRO > Informes. La importación del respaldo al APK debe verificarse antes de confiarle los datos reales. No borres la versión anterior ni los datos del navegador hasta comprobar la restauración.

## Estado
Es un primer cascarón de compilación, no una versión final de producción. La persistencia robusta con SQLite, importación/exportación probada, edición de recordatorios y alarmas tras reinicio deben validarse antes del uso comercial.
