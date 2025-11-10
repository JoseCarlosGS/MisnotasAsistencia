import mongoose, { Schema, Document } from 'mongoose';

export interface ITarea extends Document {
  idAlumno: string;
  idGrupo: string;
  idProfesor: string;
  titulo: string;
  descripcion: string;
  fechaEntrega: Date;
  calificacion?: number;
  estado: 'pendiente' | 'entregada' | 'calificada' | 'atrasada';
  comentarios?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TareaSchema = new Schema<ITarea>(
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
    descripcion: {
      type: String,
      required: true,
    },
    fechaEntrega: {
      type: Date,
      required: true,
    },
    calificacion: {
      type: Number,
      min: 0,
      max: 100,
    },
    estado: {
      type: String,
      enum: ['pendiente', 'entregada', 'calificada', 'atrasada'],
      default: 'pendiente',
    },
    comentarios: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export const Tarea = mongoose.model<ITarea>('Tarea', TareaSchema);