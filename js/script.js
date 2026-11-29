console.log("Northline Studio Connected");
// find the navigation elements
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".main-navigation");
const menuIcon = menuButton.querySelector("i");
const navigationLinks = document.querySelectorAll(".main-navigation a");
const customerType = document.querySelector("type-of-customer")

// open the mobile navigation menu when the menu button is clicked
// Open the mobile navigation
function openMenu() {
    navigation.classList.add("menu-open");

    document.body.classList.add("menu-is-open");

    menuButton.setAttribute(
        "aria-expanded",
        "true"
    );

    menuIcon.classList.remove("fa-bars");
    menuIcon.classList.add("fa-xmark");

    const firstNavigationLink =
        navigation.querySelector(".nav-list a");

    firstNavigationLink.focus();
}

// close the mobile navigation menu when the menu button is clicked
function closeMenu() {
  navigation.classList.remove("menu-open"); //hides the navigation overlay

  document.body.classList.remove("menu-is-open"); //allows scrolling of the page behind the overlay

  menuButton.setAttribute("aria-expanded", "false"); //sets the aria-expanded attribute to false
  menuIcon.classList.remove("fa-xmark");
  menuIcon.classList.add("fa-bars"); //displays the menu icon
}

// Open or close the navigation
function toggleMenu() {
  const menuIsOpen = navigation.classList.contains("menu-open");

  if (menuIsOpen) {
    closeMenu();
  } else {
    openMenu();
  }
}
function typeofcustomer() {
  console.log("radio button check");
  if customerType === "business":
     if company-name ==="":

}

// add event listener to the menu button
menuButton.addEventListener("click", toggleMenu);

// closes the menu when escape key is pressed
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && navigation.classList.contains("menu-open")) {
    closeMenu();
    menuButton.focus(); //keyboard focus is set to the menu button
  }
});
// closes the menu when a navigation link is clicked
navigationLinks.forEach(function (link) {
  link.addEventListener("click", closeMenu);
});
// reset menu for desktop
window.addEventListener("resize", function () {
  if (window.innerWidth >= 800) {
    closeMenu();
  }
});

 // script that request the entry of company name if Businees is selected
                  document.addEventListener("DOMContentLoaded",() => {
                    const customerRadio = document.querySelector('input [name="type-of-customer"]');
                    const typeOfCustomer = document.getElementById("type-of-custome")

                    customerRadio.forEach(radio =>{
                      radio.addEventListener("change", (e) => {
                        const selectedValue = e.target.value; // if seleceted value is business form will request company name
                        typeOfCustomer.style.display = selectedValue === "Business" ? "block" : "none;"
                      });
                    });

                  });  // this script is not working
function clearText() {
    document.getElementById("first-name").value = "";
    document.getElementById("last-name").value = "";
    document.getElementById("personal").value = "";     
    document.getElementById("business").value = "";
    document.getElementById("email").value = "";         
    document.getElementById("telephone").value = "";      
    document.getElementById("message").value = "";
    document.getElementById("output").textContent = "";
} // function not working 

