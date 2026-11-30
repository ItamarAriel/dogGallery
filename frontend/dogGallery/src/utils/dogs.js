async function GetDogsByBreed(breed) {
    const url = `https://dog.ceo/api/breed/${breed}/images`
    const res = await fetch(url)
    const data = await res.json();
    const result = Object.values(data.message);
    return result
}

async function GetBreedsList() {
    const url = "https://dog.ceo/api/breeds/list/all"
    const res = await fetch(url)
    const data = await res.json();
    const result = Object.keys(data.message);
    return result
}

export {
    GetBreedsList,
    GetDogsByBreed
}