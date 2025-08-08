import React from 'react';
import { useContextApi } from './context/Context';

export default function TODOLIST() {
  const { data, Create } = useContextApi();

  console.log("data:", data);
  Create()

  return (
    <div>
      <h1>Hiiii, {data}</h1>
    </div>
  );
}
