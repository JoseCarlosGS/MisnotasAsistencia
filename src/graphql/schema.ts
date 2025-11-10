export const typeDefs = `#graphql
  scalar DateTime

  # ============= ASISTENCIA =============
  type Asistencia {
    id: ID!
    idAlumno: String!
    idGrupo: String!
    idProfesor: String!
    fecha: DateTime!
    estado: EstadoAsistencia!
    observaciones: String
    createdAt: DateTime!
    updatedAt: DateTime!
  }

  enum EstadoAsistencia {
    presente
    ausente
    tardanza
    justificado
  }

  input CreateAsistenciaInput {
    idAlumno: String!
    idGrupo: String!
    idProfesor: String!
    fecha: DateTime
    estado: EstadoAsistencia!
    observaciones: String
  }

  input UpdateAsistenciaInput {
    estado: EstadoAsistencia
    observaciones: String
  }

  input AsistenciaFilter {
    idAlumno: String
    idGrupo: String
    idProfesor: String
    fechaInicio: DateTime
    fechaFin: DateTime
  }

  # ============= TAREA =============
  type Tarea {
    id: ID!
    idAlumno: String!
    idGrupo: String!
    idProfesor: String!
    titulo: String!
    descripcion: String!
    fechaEntrega: DateTime!
    calificacion: Float
    estado: EstadoTarea!
    comentarios: String
    createdAt: DateTime!
    updatedAt: DateTime!
  }

  enum EstadoTarea {
    pendiente
    entregada
    calificada
    atrasada
  }

  input CreateTareaInput {
    idAlumno: String!
    idGrupo: String!
    idProfesor: String!
    titulo: String!
    descripcion: String!
    fechaEntrega: DateTime!
    calificacion: Float
    estado: EstadoTarea
    comentarios: String
  }

  input UpdateTareaInput {
    titulo: String
    descripcion: String
    fechaEntrega: DateTime
    calificacion: Float
    estado: EstadoTarea
    comentarios: String
  }

  input TareaFilter {
    idAlumno: String
    idGrupo: String
    idProfesor: String
    estado: EstadoTarea
  }

  # ============= NOTA =============
  type Nota {
    id: ID!
    idAlumno: String!
    idGrupo: String!
    idProfesor: String!
    titulo: String!
    contenido: String!
    tipo: TipoNota!
    prioridad: PrioridadNota!
    fechaNota: DateTime!
    createdAt: DateTime!
    updatedAt: DateTime!
  }

  enum TipoNota {
    academica
    disciplinaria
    general
  }

  enum PrioridadNota {
    baja
    media
    alta
  }

  input CreateNotaInput {
    idAlumno: String!
    idGrupo: String!
    idProfesor: String!
    titulo: String!
    contenido: String!
    tipo: TipoNota
    prioridad: PrioridadNota
    fechaNota: DateTime
  }

  input UpdateNotaInput {
    titulo: String
    contenido: String
    tipo: TipoNota
    prioridad: PrioridadNota
    fechaNota: DateTime
  }

  input NotaFilter {
    idAlumno: String
    idGrupo: String
    idProfesor: String
    tipo: TipoNota
    prioridad: PrioridadNota
  }

  # ============= QUERIES =============
  type Query {
    # Asistencias
    asistencia(id: ID!): Asistencia
    asistencias(filter: AsistenciaFilter): [Asistencia!]!

    # Tareas
    tarea(id: ID!): Tarea
    tareas(filter: TareaFilter): [Tarea!]!

    # Notas
    nota(id: ID!): Nota
    notas(filter: NotaFilter): [Nota!]!
  }

  # ============= MUTATIONS =============
  type Mutation {
    # Asistencias
    createAsistencia(input: CreateAsistenciaInput!): Asistencia!
    updateAsistencia(id: ID!, input: UpdateAsistenciaInput!): Asistencia
    deleteAsistencia(id: ID!): Boolean!

    # Tareas
    createTarea(input: CreateTareaInput!): Tarea!
    updateTarea(id: ID!, input: UpdateTareaInput!): Tarea
    deleteTarea(id: ID!): Boolean!

    # Notas
    createNota(input: CreateNotaInput!): Nota!
    updateNota(id: ID!, input: UpdateNotaInput!): Nota
    deleteNota(id: ID!): Boolean!
  }
`;