
export const getAPIdata = async() => {
    try{
        const response = await fetch("https://www.omdbapi.com/?i=tt3896198&apikey=31257d53&s=titanic");
        const data = await response.json();
        return data;
    }catch(error){
        console.log(error);
    }
}

