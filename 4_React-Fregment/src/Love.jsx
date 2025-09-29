// import React from 'react';
import { Fragment } from "react"

export const Fregments = () => {

    return (
        // first way
        // <>
        //     <h1>Hello Fragments</h1>
        //     <hr/>
        // </>
        // second way
        // <React.Fragment>
        //     <h1>Hello Fragments</h1>
        //     <hr/>
        // </React.Fragment>


        // third way
        // <React.FC>

        //     {() => (
        //         <>
        //             <h1>Hello Fragments</h1>
        //             <hr/>
        //         </>
        //     )}
        // </React.FC>


        // fourth way
        // <React.memo(() => (
        //     <>
        //         <h1>Hello Fragments</h1>
        //         <hr/>
        //     </>
        // ))}
        // </React.memo>


        // fifth way
        // <React.Suspense fallback={<h1>Loading...</h1>}>
        //     <>
        //         <h1>Hello Fragments</h1>
        //         <hr/>
        //     </>
        // </React.Suspense>

        // sixth way 
        <Fragment>
            <h1>Hello Fragments</h1>
            <hr/>
        </Fragment>
    )
}

export default Fregments;