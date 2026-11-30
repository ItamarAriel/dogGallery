const baseURL = "http://localhost:3000/users"

async function apiCall(method, endpoint = "", body) {
    let targetURL = baseURL
    if (endpoint) {
        targetURL += endpoint.startsWith("/") ? endpoint : "/" + endpoint
    }

    const options = { method }
    if (body) {
        options.body = JSON.stringify(body)
        options.headers = {
            "Content-Type": "application/json"
        }
    }

    const response = await fetch(targetURL, options)
    const resultObject = await response.json()
    
    if (resultObject.success) {
        return resultObject.result
    }

    throw new Error(resultObject.error)
}

const readAll = () => apiCall("GET")
const read = (username) => apiCall("GET", username)
const add = (userData) => apiCall("POST", "", userData)
const editavatar = (data) => apiCall("PATCH", "avatar", data)

export {
    readAll,
    read,
    add,
    editavatar
}