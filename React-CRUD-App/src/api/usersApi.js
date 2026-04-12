const url = 'https://jsonplaceholder.typicode.com/users'

export const fetchedData = async () => {
    let data = await fetch(url);
    data = await data.json();
    return data
}

export const fetchDataId = async (id, setUser) => {
    let data = await fetch(`${url}/${id}`);
    data = await data.json();
    setUser(data);
}

export const postData = async (data) => {
    let info = await fetch(url, {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {'Content-Type': 'application/json'},
    })
    info = await info.json();
    return info
}

export const deleteData = async (id) => {
    let info = await fetch(`${url}/${id}`, {
        method: 'DELETE',
    });
    info = await info.json();
    return info
}

export const fetchPutData = async (id, body) => {
    let info = await fetch(`${url}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body),
        headers: {'Content-Type': 'application/json'},
    })
    info = await info.json();
    return info
}