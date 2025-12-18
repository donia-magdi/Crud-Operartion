var fullnameInput = document.getElementById("fullnameInput");
var phoneInput = document.getElementById("phoneInput");
var emailInput = document.getElementById("emailInput");
var addInput = document.getElementById("addInput");
var categoryInput = document.getElementById("categoryInput");
var descInput = document.getElementById("descInput");
var favInput = document.getElementById("favInput");
var emergencyInput = document.getElementById("emergencyInput");
var imageInput = document.getElementById("imageInput");

var allcontacts = [];

if (localStorage.getItem("allcontacts") != null) {
  allcontacts = JSON.parse(localStorage.getItem("allcontacts"));
}

displayContacts();
displayFavContacts();
displayEmergContacts();

// console.log(fullnameInput ,emailInput , addInput , categoryInput, descInput , favInput , emergencyInput);
//! addContact fun
function addContant() {
  var imageName;

  if (imageInput.files.length > 0) {
    imageName = imageInput.files[0].name;
  } else {
    imageName = "../assets/images/avatar-4.jpg";
  }
  //! creating product

  var newContact = {
    id: Date.now(),
    name: fullnameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
    address: addInput.value,
    group: categoryInput.value,
    desc: descInput.value,
    fav: favInput.checked,
    emerg: emergencyInput.checked,
    image: imageName,
  };

  //! push obi into array
  allcontacts.push(newContact);
  // console.log(allcontacts);

  // console.log(newContact);

  //! dispaly products on ui
  displayContacts();
  saveIntoLocalStorage();
  displayFavContacts();
  displayEmergContacts();
}

//! display fun
function displayContacts() {
  var htmlMarkup = "";
  var countFav = 0;
  var countEmerg = 0;

  for (var i = 0; i < allcontacts.length; i++) {
    if (allcontacts[i].fav) {
      countFav++;
    }
    if (allcontacts[i].emerg) {
      countEmerg++;
    }
    htmlMarkup += `
        <div class="p-4 bg-light rounded-3 shadow card ">
                 <div class="d-flex align-items-center gap-3">
                  <div class="card-icon nav-image">
                <img src="../assets/images/${
                  allcontacts[i].image || "../assets/images/avatar-4.jpg"
                }" alt="contact image">

                  </div>
                  <div>
                    <h5 class="card-title">${allcontacts[i].name}</h5>
                    <p class="mb-1">
                      <strong
                        ><i class="fa-solid fa-phone" style="color: #74c0fc"></i
                      ></strong>
                      ${allcontacts[i].phone}
                    </p>
                  </div>
                </div>
                <p class="mb-1">
                  <strong
                    ><i class="fa-solid fa-envelope" style="color: #b197fc"></i
                  ></strong>
                  ${allcontacts[i].email}
                </p>
                <p class="mb-1">
                  <strong
                    ><i
                      class="fa-solid fa-location-dot"
                      style="color: #63e6be"
                    ></i
                  ></strong>
                  ${allcontacts[i].address}
                </p>
                <div class="d-flex gap-2">
                  <p class="mb-1">${allcontacts[i].group}</p>
                  <span class="badge bg-warning text-dark"> ${
                    allcontacts[i].fav ? "Favourite" : ""
                  }</span>
                  <span class="badge bg-danger ms-1">${
                    allcontacts[i].emerg ? "Emergency" : ""
                  }</span>
                </div>
                <hr />
                <div class="d-flex justify-content-between">
                  <div class="d-flex gap-2">
                  <i class="fa-solid fa-phone" style="color: #74c0fc"></i>
                  <i class="fa-solid fa-envelope" style="color: #b197fc"></i>
                </div>
                <div class="d-flex gap-2">
                  <i onclick="toggleIcon(this,'${allcontacts[i].id}')" class="${allcontacts[i].fav ? 'fa-solid' :'fa-regular' } fa-star pointer" style="color: #FFD43B;"></i>
                  <i onclick="toggleEmergency(this, '${allcontacts[i].id}')" class="${allcontacts[i].emerg ? 'fa-solid' : 'fa-regular' } fa-heart pointer" style="color: #c22a19;"></i>
                  <i class="fa-solid fa-pen pointer" onclick= "update('${
                    allcontacts[i].id
                  }')"></i>
                  <i class="fa-solid fa-trash pointer" onclick="deleteContact('${
                    allcontacts[i].id
                  }')"></i>
                </div>
                </div>
               </div>

              
    `;
  }
  document.getElementById("contactsWrapper").innerHTML = htmlMarkup;
  document.getElementById("total").innerText = allcontacts.length;
  document.getElementById("total-fav").innerText = countFav;
  document.getElementById("total-Emerg").innerText = countEmerg;
}

//! delete fun

function deleteContact(id) {
  // console.log(id);

  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    //! delete by filter
    if (result.isConfirmed) {
      allcontacts = allcontacts.filter(function (contact) {
        return contact.id != id;
      });
      //! calling fun
      displayContacts();
      saveIntoLocalStorage();
      displayFavContacts()
      Swal.fire({
        title: "Deleted!",
        text: "Your contact has been deleted.",
        icon: "success",
      });
    }
  });
}
//! local storage fun
function saveIntoLocalStorage() {
  localStorage.setItem("allcontacts", JSON.stringify(allcontacts));
}

//! update fun

function update(id) {
  // console.log(id);

  var updatedContact = allcontacts.find(function (contact) {
    return contact.id == id;
  });

  // console.log(updatedContact);
  fullnameInput.value = updatedContact.name ;
  phoneInput.value = updatedContact.phone ;
  emailInput.value = updatedContact.email ;
  addInput.value = updatedContact.address;
  categoryInput.value = updatedContact.group;
  descInput.value = updatedContact.desc;
 favInput.checked = updatedContact.fav;
emergencyInput.checked = updatedContact.emerg;
 saveIntoLocalStorage();
  displayContacts();
  displayFavContacts()
}

//! toggle favourties contacts

function toggleIcon(el,id){
 var favFind = allcontacts.find(function (contact){
    return contact.id == id ;
  })
  favFind.fav = ! favFind.fav ;
  saveIntoLocalStorage();
  if(el.classList.contains('fa-regular')){
    el.classList.replace('fa-regular','fa-solid')

  }else{
    el.classList.replace('fa-solid','fa-regular')
  }
  displayFavContacts();
}

//! display favorites

function displayFavContacts() {
var favList =  allcontacts.filter(function(contact){
    return contact.fav == true ;
  })
  console.log(favList);
  var htmlMarkup = "" ; 
  for (var i =0 ; i < favList.length ; i++) {
    htmlMarkup += `
     <div class="card-body d-flex align-items-center">
      
              <p class="card-text text-muted text-center p-4 d-flex flex-column align-items-center" id="nofav">
                ${favList[i].name} <small> ${favList[i].phone} </small>
              </p>
            </div>
    `
  }
  document.getElementById('favWrapper').innerHTML = htmlMarkup ;

  
}

//! toggle emergency contacts 

function toggleEmergency(el,id){
emergFind =   allcontacts.find(function (contact){
    return contact.id == id;
  })
 emergFind.emerg = ! emergFind.emerg ; 
 saveIntoLocalStorage();

 if(el.classList.contains('fa-regular')){
    el.classList.replace('fa-regular','fa-solid')

  }else{
    el.classList.replace('fa-solid','fa-regular')
  }
  displayEmergContacts();

}

//! display emergency contacts 

function displayEmergContacts() {
  var emergList = allcontacts.filter(function (contact){
    return contact.emerg == true ;
  })
  var htmlMarkup = ""; 
  for(var i =0 ; i < emergList.length ; i++){
    htmlMarkup += `
     <div class="card-body" >
                <p class="card-text text-muted text-center p-4">
                ${emergList[i].name} <small> ${emergList[i].phone} </small>
              </p>
              </div>
    `
  }
  document.getElementById('emergWrapper').innerHTML = htmlMarkup ;
}



//<i class="fa-regular fa-star" style="color: #FFD43B;"></i> <i class="fa-solid fa-star" style="color: #FFD43B;"></i>