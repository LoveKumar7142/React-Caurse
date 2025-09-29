import { useNavigate, useRouteError } from "react-router-dom"


const ErrorPage = () => {
    const error = useRouteError();
    const navigate = useNavigate();
    const goBack = () => {
        navigate(-1);
    }
    console.log(error);
    if(error.status === 404){
        return (
            <div>
                <h1>Error 404</h1>
                <p>Page not found</p>
                <button onClick={goBack}>Go Back</button>
            </div>
        )
    }
    else{
        return (
            <div>
                <h1>Error love</h1>
                <p>Forbidden</p>
                <button onClick={goBack}>Go Back</button>
            </div>
        )
    }
}

export default ErrorPage
