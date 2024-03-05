// Text Input Result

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


// ----------- Original Default Page Code ------------ //
// Promise.all(objectPromiseArray)
      //  .then(allData => {return allData.filter(y => !(y.message))})
      //  .then(allData2 => {return allData2.filter(y => (y.primaryImage.length > 5))})
      //  .then(allData3 => {return allData3.filter(y => (y.artistDisplayName.length > 3))})
      //  .then(allData4 => {return allData4.filter(y => (y.department.length > 3))})
      //  .then(filterData => {return filterData.slice(0, 50)})
      //  .then(selectData => {
      //   let sD2 = []; //Select specific unique images for the default page
      //   sD2[0] = selectData[0];
      //   sD2[1] = selectData[1];
      //   sD2[2] = selectData[3];
      //   sD2[3] = selectData[5];
      //   sD2[4] = selectData[8];
      //   sD2[5] = selectData[10];
      //   sD2[6] = selectData[18];
      //   sD2[7] = selectData[20];
      //   sD2[8] = selectData[27];
      //   sD2[9] = selectData[31];
      //   sD2[10] = selectData[32];
      //   sD2[11] = selectData[33];
      //   return sD2;
      //  })
      //  .then(filterData => {return filterData.slice(0, 12)})
      //  .then(insertData => {return insertData.forEach((x, index) => {
      //     var idName = 'image' + (index +1)
      //     var newImageElement = document.getElementById(idName);
      //     newImageElement.innerHTML = x.primaryImage;
      //     newImageElement.src = x.primaryImage;
      //  })})

// ------------ working CSS -------------- //
  // div class = 'results'>
  //   <div class="outer-grid">
  //     <div class="inner-grid">
  //       <div class = 'image-container'>
  //         <img class = 'image' id = 'image1'/>
  //         <div class = 'image-overlay'>
  //           <p>Test</p>
  //         </div>
  //       </div>
  //       <img class = 'image' id = 'image2'/>
  //       <img class = 'image' id = 'image3'/>
  //       <img class = 'image' id = 'image4'/>
  //     </div>
  //     <div class="inner-grid">
  //       <img class = 'image' id = 'image5'/>
  //       <img class = 'image' id = 'image6'/>
  //       <img class = 'image' id = 'image7'/>
  //       <img class = 'image' id = 'image8'/>
  //     </div>
  //     <div class="inner-grid">
  //       <img class = image id = 'image9'/>
  //       <img class = image id = 'image10'/>
  //       <img class = image id = 'image11'/>
  //       <img class = image id = 'image12'/>
  //     </div>
  //  </div>
  // </div>