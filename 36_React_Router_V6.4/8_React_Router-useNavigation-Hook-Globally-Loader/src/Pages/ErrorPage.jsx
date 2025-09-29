import { useNavigate, useRouteError } from "react-router-dom"


const ErrorPage = () => {
    const error = useRouteError()
    const nevigate = useNavigate();

    const getBackPrevious = () =>{
        nevigate(-1);
    }
    if(error.status === 404){
        return (
            <div>
                <h1>Error 404</h1>
                <p>Page not found</p>
                <button onClick={getBackPrevious}>Go Back</button>
            </div>
        )
    }
  else{
    return (
        <div>
            <h1>Error {error.status}</h1>
            <p>Something went wrong</p>
        </div>
      )
  }
}

export default ErrorPage
