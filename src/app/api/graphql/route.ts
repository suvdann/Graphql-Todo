import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { ApolloServer } from "@apollo/server";
import gql from "graphql-tag";

let todos = [{ id: 1, title: "Эхний Todo", completed: true }];
// GraphQL schema тодорхойлов: Todo type, Query, Mutation-ууд.
const typeDefs = gql`
  type Todo {
    id: ID!
    title: String!
    completed: Boolean!
  }
  type Query {
    todos: [Todo!]!
  }
  type Mutation {
    addTodo(title: String!): Todo!
    toggleTodo(id: ID!): Todo!
    deleteTodo(id: ID!): Boolean!
  }
`;
// Query болон Mutation-уудын функц: todo жагсаалт авах, нэмэх, төлөв солих, устгах.
const resolvers = {
  Query: {
    todos: () => todos,
  },
  Mutation: {
    addTodo: (_: any, { title }: { title: string }) => {
      const newTodo = { id: Date.now(), title, completed: false };
      todos.push(newTodo);
      return newTodo;
    },
    toggleTodo: (_: any, { id }: { id: number }) => {
      const todo = todos.find((t) => t.id == id);
      if (todo) todo.completed = !todo.completed;
      return todo;
    },
    deleteTodo: (_: any, { id }: { id: number }) => {
      const idx = todos.findIndex((t) => t.id == id);
      if (idx > -1) {
        todos.splice(idx, 1);
        return true;
      }
      return false;
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});
//appolloserver uusgeed, schema bolon resolvers -oo ogson

const handler = startServerAndCreateNextHandler(server);
// Next.js API route-д Apollo серверийг холбож байна.

export { handler as GET, handler as POST };
// API endpoint-ыг GET болон POST хүсэлтээр ажиллуулахыг экспортлов.
