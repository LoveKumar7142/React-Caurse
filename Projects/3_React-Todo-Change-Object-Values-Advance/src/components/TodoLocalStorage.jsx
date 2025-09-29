const storage = 'storageTask';

export const getLocalStorageTodoData = () => {
    const localData = localStorage.getItem(storage);
    if(!localData) return[];
    return JSON.parse(localData);
}

export const setLocalStorageTodoData = (storageTask) => {
    localStorage.setItem(storage, JSON.stringify(storageTask));
}




// Create a new task