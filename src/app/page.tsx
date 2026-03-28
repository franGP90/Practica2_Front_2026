"use client"
import { useEffect, useState } from 'react';
import './page.css';
import { CountryType } from '@/types';
import { api } from '@/lib/axios';
import CountryCard from './country/countryCard/page';


export default function Home() {
  const [countries, setCountries] = useState<CountryType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [searchInput, setSearchInput] = useState<string>('')
  const [finalSearchInput, setFinalSearchInput] = useState<string>('')

  
   const fetchCountries = async () => {
     setLoading(true);
     await api
       .get<CountryType[]>(finalSearchInput !== ''? `name/${finalSearchInput}` : `all?fields=name,population,flag`)
       .then((e) => {
         setCountries(e.data);
       })
       .catch((e) => {
         setError(`Error al obtener los datos: ${e}`);
       })
       .finally(() => {
         setLoading(false);
       });
   };
 
   useEffect(() =>{
     fetchCountries();
   },[finalSearchInput])

  return (
   <div>
    {loading && <h1>Loading...</h1>}
    {!loading && <div> 
      <label>
       Search Country name: 
       <input value={searchInput} type='search' onChange={(e) => {
          setSearchInput(e.target.value);
        }}/>
        <button type="submit" onClick={() => {
          setFinalSearchInput(searchInput);
        }}>Submit</button>
      </label>
      {countries.map((c, i:number = 0) =>  <CountryCard key={i++} country={c}></CountryCard>)}
      </div>}
    {error && <h1>{error}</h1>}
   </div>
  );
}
