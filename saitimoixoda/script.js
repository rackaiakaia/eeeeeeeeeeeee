// const searchBox = document.getElementById('searchBox');
// const items = document.querySelectorAll('#itemList li');

// searchBox.addEventListener('input', function () {
//   const searchText = searchBox.value.toLowerCase();

//   items.forEach(function (item) {
//     const itemText = item.textContent.toLowerCase();
//     if (itemText.includes(searchText)) {
//       item.style.display = '';
//     } else {
//       item.style.display = 'none';
//     }
//   });
// });
function openNav(){
    document.querySelector('nav').classList.toggle('open')
}

const apiUrl = 'https://68d7d9872144ea3f6da69bf1.mockapi.io/sani'
let cartArray;
// ------------------------------ ბაზის ლინკი ------------------------------

// https://mockapi.io/


// ------------------------------ გამოტანა ------------------------------
async function getData() {

    try {

        const resp = await fetch(apiUrl)
        console.log(resp)

        if (!resp.ok) throw new Error(resp.status)
        const data = await resp.json()

        console.log(data)

        sessionStorage.setItem('data', JSON.stringify(data))

        generate(data)
    } catch (error) {
        console.error(error)
    }
}

getData()

const container = document.querySelector('.container')


// ------------------------------ ეკრანზე გამოსახვა ------------------------------

function generate(arr) {
    container.innerHTML = ''
    for (let item of arr) {

        let box = document.createElement('div')

        box.innerHTML = `

            <img src="${item.image}">
            <h3>${item.fullname}</h3>
            <p>${item.price}</p>
            <button onclick="delStudent(${item.id}, this)">X</button>
        <!-- From Uiverse.io by SouravBandyopadhyay --> 
                <div class="button" onclick="addToCart(${item.id})" data-tooltip="PRICE ${item.price}">
                <div class="button-wrapper">
                    <div class="text">Add To Cart</div>
                    <span class="icon">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        class="bi bi-cart2"
                        viewBox="0 0 16 16"
                    >
                        <path
                        d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5zM3.14 5l1.25 5h8.22l1.25-5H3.14zM5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0zm9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"
                        ></path>
                    </svg>
                    </span>
                </div>
                </div>

       
            `
        container.appendChild(box)
    }

}


// ------------------------------ წაშლა ------------------------------

async function delStudent(id, btn) {

    try {

        const resp = await fetch(`${apiUrl}/${id}`, {
            method: 'DELETE'
        })

        if (!resp.ok) throw new Error(resp.status)

        btn.parentElement.remove()
        alert('deleted')

    } catch (error) {
        console.error(error)
    }
}


// ------------------------------ შეცვლა ------------------------------

async function editStudent(editedStudent, id) {

    try {

        const resp = await fetch(`${apiUrl}/${id}`, {
            method: 'PUT',
            headers: { "Content-Type": "application/json", },
            body: JSON.stringify(editedStudent)
        })

        if (!resp.ok) throw new Error(resp.status)

        alert('edited')

    } catch (error) {
        console.error(error)
    }
}


// ------------------------------ შეცვლა მხოლოდ ერთი მნიშვნელობის ------------------------------

async function editPatchStudent(editedStudent, id) {

    try {

        const resp = await fetch(`${apiUrl}/${id}`, {
            method: 'PATCH',
            headers: { "Content-Type": "application/json", },
            body: JSON.stringify({ fullName: 'Akaki' })
        })

        if (!resp.ok) throw new Error(resp.status)

        alert('edited')

    } catch (error) {
        console.error(error)
    }

}












