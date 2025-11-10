import mongoose, { Schema, Document } from 'mongoose';

export interface INota extends Document {
  idAlumno: string;
  idGrupo: string;
  idProfesor: string;
  titulo: string;
  contenido: string;
  tipo: 'academica' | 'disciplinaria' | 'general';
  prioridad: 'baja' | 'media' | 'alta';
  fechaNota: Date;
  createdAt: Date;
  updatedAt: Date;
}

const NotaSchema = new Schema<INota>(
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
    titulo: {
      type: String,
      required: true,
    },
    contenido: {
      type: String,
      required: true,
    },
    tipo: {
      type: String,
      enum: ['academica', 'disciplinaria', 'general'],
      default: 'general',
    },
    prioridad: {
      type: String,
      enum: ['baja', 'media', 'alta'],
      default: 'media',
    },
    fechaNota: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export const Nota = mongoose.model<INota>('Nota', NotaSchema);