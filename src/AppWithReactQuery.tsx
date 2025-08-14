import { useState } from 'react';
import './App.css'
import { useQuery } from '@tanstack/react-query';

export interface IData {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
}

async function getUser(id: number) {
  const req = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const res = await req.json();

  if(!req.ok) {
    throw new Error('Erro ao buscar usuário');
  }

  return res as IData;
}

function App() {
  const [currentUserId, setCurrentUserId] = useState(1);
  const { data, isError, isLoading } = useQuery({
    queryKey: ["users", currentUserId],
    queryFn: () => getUser(currentUserId),
    staleTime: 1000 * 60 * 2, // 2 minutes
  }
);

  if(isError) {
    return <p>Something went wrong</p>
  }

  if(!data || isLoading) {
    return <p>Loading...</p>
  }

  return (
    <section>
      <h2>{data.name} - {data.id}</h2>
      <p>Username: {data.username}</p>
      <p>Email: {data.email}</p>
      <p>Phone: {data.phone}</p>
      <div>
        <button onClick={() => setCurrentUserId(prev => prev - 1)} disabled={currentUserId <= 1}>
          Prev
        </button>
        <button onClick={() => setCurrentUserId(prev => prev + 1)} disabled={currentUserId >= 10}>
          Next
        </button>
      </div>
    </section>
  )
}

export default App
