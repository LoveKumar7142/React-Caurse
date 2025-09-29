import { useNavigate, useRouteError } from "react-router-dom"

export const ErrorPage = () =>{
    const error = useRouteError();

    const getBack = useNavigate();
    const getBackPrevious = () =>{
        getBack(-1);
    }

    if(error.status === 404){
        return (
            <>
                <h1>404 Not Found</h1>
                <p>Sorry, the page you are looking for does not exist.</p>
                <button onClick={getBackPrevious}>Go Back</button>
            </>
        )
    }else {
        return (
            <>
                <h1>Error {error.status}</h1>
                <p>An error occurred while trying to load the page.</p>
            </>
        )
    }
    
}