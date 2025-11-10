import { NotaService } from './service';

const notaService = new NotaService();

export const notaResolvers = {
  Query: {
    nota: async (_: any, { id }: { id: string }) => {
      return await notaService.findById(id);
    },
    notas: async (_: any, { filter }: { filter?: any }) => {
      return await notaService.findAll(filter);
    },
  },
  Mutation: {
    createNota: async (_: any, { input }: { input: any }) => {
      return await notaService.create(input);
    },
    updateNota: async (_: any, { id, input }: { id: string; input: any }) => {
      return await notaService.update(id, input);
    },
    deleteNota: async (_: any, { id }: { id: string }) => {
      return await notaService.delete(id);
    },
  },
};