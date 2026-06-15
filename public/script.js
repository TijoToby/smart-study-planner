function validateForm(){

let subject =
document.querySelector(
"[name='subject']"
).value;

if(subject.length < 3){

alert(
"Subject name must contain at least 3 letters"
);

return false;
}

return true;
}

async function deleteSubject(id){

await fetch(
"/api/subjects/" + id,
{
method:"DELETE"
}
);

location.reload();
}

document
.getElementById("search")
?.addEventListener(
"keyup",
function(){

let value =
this.value.toLowerCase();

document
.querySelectorAll("tbody tr")
.forEach(row=>{

row.style.display =
row.innerText
.toLowerCase()
.includes(value)
? ""
: "none";

});

});

function toggleTheme(){

document.body.classList.toggle(
"dark"
);

}