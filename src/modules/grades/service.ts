import { Tarea, ITarea } from './model';

export interface CreateTareaInput {
  idAlumno: string;
  idGrupo: string;
  idProfesor: string;
  titulo: string;
  descripcion: string;
  fechaEntrega: Date;
  calificacion?: number;
  estado?: 'pendiente' | 'entregada' | 'calificada' | 'atrasada';
  comentarios?: string;
}

export interface UpdateTareaInput {
  titulo?: string;
  descripcion?: string;
  fechaEntrega?: Date;
  calificacion?: number;
  estado?: 'pendiente' | 'entregada' | 'calificada' | 'atrasada';
  comentarios?: string;
}

export class TareaService {
  async create(data: CreateTareaInput): Promise<ITarea> {
    const tarea = new Tarea(data);
    return await tarea.save();
  }

  async findById(id: string): Promise<ITarea | null> {
    return await Tarea.findById(id);
  }

  async findAll(filter?: {
    idAlumno?: string;
    idGrupo?: string;
    idProfesor?: string;
    estado?: string;
  }): Promise<ITarea[]> {
    const query: any = {};
    
    if (filter?.idAlumno) query.idAlumno = filter.idAlumno;
    if (filter?.idGrupo) query.idGrupo = filter.idGrupo;
    if (filter?.idProfesor) query.idProfesor = filter.idProfesor;
    if (filter?.estado) query.estado = filter.estado;

    return await Tarea.find(query).sort({ fechaEntrega: -1 });
  }

  async update(id: string, data: UpdateTareaInput): Promise<ITarea | null> {
    return await Tarea.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string): Promise<boolean> {
    const result = await Tarea.findByIdAndDelete(id);
    return result !== null;
  }
}