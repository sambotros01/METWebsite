//link to search button
let searchButton = document.querySelector('#search');

//get text input element
let userTextInput = document.querySelector('#box');

//get MET art data
let artDataURL = 'https://collectionapi.metmuseum.org/public/collection/v1/objects/';

//create object array
var objectID = Array.apply(null, {length: 255}).map(Number.call, Number);


//Unfiltered Result: All indexes that have an image
var defaultResultIndex = [];
var count = 0;
var allDefaultImages = [];
var defaultObject = {};

let objectPromiseArray = objectID.map(x => {
  return fetch(artDataURL + (x+1))
  .then(response => response.json())
});

Promise.all(objectPromiseArray)
       .then(allData => {return allData.filter(y => !(y.message))})
       .then(allData2 => {return allData2.filter(y => (y.primaryImage.length > 5))})
       .then(allData3 => {return allData3.filter(y => (y.artistDisplayName.length > 3))})
       .then(allData4 => {return allData4.filter(y => (y.department.length > 3))})
       .then(filterData => {return filterData.slice(0, 50)})
       .then(selectData => {
        let sD2 = []; //Select specific unique images for the default page
        sD2[0] = selectData[0];
        sD2[1] = selectData[1];
        sD2[2] = selectData[3];
        sD2[3] = selectData[5];
        sD2[4] = selectData[8];
        sD2[5] = selectData[10];
        sD2[6] = selectData[18];
        sD2[7] = selectData[20];
        sD2[8] = selectData[27];
        sD2[9] = selectData[31];
        sD2[10] = selectData[32];
        sD2[11] = selectData[33];
        return sD2;
       })
       .then(insertData => {return insertData.forEach((x, index) => {
          var newImageElement = document.getElementById('image' + (index + 1));
          newImageElement.innerHTML = x.primaryImage;
          newImageElement.src = x.primaryImage;
       })})

// function displayImagesDefault(data){
//   var newImage = document.getElementBy

// }


//        .then(imageURL => {
//         var newImageElement = document.getElementByClass('image');
//         newImageElement.innerHTML = '';
//         newImageElement.appendChild(imageURL.primaryImage)
        // let imageInput = document.createElement("div");
        // imageInput.className = 'inner-grid';
        // imageImqge.innerHTML = `${imageURL.primaryImage}`
        // imageInput.getElementById('inner-grid').appendChild(imageInput)
      //  })
      //  .then(test => console.log('Test2: ', test))
      //  .then(pullInfo => {return pullInfo.forEach(user => {
      //   const markup = `<li>${user.primaryImage}</li>`
      //   document.querySelector('ul').insertAdjacentHTML('beforeend', markup);
      //  })})


// for (let i = 0; i < defaultResultIndex.length; i++){
//   fetch(artDataURL + defaultResultIndex[i])
//   console.log('I am here')
//   .then(response => response.json())
//   .then(see => console.log(see))
//   .then(imageData => {
//     defaultObject['title'] = imageData.title;
//     defaultObject['artist'] = imageData.artistDisplayName;
//     defaultObject['department'] = imageData.department;
//     defaultObject['image'] = imageData.primaryImage;
//     allDefaultImages.push(defaultObject)
//   })
//   .then(see => console.log(see))
// }

// console.log('Object: ', defaultObject);
// console.log('Object: ', allDefaultImages);



//   fetch(artDataURL + objectID)

//search bar conditions
userTextInput.addEventListener('keypress', function(event){
  let query = userTextInput.value;
  console.log(query)
  if(event.keyCode == 13 && query.trim() == ""){
    alert('Please select a search criteria')
    return;
  }
  else if(event.keyCode == 13 && query.trim() !== ""){
    alert('Successful input')
    return;
  }
});

//search button conditions
searchButton.addEventListener('click', function(event){
  let query = userTextInput.value;
  console.log(query)
  if(query.trim() == ""){
    alert('Please select a search criteria')
    return;
  }
  else if(query.trim() !== ""){
    alert('Successful input')
    return;
  }
});