

const btn1 = document.getElementById('btn1')
const btn2 = document.getElementById('btn2')
const inputName = document.getElementById('inputName')
const inputDescription = document.getElementById('inputDescription')
const inputPrice = document.getElementById('inputPrice')
const inputImg = document.getElementById('inputImg')
const inputCategory = document.getElementById('inputCategory')
const inputUsername = document.getElementById('inputUsername')
const inputUserdescription = document.getElementById('inputUserdescription')
const inputCountry = document.getElementById('inputCountry')
const inputJob = document.getElementById('inputJob')
const inputUserimg = document.getElementById('inputUserimg')
const tbody = document.getElementById('tbody')


const Getproduct = async ()=>{
    const request = await fetch('http://localhost:5000/products')
    const response = await request.json()
    console.log(response);
    RenderProduct(response)
}

const Addproduct = async ()=>{
const request = fetch('http://localhost:5000/products' , {
    method:"POST",
    headers:{
        "Content-Type":"application/json"
    },
    body:JSON.stringify({
    "name": inputName.value ,
    "description": inputDescription.value ,
    "price": inputPrice.value ,
    "category": inputCategory.value,
    "img": inputImg.value
    })
})
}


Getproduct()
btn1.addEventListener('click' , ()=>{
    Addproduct()
})

async function RenderProduct(product) {
    product.map(item =>{
        const parent = document.getElementById('parent')
        const div = document.createElement('div')

        div.innerHTML = `
        <div class="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src="${item.img}"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">${item.name}</h2>
    <p>${item.description}</p>
    <p>Category: ${item.category}</p>
    <div class="card-actions justify-end">
      <button class="btn btn-primary">${item.price} $</button>
    </div>
  </div>
</div>
        `
        parent.append(div)
    })
}



const Getuser = async ()=>{
    const request = await fetch('http://localhost:5000/users')
    const response = await request.json()

    console.log(response);
    RenderUser(response)
}

Getuser()

const Adduser = async ()=>{
    const request = await fetch('http://localhost:5000/users' , {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({
      "name": inputUsername.value,
      "description": inputUserdescription.value,
      "country": inputCountry.value,
      "job": inputJob.value,
      "img": inputUserimg.value
        })
    })
}


btn2.addEventListener('click' , ()=>{
    Adduser()
})


async function RenderUser(user) {
    user.map(item =>{
        const tr = document.createElement('tr')
        tr.innerHTML = `
              <tr>
   
        <td>
          <div class="flex items-center gap-3">
            <div class="avatar">
              <div class="mask mask-squircle h-12 w-12">
                <img
                  src="${item.img}"
                  alt="Avatar Tailwind CSS Component" />
              </div>
            </div>
            <div>
              <div class="font-bold">${item.name}</div>
              <div class="text-sm opacity-50">${item.country}</div>
            </div>
          </div>
        </td>
        <td>
          ${item.description}
          <br/>
        </td>
        <td>${item.job}</td>
        <th>
          <button class="btn btn-ghost btn-xs">details</button>
        </th>
      </tr>
        `

        tbody.append(tr)

    })
}