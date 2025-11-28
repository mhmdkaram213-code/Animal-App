// HTML Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const result=document.getElementById('result');
//=========================================
// Variables
const BASE_URL='https://api.api-ninjas.com/v1/animals';
const API_KEY='XB4FbQr+AYNz9lIBuSRY4Q==SuZxNkksblkQryRj';
//=========================================
// Functions
async function fetchAnimal(name) {
    let res= await fetch(`${BASE_URL}?name=${name}`,{
        headers:{'X-Api-Key':API_KEY}
    })
    let data= await res.json();
    console.log(data[0]);
    return data[0]
}
async function getAnimal(e) {
    e.preventDefault(); 
    const animalName=searchInput.value;
    if(!animalName){
        result.innerHTML=`<div class="text-white text-center fa-2x">Please Enter An Animal Name.</div>`
        return;
    }
    result.innerHTML=`<div class="d-flex justify-content-center align-items-center"><span class="loader"></span></div>`
    const animalData= await fetchAnimal(animalName);
    displayAnimalCard(animalData);
    clearInput()
}
function displayAnimalCard(animal){
    if (!animal){
        result.innerHTML=`<div class="text-white text-center fa-2x">No Animal Found</div>`
        return;
    }
    result.innerHTML=`<div>
                <div class="container bg-warning text-center shadow-lg py-4 px-4 rounded-3">
                  <h3>${animal.name}</h3>
                  <p>${animal.taxonomy?.scientific_name || 'unknown'}</p>
                  <div class="container  text-start">
                    <div class="row gy-2">
                    <div class="col-12 py-1 bg-black rounded-3">
                      <i></i>
                      <h6 class="text-secondary pt-2">HABITAT</h6>
                      <p class="text-white">${animal.characteristics?.habitat || 'unknown'}</p>
                    </div>
                    <div class="col-12 py-1 bg-black rounded-3">
                      <i></i>
                      <h6 class="text-secondary pt-2">DIET</h6>
                      <p class="text-white">${animal.characteristics?.diet || 'unknown'}</p>
                    </div>
                    <div class="col-12 py-1 bg-black rounded-3">
                      <i></i>
                      <h6 class="text-secondary pt-2">LIFESPAN</h6>
                      <p class="text-white">${animal.characteristics?.lifespan || 'unknown'}</p>
                    </div>
                    <div class="col-12 py-1 bg-black rounded-3">
                      <i></i>
                      <h6 class="text-secondary pt-2">TOP_SPEED</h6>
                      <p class="text-white">${animal.characteristics?.top_speed || 'unknown'}</p>
                    </div>
                  </div>
                  </div>
                </div>
              </div>`
}
function clearInput() {
  searchInput.value='';
}
//=========================================
// Events
searchBtn.addEventListener('click',getAnimal);
//=========================================
// Finish