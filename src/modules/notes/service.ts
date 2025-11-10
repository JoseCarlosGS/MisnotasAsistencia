import { Nota, INota } from './model';

export interface CreateNotaInput {
  idAlumno: string;
  idGrupo: string;
  idProfesor: string;
  titulo: string;
  contenido: string;
  tipo?: 'academica' | 'disciplinaria' | 'general';
  prioridad?: 'baja' | 'media' | 'alta';
  fechaNota?: Date;
}

export interface UpdateNotaInput {
  titulo?: string;
  contenido?: string;
  tipo?: 'academica' | 'disciplinaria' | 'general';
  prioridad?: 'baja' | 'media' | 'alta';
  fechaNota?: Date;
}

export class NotaService {
  async create(data: CreateNotaInput): Promise<INota> {
    const nota = new Nota(data);
    return await nota.save();
  }

  async findById(id: string): Promise<INota | null> {
    return await Nota.findById(id);
  }

  async findAll(filter?: {
    idAlumno?: string;
    idGrupo?: string;
    idProfesor?: string;
    tipo?: string;
    prioridad?: string;
  }): Promise<INota[]> {
    const query: any = {};
    
    if (filter?.idAlumno) query.idAlumno = filter.idAlumno;
    if (filter?.idGrupo) query.idGrupo = filter.idGrupo;
    if (filter?.idProfesor) query.idProfesor = filter.idProfesor;
    if (filter?.tipo) query.tipo = filter.tipo;
    if (filter?.prioridad) query.prioridad = filter.prioridad;

    return await Nota.find(query).sort({ fechaNota: -1 });
  }

  async update(id: string, data: UpdateNotaInput): Promise<INota | null> {
    return await Nota.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string): Promise<boolean> {
    const result = await Nota.findByIdAndDelete(id);
    return result !== null;
  }
}