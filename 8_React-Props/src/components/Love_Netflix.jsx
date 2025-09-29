import seriesData from '../api/seriesData.json';
import { SeriesCard } from './SeriesCard';

export const NetflixSeriesUsing_Loop = () => {
    return (
        <ul>
            {seriesData.map((currentElement) => (
                <SeriesCard key={currentElement.id} currentElement = {currentElement} />
            ))}
        </ul>
    )
}