## Guía de arranque

### Requisitos

- Docker Desktop instalado y iniciado.
- MongoDB Compass o una terminal con `mongosh` (opcional si se utiliza la terminal del contenedor).

### 1. Arrancar MongoDB

Desde la carpeta raíz del proyecto, donde se encuentra `compose.yml`, ejecuta:

```powershell
docker compose up -d
```

Comprueba que el contenedor está funcionando:

```powershell
docker compose ps
```

El estado de `mongo` debe ser `Up` o `running`. MongoDB quedará disponible en `localhost:27017`.

### 2. Conectarse con mongosh

Abre una terminal dentro del contenedor:

```powershell
docker exec -it mongo mongosh
```

Dentro de `mongosh`, selecciona la base de datos de la práctica:

```javascript
db = db.getSiblingDB("tienda");
show collections;
```

También puedes ejecutarla desde tu equipo si tienes `mongosh` instalado:

```powershell
mongosh "mongodb://localhost:27017"
```

### 3. Conectarse con MongoDB Compass

En Compass utiliza la siguiente URI:

```text
mongodb://localhost:27017
```

Selecciona la base de datos `tienda` y abre la colección `productos`.

### 4. Ejecutar las soluciones

Desde la carpeta raíz del proyecto y con `mongosh` instalado en el equipo:

```powershell
mongosh "mongodb://localhost:27017/tienda"
```

```javascript
load("soluciones.js");
```

Como alternativa, puedes copiar el archivo al contenedor y cargarlo desde su terminal:

```powershell
docker cp soluciones.js mongo:/tmp/soluciones.js
docker exec -it mongo mongosh "mongodb://localhost:27017/tienda"
```

Dentro de `mongosh`:

```javascript
load("/tmp/soluciones.js");
```

El archivo `soluciones.js` incluye operaciones de práctica que modifican datos e índices:

- Los ejercicios del bloque 4 usan la colección `productos_practica`.
- Los ejercicios 65 y 66 crean índices en `productos`.
- El ejercicio 67 crea un índice único sobre `codigo`; si ya existe otro documento con el mismo código en `productos`, la creación del índice puede fallar.
- El ejercicio 68 recrea la colección `usuarios` y el ejercicio 70 modifica sus reglas de validación.
- Las operaciones de prueba pueden generar errores controlados, por ejemplo al insertar datos duplicados o documentos que no cumplen la validación.

Si se ejecuta varias veces, algunas operaciones pueden modificar datos de forma acumulativa o mostrar errores esperados. Para repetir la práctica desde un estado inicial limpio, reinicia los contenedores y elimina el volumen local:

```powershell
docker compose down
Remove-Item -Recurse -Force data
docker compose up -d
```

### 5. Comprobar los datos

```javascript
db.productos.countDocuments();
db.productos.findOne();
```

### 6. Reiniciar o detener

Detener los contenedores conservando los datos:

```powershell
docker compose stop
```

Iniciar nuevamente los contenedores detenidos:

```powershell
docker compose start
```

Detener y eliminar los contenedores sin borrar los datos del volumen local:

```powershell
docker compose down
```

Para reconstruir el entorno desde cero y eliminar también la base persistida:

```powershell
docker compose down
Remove-Item -Recurse -Force data
docker compose up -d
```
