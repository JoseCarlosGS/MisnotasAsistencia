import { Asistencia, IAsistencia } from './model';

export interface CreateAsistenciaInput {
  idAlumno: string;
  idGrupo: string;
  idProfesor: string;
  fecha?: Date;
  estado: 'presente' | 'ausente' | 'tardanza' | 'justificado';
  observaciones?: string;
}

export interface UpdateAsistenciaInput {
  estado?: 'presente' | 'ausente' | 'tardanza' | 'justificado';
  observaciones?: string;
}

export class AsistenciaService {
  async create(data: CreateAsistenciaInput): Promise<IAsistencia> {
    const asistencia = new Asistencia(data);
    return await asistencia.save();
  }

  async findById(id: string): Promise<IAsistencia | null> {
    return await Asistencia.findById(id);
  }

  async findAll(filter?: {
    idAlumno?: string;
    idGrupo?: string;
    idProfesor?: string;
    fechaInicio?: Date;
    fechaFin?: Date;
  }): Promise<IAsistencia[]> {
    const query: any = {};
    
    if (filter?.idAlumno) query.idAlumno = filter.idAlumno;
    if (filter?.idGrupo) query.idGrupo = filter.idGrupo;
    if (filter?.idProfesor) query.idProfesor = filter.idProfesor;
    
    if (filter?.fechaInicio || filter?.fechaFin) {
      query.fecha = {};
      if (filter.fechaInicio) query.fecha.$gte = filter.fechaInicio;
      if (filter.fechaFin) query.fecha.$lte = filter.fechaFin;
    }

    return await Asistencia.find(query).sort({ fecha: -1 });
  }

  async update(id: string, data: UpdateAsistenciaInput): Promise<IAsistencia | null> {
    return await Asistencia.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string): Promise<boolean> {
    const result = await Asistencia.findByIdAndDelete(id);
    return result !== null;
  }
}