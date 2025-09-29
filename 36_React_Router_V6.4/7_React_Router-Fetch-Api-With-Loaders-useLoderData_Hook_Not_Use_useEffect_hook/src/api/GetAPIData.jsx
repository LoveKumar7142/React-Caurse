export const getAPIdata = async () =>{
    try{
        const response = await fetch("https://www.omdbapi.com/?i=tt3896198&apikey=31257d53&s=fast");
        // const res = await fetch("https://www.omdbapi.com/?i=tt3896198&apikey=31257d53&s=titanic")
        const data = await response.json();
        // const resData = await res.json();
        // return {data, resData}
        return data;
    }catch(error){
        console.log(error);
    }
}