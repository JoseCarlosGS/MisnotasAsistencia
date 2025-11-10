import mongoose, { Schema, Document } from 'mongoose';

export interface IAsistencia extends Document {
  idAlumno: string;
  idGrupo: string;
  idProfesor: string;
  fecha: Date;
  estado: 'presente' | 'ausente' | 'tardanza' | 'justificado';
  observaciones?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AsistenciaSchema = new Schema<IAsistencia>(
  {
    idAlumno: {
      type: String,
      required: true,
      index: true,
    },
    idGrupo: {
      type: String,
      required: true,
      index: true,
    },
    idProfesor: {
      type: String,
      required: true,
      index: true,
    },
    fecha: {
      type: Date,
      required: true,
      default: Date.now,
    },
    estado: {
      type: String,
      enum: ['presente', 'ausente', 'tardanza', 'justificado'],
      required: true,
    },
    observaciones: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Índice compuesto para evitar duplicados
AsistenciaSchema.index({ idAlumno: 1, idGrupo: 1, fecha: 1 }, { unique: true });

export const Asistencia = mongoose.model<IAsistencia>('Asistencia', AsistenciaSchema);