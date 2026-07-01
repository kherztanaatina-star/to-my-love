const text = `Every beautiful journey begins somewhere...

So I made this little journey...

just for you.

❤️`;

let i=0;

function type(){

if(i<text.length){

document.getElementById("typing").innerHTML+=text.charAt(i);

i++;

setTimeout(type,40);

}

}

type();

function beginJourney(){

document.body.classList.add("fade");

setTimeout(function(){

window.location.href="maldives.html";

},1500);

}