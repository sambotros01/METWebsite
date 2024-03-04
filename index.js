//link to search button
let searchButton = document.querySelector('#search');

//get text input element
let userTextInput = document.querySelector('#box');

//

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