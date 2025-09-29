import seriesData from '../api/seriesData.json';
import { SeriesCard } from './seriesCard';
import love from'./Netflix.module.css';

export const Netflix = () => {
    return (
        <ul className = {love.cards}>
            {seriesData.map((currElem) => (
                <SeriesCard key = {currElem.id} data = {currElem} />
            ))}
        </ul>
    )
}