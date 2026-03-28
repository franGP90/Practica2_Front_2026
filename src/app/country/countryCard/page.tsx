"use client"
import './page.css' 
import { CountryType } from '@/types';
import { useRouter } from "next/navigation";

type Params = {
    country: CountryType;
}

const CountryCard = ({country}: Params) => {
    const router = useRouter();
    return (
        <button onClick={() => {router.push(`/country/${country.name.common}`)}} className='page'>
            <h1 className='flag'>{country.flag}</h1>
            <h3>{country.name.common}</h3>
            <p>Population: {country.population}</p>
        </button>
    );
}

export default CountryCard;