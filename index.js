//link to search button
let searchButton = document.querySelector('#search');

//get text input element
let userTextInput = document.querySelector('#box');

//get MET art data
let artDataURL = 'https://collectionapi.metmuseum.org/public/collection/v1/objects/';

//get search art data
let searchDataURL = ''

//create object array
var objectID = Array.apply(null, {length: 255}).map(Number.call, Number);

//Unfiltered Result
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
          var idName = 'image' + (index +1)
          var newImageElement = document.getElementById(idName);
          newImageElement.innerHTML = x.primaryImage;
          newImageElement.src = x.primaryImage;
       })})

// Create the URL to reach into the API
function createURL(field, text){
  text = text.replace(/\s/g, '')
  let searchURL = '';
  let fullURL = ''

    if(field == 'title'){
      searchURL = 'https://collectionapi.metmuseum.org/public/collection/v1/search?q=';
      fullURL = searchURL + text;
    }
    else if(field == 'artist'){
      searchURL = 'https://collectionapi.metmuseum.org/public/collection/v1/search?artistOrCulture=true&q=';
      fullURL = searchURL + text;
    }
    else if(field == 'department'){
      var depID = 0;
      if(text == 'AmericanDecorativeArts'){depID = 1}
      else if(text == 'AncientNearEasternArt'){depID = 3}
      else if(text == 'ArmsandArmour'){depID = 4}
      else if(text == 'ArtsofAfrica,Oceania,andtheAmericas'){depID = 5}
      else if(text == 'AsianArt'){depID = 6}
      else if(text == 'TheCloisters'){depID = 7}
      else if(text == 'TheCostume Institute'){depID = 8}
      else if(text == 'DrawingsandPrints'){depID = 9}
      else if(text == 'EgyptianArt'){depID = 10}
      else if(text == 'EuropeanPaintings'){depID = 11}
      else if(text == 'EuropeanSculptureandDecorativeArts'){depID = 12}
      else if(text == 'GreekandRomanArt'){depID = 13}
      else if(text == 'IslamicArt'){depID = 14}
      else if(text == 'TheRobertLehmanCollection'){depID = 15}
      else if(text == 'TheLibraries'){depID = 16}
      else if(text == 'MedievalArt'){depID = 17}
      else if(text == 'MusicalInstruments'){depID = 18}
      else if(text == 'Photographs'){depID = 19}
      else if(text == 'ModernArt'){depID = 21}
      else if(depID == 0){
        throw new Error('Invalid Department Entry')
      }

      searchURL = `https://collectionapi.metmuseum.org/public/collection/v1/search?departmentId=${depID}&q=`;
      fullURL = searchURL + text;
      }

    else if(field == 'all'){
      searchURL = 'https://collectionapi.metmuseum.org/public/collection/v1/search?q='
      fullURL = searchURL + text;
    }
    return fullURL;
  }

async function callObjects(fullURL){
  const response = await fetch(fullURL);
  const objectData = await response.json();
  let object = await objectData;
  return object;
}

// async function getDatafromID()

async function filterData(allData){
  // console.log('entry point: ', allData)
  allData = allData.slice(0,500);
  // console.log('Chopped Data: ', allData.length)
    let objectPromiseArray = allData.map((x) => {
      console.log('Test1: ', x)
      return fetch(artDataURL + x)
      .then(response => response.json())
      // .then(huh => console.log('Test3: ', huh))
    });


    Promise.all(objectPromiseArray)
      .then(allData => {return allData.filter(y => !(y.message))})
      .then(allData2 => {return allData2.filter(y => (y.primaryImage.length > 5))})
      // .then(allData3 => {return allData3.filter(y => (y.artistDisplayName.length > 3))})
      // .then(allData4 => {return allData4.filter(y => (y.department.length > 3))})
      .then(filterData => {return filterData.slice(0, 12)})
      .then(insertData => {return insertData.forEach((x, index) => {
              var idName = 'image' + (index +1)
              var newImageElement = document.getElementById(idName);
              newImageElement.innerHTML = x.primaryImage;
              newImageElement.src = x.primaryImage;
           })})
}

//search bar conditions
userTextInput.addEventListener('keypress', function(event){
  let query = userTextInput.value;
  let field = document.querySelector('#topics')
  if(event.keyCode == 13 && query.trim() == "" && field.value == 'all'){
    alert('Please select a search field and type an input')
    return;
  }
  else if(event.keyCode == 13 && query.trim() == "" && field.value !== 'all'){
    alert('Please type an input for the selected search field')
    return;
  }
  // else if(event.keyCode == 13 && query.trim() !== "" && field.value == 'all'){
  //   alert('Please select a search field for the input')
  //   return;
  // }
  else if(event.keyCode == 13 && query.trim() !== ""){
    api = createURL(field.value, query);
    objectIDArray = callObjects(api)
      .then(data => {return data.objectIDs})
      .then(dataObjects => {return filterData(dataObjects)})
  }
});

//search button conditions
searchButton.addEventListener('click', function(){
  let query = userTextInput.value;
  let field = document.querySelector('#topics')
  if(query.trim() == "" && field.value == 'all'){
    alert('Please select a search field and type an input')
    return;
  }
  else if(query.trim() == "" && field.value !== 'all'){
    alert('Please type an input for the selected search field')
    return;
  }
  else if(query.trim() !== ""){
    api = createURL(field.value, query);
    objectIDArray = callObjects(api)
    .then(data => {return data.objectIDs})
    .then(dataObjects => {return filterData(dataObjects)})
  }
});
