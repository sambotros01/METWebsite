//link to search button
let searchButton = document.querySelector('#search');

//get text input element
let userTextInput = document.querySelector('#box');

//get MET art data
let artDataURL = 'https://collectionapi.metmuseum.org/public/collection/v1/objects/';

//get search art data
let searchDataURL = ''

//create object array
var defaultObjectID = [435882, 438815, 437299, 437654, 248499, 436106, 437097, 435984, 437891, 436535, 438817, 469844]

//Unfiltered Result
let objectPromiseArray = defaultObjectID.map(x => {
  return fetch(artDataURL + (x))
  .then(response => response.json())
});

Promise.all(objectPromiseArray)
       .then(insertData => {return insertData.forEach((x, index) => {
          var idName = 'image' + (index +1)
          var idName2 = 'image' + (index+1) + 'over';
          var newImageElement = document.getElementById(idName);
          newImageElement.innerHTML = x.primaryImage;
          newImageElement.src = x.primaryImage;

          const title = document.createElement('p');
          title.id = "TitleText" + (index+1);
          if (x.title.length < 3){
            x.title = 'Unknown'
          }
          const titleNode = document.createTextNode(x.title);
          title.appendChild(titleNode);
          const element = document.getElementById(idName2)
          element.appendChild(title);

          const artist = document.createElement('p');
          artist.id = "ArtistText" + (index+1);
          if (x.artistDisplayName.length < 3){
            x.artistDisplayName = 'Unknown'
          }
          const artistNode = document.createTextNode(x.artistDisplayName);
          artist.appendChild(artistNode);
          const element2 = document.getElementById(idName2)
          element2.appendChild(artist);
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

async function searchReset(query){
  // const next = await filterData(allData);
  setTimeOut(() => {
    query = '';
  }, 5000)

  return query;
}

// async function getDatafromID()

async function filterData(allData){
  allData = allData.slice(0,500);
    let objectPromiseArray = allData.map((x) => {
      return fetch(artDataURL + x)
      .then(response => response.json())
    });


    Promise.all(objectPromiseArray)
      .then(allData => {return allData.filter(y => !(y.message))})
      .then(allData2 => {return allData2.filter(y => (y.primaryImage.length > 5))})
      // .then(allData3 => {return allData3.filter(y => (y.artistDisplayName.length > 3))})
      // .then(allData4 => {return allData4.filter(y => (y.department.length > 3))})
      .then(filterData => {return filterData.slice(0, 12)})
      .then(insertData => {return insertData.forEach((x, index) => {
              var idName = 'image' + (index +1)
              var idName2 = 'image' + (index+1) + 'over';

              var newImageElement = document.getElementById(idName);
              newImageElement.innerHTML = x.primaryImage;
              newImageElement.src = x.primaryImage;

              if (x.title.length < 3){
                x.title = 'Unknown'
              }

              if (x.artistDisplayName.length < 3){
                x.artistDisplayName = 'Unknown'
              }

              var textID = 'TitleText' + (index+1);
              var artistID = 'ArtistText' + (index+1);

              document.getElementById(textID).innerHTML = x.title;
              document.getElementById(artistID).innerHTML = x.artistDisplayName;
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
      update();

    //reset entry
    userTextInput.value = '';
  }
});

// userTextInput.addEventListener('keypress', function(unit){
//   if (unit.keyCode == 13 ){

//     return;
//   }
// })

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
    update()
  }
});

function update() {
  var element = document.getElementById("myProgress");
  var width = 1;
  var identity = setInterval(scene, 100);
  function scene() {
    if (width >= 100) {
      clearInterval(identity);
    } else {
      width++;
      element.style.width = width + '%';
      element.style.color = "#FFFFFF"
      element.innerHTML = width * 1  + '%';
    }
  }
}