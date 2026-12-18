let barsIcon = document.getElementById('barsIcon')
let sideBar = document.getElementById('sideBar')
let XIcon = document.getElementById('XIcon')

barsIcon.onclick = function(){
   sideBar.style.left = '0'
   barsIcon.classList.add('hide')
   XIcon.classList.remove('hide')
}

XIcon.onclick = function(){
   sideBar.style.left = '-300px'
   barsIcon.classList.remove('hide')
   XIcon.classList.add('hide')
}