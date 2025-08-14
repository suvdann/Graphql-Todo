"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { gql, useMutation, useQuery } from "@apollo/client";
import React, { useState } from "react";
import { ActionButtons } from "./_components/actionButtons";

const GET_TODOS = gql`
  query {
    todos {
      id
      title
      completed
    }
  }
`;
const ADD_TODO = gql`
  mutation AddTodo($title: String!) {
    addTodo(title: $title) {
      id
      title
      completed
    }
  }
`;

const TOGGLE_TODO = gql`
  mutation ToggleTodo($id: ID!) {
    toggleTodo(id: $id) {
      id
      completed
    }
  }
`;

const DELETE_TODO = gql`
  mutation DeleteTodo($id: ID!) {
    deleteTodo(id: $id)
  }
`;

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

type TodosData = {
  todos: Todo[];
};

const Home = () => {
  const { data, loading, error, refetch } = useQuery<TodosData>(GET_TODOS);
  const [addTodo] = useMutation(ADD_TODO);
  const [toggleTodo] = useMutation(TOGGLE_TODO);
  const [deleteTodo] = useMutation(DELETE_TODO);
  const [title, setTitle] = useState("");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await addTodo({ variables: { title } });
    setTitle("");
    refetch();
  };
  const handleToggle = async (id: string) => {
    await toggleTodo({
      variables: { id },
    });
    refetch();
  };
  const handleDelete = async (id: string) => {
    await deleteTodo({ variables: { id } });
    refetch();
  };
  if (loading) return <div>ачааллаж байна...</div>;
  if (error) return <div> Алдаа:{error.message}</div>;
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-[400px] h-[400px] bg-gray-100 border rounded-lg flex flex-col  gap-4 p-4">
        <h1 className="text-center font-bold">TODO </h1>
        <form onSubmit={handleSubmit} className=" flex ">
          <Input
            type="text"
            placeholder="шинэ todo нэмэх..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Button variant={"outline"} type="submit">
            нэмэх
          </Button>
        </form>
        <ActionButtons text={"All"} />
        <div className="flex flex-col gap-2">
          {data?.todos.map((todo: any) => (
            <div
              key={todo.id}
              className="flex items-center justify-between gap-4"
            >
              <div onClick={() => handleToggle(todo.id)} className="flex">
                <div>{todo.completed ? "✔️" : "❌"}</div>
                <p> {todo.title} </p>
              </div>
              <Button
                onClick={() => {
                  handleDelete(todo.id);
                }}
              >
                Устгах
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Home;
