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
