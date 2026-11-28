# Eliminación de `is_active` · paso 1

## Alcance aplicado

Se retiró `is_active` de los esquemas de usuario y equipo, de la lectura y escritura de ambos repositorios, de la comprobación del login y del script de carga inicial. El catálogo devuelve todos los equipos. El archivo histórico sigue identificado por su correo reservado y su login queda rechazado.

El borrado de usuarios y equipos queda temporalmente bloqueado con HTTP 409. Antes de habilitarlo hay que aplicar el siguiente paso acordado: guardar en cada parte los datos del equipo y del autor correspondientes al momento del trabajo. Así se evita perder información histórica entre pasos.

Las descripciones afectadas en README, memoria y colecciones Postman se actualizaron. La colección extensa espera 409 en el caso de borrado de equipo.

## Estado de la base de datos

Este paso solo cambia archivos. Los documentos ya existentes en MongoDB pueden conservar el campo `is_active`. Mongoose no lo usa tras este cambio. No se ejecutó ninguna migración ni se borraron datos de MongoDB.

## Cómo revertir este paso

Los cambios se hicieron partiendo del commit `32b7ebf3bbc1a5f0730208ef4fd2ba585ca12c17`. Antes de revertir, revisa `git status` y preserva los cambios ajenos, especialmente `.env.example`, que ya estaba modificado. Compara cada archivo afectado con ese commit mediante `git diff 32b7ebf -- <ruta>` y restaura selectivamente las modificaciones de este paso. Los archivos afectados son `src/models/user.model.js`, `src/models/equipment.model.js`, `src/repository/user.repository.js`, `src/repository/equipment.repository.js`, `src/controllers/auth.controller.js`, `dataBase/scripts/01-seed.js`, `README.md`, `docs/memory.md` y las dos colecciones de `postman/`. Elimina este documento al completar la reversión.

Si se realizan los pasos posteriores de copia histórica o migración, revierte primero esos pasos en orden inverso. Este paso no requiere restaurar datos de MongoDB.
