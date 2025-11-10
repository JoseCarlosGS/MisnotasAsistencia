import { TareaService } from './service';

const tareaService = new TareaService();

export const tareaResolvers = {
  Query: {
    tarea: async (_: any, { id }: { id: string }) => {
      return await tareaService.findById(id);
    },
    tareas: async (_: any, { filter }: { filter?: any }) => {
      return await tareaService.findAll(filter);
    },
  },
  Mutation: {
    createTarea: async (_: any, { input }: { input: any }) => {
      return await tareaService.create(input);
    },
    updateTarea: async (_: any, { id, input }: { id: string; input: any }) => {
      return await tareaService.update(id, input);
    },
    deleteTarea: async (_: any, { id }: { id: string }) => {
      return await tareaService.delete(id);
    },
  },
};