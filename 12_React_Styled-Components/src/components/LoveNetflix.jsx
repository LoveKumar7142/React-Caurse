import seriesData from '../api/seriesData.json';
import { SeriesCard } from './SeriesCard';
import love from './Netflix.module.css';

export const Netflix = () => {
    return (
        <>
            <h1 className={love.title}>List of Netflix Series</h1>
            <ul className={love.cards}>
                {
                    seriesData.map((currData) => (
                        <SeriesCard key={currData.id} data={currData} />
                    ))
                }
            </ul>
        </>

    )
}