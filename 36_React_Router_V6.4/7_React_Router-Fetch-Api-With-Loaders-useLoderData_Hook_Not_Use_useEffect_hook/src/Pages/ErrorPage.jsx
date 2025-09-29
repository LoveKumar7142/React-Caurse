import { useNavigate, useRouteError } from "react-router-dom"

const ErrorPage = () => {
    const error = useRouteError();
    const navigate = useNavigate();

    const getBackPage = () =>{
        navigate(-1);
    }
    if (error.status === 404) {
        return (
            <div>
                <p>This is error page by love </p>
                <button onClick={getBackPage}>Go Back</button>
            </div>
        )
    }
    else {
        return (
            <div>

            </div>
        )
    }
}

export default ErrorPage
