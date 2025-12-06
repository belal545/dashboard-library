

let sidebar=document.querySelector("#sidebar");
let content=document.getElementById("content");
let sidebar_toggle =document.querySelector("#sidebar-toggle");


sidebar_toggle.addEventListener("click", ()=> {
let sidebarright= window.getComputedStyle(sidebar).right;
     
    if(window.innerWidth > 768) {
      if(sidebarright === "0px") {
         sidebar.style.right = "-250px";
         content.style.marginRight = "0";

      }
      else {
        sidebar.style.right = "0";
          content.style.marginRight = "250px";
      }
    } else {
      if(sidebarright === "0px") {
          sidebar.style.right = "-250px";
      } else {
          sidebar.style.right = "0px";
      }
    }
});



// sidebar_toggle.addEventListener("click", () => {
// let sidebarwidth = window.getComputedStyle(sidebar).width;
//  if (sidebarwidth=="250px") {
//     sidebar.style.width = "0";
//     content.style.marginRight="0";
//  }
//  else {
//     sidebar.style.width="250px";
//     content.style.marginRight="250px";
//  }
// });





// start messages area
   let messagescontainer = document.getElementById('messages-container');
   let messagesarea = document.getElementById('messages-area');
   messagescontainer.addEventListener("click" , function(){
     messagesarea.style.display = messagesarea.style.display === "block" ? "none" : "block";
     
   });
   // end messages area
   




