let btn_save = document.getElementById("btn-save");

btn_save.addEventListener('click', function(){
    console.log('Button Clicked');
})

let fr = document.getElementById('form');

fr.addEventListener('submit', function(){
    console.log("Form Submitted.")
})

let e = document.getElementById("form");

e.addEventListener('submit', function(){
    console.log("Hi")
})