import { AsistenciaService } from './service';

const asistenciaService = new AsistenciaService();

export const asistenciaResolvers = {
  Query: {
    asistencia: async (_: any, { id }: { id: string }) => {
      return await asistenciaService.findById(id);
    },
    asistencias: async (_: any, { filter }: { filter?: any }) => {
      return await asistenciaService.findAll(filter);
    },
  },
  Mutation: {
    createAsistencia: async (_: any, { input }: { input: any }) => {
      return await asistenciaService.create(input);
    },
    updateAsistencia: async (_: any, { id, input }: { id: string; input: any }) => {
      return await asistenciaService.update(id, input);
    },
    deleteAsistencia: async (_: any, { id }: { id: string }) => {
      return await asistenciaService.delete(id);
    },
  },
};