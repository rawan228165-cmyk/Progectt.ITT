//تسجيل دخول
var user = localStorage.getItem("currentUser");
var freePages = ["sign.html", "signup.html"];
var currentPage = window.location.pathname.split("/").pop();

if(!user && freePages.indexOf(currentPage) === -1){
    window.location = "sign.html";
}


//Side bar
document.addEventListener("DOMContentLoaded", function () {
  var sidebar = document.getElementById("sidebar");
  var menuBtn = document.getElementById("menuBtn");

  if(menuBtn && sidebar){
    menuBtn.onclick = function () {
      sidebar.classList.toggle("active");
    };

    document.addEventListener("click", function (e) {
      if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
        sidebar.classList.remove("active");
      }
    });
  }
});

/*الشراء*/ 
function buyUnit(type, area, price){
    let unit = { type, area, price };
    localStorage.setItem("selectedUnit", JSON.stringify(unit));
    location.href = "buy.html";
}

/*الثيم*/
function switchTheme(){
  let dark = document.getElementById("darkTheme");
  let btn = document.getElementById("themeToggle");

  if(dark){
    if(dark.disabled){
      dark.disabled = false;
      localStorage.setItem("theme","dark");
      if(btn) btn.textContent = "☀️";
    }else{
      dark.disabled = true;
      localStorage.setItem("theme","light");
      if(btn) btn.textContent = "🌙";
    }
  }
}

window.addEventListener("DOMContentLoaded",function(){
  let saved = localStorage.getItem("theme");
  let dark = document.getElementById("darkTheme");
  let btn = document.getElementById("themeToggle");

  if(saved === "dark" && dark){
    dark.disabled = false;
    if(btn) btn.textContent = "☀️";
  }
});

/*الصور*/
document.addEventListener("DOMContentLoaded", function(){
  let images = document.querySelectorAll(".gallery img");
  if(images.length > 0){
    let lightbox = document.createElement("div");
    lightbox.id = "lightbox";
    document.body.appendChild(lightbox);

    let img = document.createElement("img");
    lightbox.appendChild(img);

    images.forEach(image => {
      image.onclick = function () {
        lightbox.style.display = "flex";
        img.src = this.src;
      }
    });

    lightbox.onclick = function () {
      lightbox.style.display = "none";
    }
  }
});
 /*contact*/
document.addEventListener("DOMContentLoaded",function(){
  const form = document.querySelector(".contact-form");
  if(form){
    form.addEventListener("submit",function(e){
      e.preventDefault();

      const name = document.getElementById("fullname").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const message = document.querySelector("textarea").value.trim();

      if(name.length < 3){
        alert("Enter valid name");
        return;
      }
      if(!email.includes("@") || !email.includes(".")){
        alert("Enter valid email");
        return;
      }
      if(phone.length !== 11 || isNaN(phone)){
        alert("Phone must be 11 digits");
        return;
      }
      if(message.length < 10){
        alert("Message too short");
        return;
      }

      alert("Message sent successfully!");
      form.reset();
    });
  }
});

/*Noor*/
document.addEventListener("DOMContentLoaded",function(){
  const sellForm = document.querySelector('.sell-form');
  if(sellForm){
    sellForm.onsubmit = function(e) {
      e.preventDefault();

      const name = sellForm.querySelector('input[placeholder="Your Name"]').value;
      const phone = sellForm.querySelector('input[placeholder="Phone Number"]').value;

      if (phone.length < 11) {
        alert("Enter valid phone");
        return;
      }

      alert("Thank you " + name + "!");
      sellForm.reset();
    };
  }
});