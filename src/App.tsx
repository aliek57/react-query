import { useEffect, useState } from 'react';
import './App.css'

export interface IData {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}

export interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
}

export interface Geo {
  lat: string;
  lng: string;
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
  const [user, setUser] = useState<IData>();
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    setLoading(true);
    getUser(currentUserId).then((data) => {
      setUser(data);
      setLoading(false);
    }).catch(() => {
      setIsError(true);
      setLoading(false);
    })

  }, [currentUserId]);

  if(isError) {
    return <p>Something went wrong</p>
  }

  if(!user || loading) {
    return <p>Loading...</p>
  }

  return (
    <section>
      <h2>{user.username}</h2>
      <p>{user.name}</p>
      <p>{user.email}</p>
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
