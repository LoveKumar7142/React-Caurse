import { NavLink, useRouteError } from "react-router-dom"

const ErrorPage = () => {
    const error = useRouteError();
    console.log(error);
    if (error.status == 404) {
        return (
            <>
                <h1 className="text-center text-3xl font-bold ">404</h1>
                <p className="text-center text-xl font-semibold">Page Not Found</p>
                <NavLink to = "/" className="text-center text-xl font-semibold text-blue-500 border-2 border-blue-500">Go to Home</NavLink>
            </>
        )
    } else {
        return (
            <>
                <h1 className="text-center text-3xl font-bold">Error {error.status}</h1>
                <p className="text-center text-xl font-semibold">Something Went Wrong Love</p>
            </>
        )
    }
}

export default ErrorPage
