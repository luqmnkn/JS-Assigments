

//Question03


var char = prompt("Enter a character:");

if ("AEIOUaeiou".includes(char)) {
    alert(`${char} is a vowel letter`)
}
else if ("bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ".includes(char)) {
    alert(`${char} is a consonant letter`)
}
else {
    alert(`${char} is not a letter`)
};


//question04



var char = prompt("Enter a character:")


if (char >= 1 ){
    alert(`${char} is a positive number`)

}
else if (char < 1){
    alert(`${char} is a negative number`)
}

else {
    alert("this is Zero");
};


// Question05


var password = prompt("enter your password");

var pasword = prompt("enter your password again");

if (password == pasword) {
    alert ("you entered correct password")
}
else if (password !== pasword) {
    alert ("you entered incorrect password")
}
else {
    alert ("Refresh the page and enter your password again")
};



//question06


var greeting;
var hour =  prompt("Enter the current hour (0-23):");

if (hour < 18) {
    alert("Good day");
}
else {
    alert("Good evening");
};



//question07

var greeting;
var hour =  prompt("Enter the current hour (0-23):");

if (hour < 12) {
    alert("Good Morning");
}
else if (hour < 18) {
    alert("Good Afternoon");
}
else {
    alert("Good Evening");
};