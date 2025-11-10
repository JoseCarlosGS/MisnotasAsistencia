# Notes & Attendance Microservice

Microservicio GraphQL para gestión de notas, tareas y asistencias escolares usando Apollo Server, MongoDB y TypeScript.

## 🚀 Características

- **GraphQL API** con Apollo Server
- **3 Módulos principales:**
  - 📝 **Notas**: Gestión de notas académicas, disciplinarias y generales
  - 📚 **Tareas**: Control de tareas y calificaciones
  - ✅ **Asistencias**: Registro de asistencia diaria
- **MongoDB** como base de datos
- **TypeScript** para type safety
- **Docker** para containerización

## 📁 Estructura del Proyecto

```
/notes-attendance-service
├── src
│   ├── graphql
│   │   ├── schema.ts         # Schema GraphQL
│   │   └── resolvers.ts      # Resolvers principales
│   ├── modules
│   │   ├── attendance        # Módulo de Asistencias
│   │   │   ├── model.ts
│   │   │   ├── service.ts
│   │   │   └── resolvers.ts
│   │   ├── grades            # Módulo de Tareas
│   │   │   ├── model.ts
│   │   │   ├── service.ts
│   │   │   └── resolvers.ts
│   │   └── notes             # Módulo de Notas
│   │       ├── model.ts
│   │       ├── service.ts
│   │       └── resolvers.ts
│   ├── config
│   │   └── db.ts             # Configuración MongoDB
│   └── index.ts              # Entry point
├── package.json
├── tsconfig.json
├── Dockerfile
└── docker-compose.yml
```

## 🛠️ Instalación

### Requisitos
- Node.js 20+
- MongoDB 7+
- Docker y Docker Compose (opcional)

### Instalación local

```bash
# Clonar el repositorio
git clone <repo-url>
cd notes-attendance-service

# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env

# Iniciar en modo desarrollo
npm run dev
```

### Con Docker

```bash
# Construir e iniciar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f app

# Detener servicios
docker-compose down
```

## 📡 API GraphQL

El servidor estará disponible en: `http://localhost:4000`

### Queries de Ejemplo

#### Obtener todas las asistencias de un alumno
```graphql
query {
  asistencias(filter: { idAlumno: "ALU001" }) {
    id
    fecha
    estado
    observaciones
    idGrupo
    idProfesor
  }
}
```

#### Obtener tareas de un grupo
```graphql
query {
  tareas(filter: { idGrupo: "GRP001" }) {
    id
    titulo
    descripcion
    fechaEntrega
    estado
    calificacion
    idAlumno
  }
}
```

#### Obtener notas por tipo
```graphql
query {
  notas(filter: { 
    idAlumno: "ALU001"
    tipo: academica 
  }) {
    id
    titulo
    contenido
    prioridad
    fechaNota
  }
}
```

### Mutations de Ejemplo

#### Crear asistencia
```graphql
mutation {
  createAsistencia(input: {
    idAlumno: "ALU001"
    idGrupo: "GRP001"
    idProfesor: "PROF001"
    estado: presente
    observaciones: "Llegó a tiempo"
  }) {
    id
    estado
    fecha
  }
}
```

#### Crear tarea
```graphql
mutation {
  createTarea(input: {
    idAlumno: "ALU001"
    idGrupo: "GRP001"
    idProfesor: "PROF001"
    titulo: "Ensayo de Historia"
    descripcion: "Redactar ensayo sobre la independencia"
    fechaEntrega: "2025-11-15T23:59:00Z"
    estado: pendiente
  }) {
    id
    titulo
    estado
  }
}
```

#### Crear nota
```graphql
mutation {
  createNota(input: {
    idAlumno: "ALU001"
    idGrupo: "GRP001"
    idProfesor: "PROF001"
    titulo: "Excelente participación"
    contenido: "El alumno demostró gran interés en la clase"
    tipo: academica
    prioridad: alta
  }) {
    id
    titulo
    tipo
    prioridad
  }
}
```

#### Actualizar tarea
```graphql
mutation {
  updateTarea(
    id: "673f..."
    input: {
      estado: entregada
      calificacion: 95
      comentarios: "Excelente trabajo"
    }
  ) {
    id
    estado
    calificacion
  }
}
```

#### Eliminar asistencia
```graphql
mutation {
  deleteAsistencia(id: "673f...")
}
```

## 🔧 Scripts Disponibles

```bash
# Desarrollo con hot-reload
npm run dev

# Compilar TypeScript
npm run build

# Ejecutar en producción
npm start
```

## 🗄️ Modelos de Datos

### Asistencia
- `idAlumno`: ID del alumno
- `idGrupo`: ID del grupo
- `idProfesor`: ID del profesor
- `fecha`: Fecha de la asistencia
- `estado`: presente | ausente | tardanza | justificado
- `observaciones`: Comentarios adicionales

### Tarea
- `idAlumno`: ID del alumno
- `idGrupo`: ID del grupo
- `idProfesor`: ID del profesor
- `titulo`: Título de la tarea
- `descripcion`: Descripción detallada
- `fechaEntrega`: Fecha límite
- `calificacion`: Nota (0-100)
- `estado`: pendiente | entregada | calificada | atrasada
- `comentarios`: Retroalimentación

### Nota
- `idAlumno`: ID del alumno
- `idGrupo`: ID del grupo
- `idProfesor`: ID del profesor
- `titulo`: Título de la nota
- `contenido`: Contenido de la nota
- `tipo`: academica | disciplinaria | general
- `prioridad`: baja | media | alta
- `fechaNota`: Fecha de la nota

## 🐳 Docker

El proyecto incluye configuración completa de Docker:
- **Dockerfile**: Imagen de Node.js Alpine optimizada
- **docker-compose.yml**: Orquestación de servicios (App + MongoDB)
- Volúmenes persistentes para MongoDB
- Red aislada para los servicios

## 📝 Variables de Entorno

```env
PORT=4000                    # Puerto del servidor
NODE_ENV=development         # Entorno (development/production)
MONGODB_URI=mongodb://...    # URI de MongoDB
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, crea un issue o pull request.

## 📄 Licencia

ISC