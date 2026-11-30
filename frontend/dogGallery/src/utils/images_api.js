const baseURL = "http://localhost:3000/favourites"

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

const reedAll = () => apiCall("GET")
const add = (favouriteData) => apiCall("POST", "", favouriteData)
const remove = (favouriteData) => apiCall("DELETE", "", favouriteData)
const reedByUser = (userId) => apiCall("GET", `user/${userId}`)
const reedByImage = (imageId) => apiCall("GET", `image/${imageId}`)

export {
    reedAll,
    add,
    remove,
    reedByUser,
    reedByImage
}