let root = document.getElementById("root-post")

let callapi = async() =>{
    
    let url = "https://jsonplaceholder.typicode.com/albums"
    let call = await fetch(url);

    let res = await call.json();

    showdata(res)

}

let showdata = (data) =>{
    root.innerText=' '
    
    data.forEach(element => {
        let div = document.createElement("div")
        div.innerHTML = `
        <h1 >${element.id}</h1>
        <p>${element.title}</p>
        `
        root.appendChild(div)
    });
}