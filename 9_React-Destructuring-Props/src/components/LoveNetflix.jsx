import seriesData from '../api/seriesData.json';
import { SeriesCard } from './LoveSeriesCard';

export const NetflixSeriesUsing_Loop = () => {
    return (
        <ul>
            {seriesData.map((currentElement) => (
                <SeriesCard key = {currentElement.id} data = {currentElement} />
            ))}
        </ul>
    )
}