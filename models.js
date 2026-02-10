async function fetchModels(){
   const response = await 
   fetch("https://car-rental-api.up.railway.app/car")

const data = await response.json()

const models = data.data
return models
}

 async function renderModels(){
const models = await fetchModels()
const modelsList = document.querySelector('#models-list')

console.log(modelsList)

}

 renderModels()

