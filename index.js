let result = document.querySelector(".result")

let API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/list"

async function getService() {

    try {
        const res = await fetch(API)
        const data = await res.json()

        console.log(data);

        result.innerHTML = data.map((item) => {
            return `<div class="card">
            <img src="${item.image}" alt="" />
            <div class="card-text">
                <h5>${item.title}</h5>
                <p>${item.price}</p>
            </div>
            <div class="card-btns">
                <button class="update">Update</button>
                <button class="delete">Delete</button>
            </div>

       </div> `
        }).join("")

    } catch (error) {

    }

}

getService()
// name:"ester"