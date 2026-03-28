"use client"
import { api } from '@/lib/axios';
import { CountryType } from '@/types';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import './page.css'

const countryInfo = () =>{
    const router = useRouter();
    const {name} = useParams();
    const [country, setCountry] = useState<CountryType[]>([]);
    const [error, setError] = useState<string>();
    const [loading, setLoading] = useState<boolean>(true);

     const fetchCountry = async () => {
         setLoading(true);
         await api
           .get<CountryType[]>(`name/${name}`)
           .then((e) => {
             setCountry(e.data);
           })
           .catch((e) => {
             setError(`Error al obtener los datos: ${e}`);
           })
           .finally(() => {
             setLoading(false);
           });
       };


    useEffect(() => {
        fetchCountry()
    },[name])

    return (
    <div className='page'>
        {loading && <h1>Loading...</h1>}
        { !loading && country &&
        (<div>
            <button onClick={() => {
                router.back()
            }}>Go back</button>
         <h1 className='name'>{country.at(0)?.name.official}</h1>
         <h2>{country.at(0)?.capital}</h2>
         <p>{country.at(0)?.subregion}</p>
        </div>)}
        {error && <h1>{error}</h1>}
    </div>
    )
};

export default countryInfo;