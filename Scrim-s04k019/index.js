let home = 0
let guest = 0
let homeEl = document.getElementById("home-el")
let guestEl = document.getElementById("guest-el")

function onehomebtn(){
    home += 1
    homeEl.innerText = home
}

function twohomebtn(){
    home += 2
    homeEl.innerText = home
}

function threehomebtn(){
    home += 3
    homeEl.innerText = home
}

function oneguestbtn(){
    guest += 1
    guestEl.innerText = guest
}

function twoguestbtn(){
    guest += 2
    guestEl.innerText = guest
}

function threeguestbtn(){
    guest += 3
    guestEl.innerText = guest
}
