import { GraphQLScalarType, Kind } from 'graphql';
import { asistenciaResolvers } from '../modules/attendance/resolvers';
import { tareaResolvers } from '../modules/grades/resolvers';
import { notaResolvers } from '../modules/notes/resolvers';

// Custom DateTime scalar
const dateScalar = new GraphQLScalarType({
  name: 'DateTime',
  description: 'Date custom scalar type',
  serialize(value: any) {
    if (value instanceof Date) {
      return value.toISOString();
    }
    throw Error('GraphQL Date Scalar serializer expected a `Date` object');
  },
  parseValue(value: any) {
    if (typeof value === 'string') {
      return new Date(value);
    }
    throw new Error('GraphQL Date Scalar parser expected a `string`');
  },
  parseLiteral(ast) {
    if (ast.kind === Kind.STRING) {
      return new Date(ast.value);
    }
    return null;
  },
});

export const resolvers = {
  DateTime: dateScalar,
  
  Query: {
    ...asistenciaResolvers.Query,
    ...tareaResolvers.Query,
    ...notaResolvers.Query,
  },
  
  Mutation: {
    ...asistenciaResolvers.Mutation,
    ...tareaResolvers.Mutation,
    ...notaResolvers.Mutation,
  },
  
  // Resolver para el campo id de cada tipo
  Asistencia: {
    id: (parent: any) => parent._id.toString(),
  },
  Tarea: {
    id: (parent: any) => parent._id.toString(),
  },
  Nota: {
    id: (parent: any) => parent._id.toString(),
  },
};