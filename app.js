var name1 = document.getElementById("name")
var fname = document.getElementById("fname")
var address = document.getElementById("address")
var contact = document.getElementById("contact")
var email = document.getElementById("email")
var password = document.getElementById("password")
var submitbtn = document.getElementById("submitbtn")

var check = false;
//email check :enter key 

email.addEventListener("keypress", function (e) {

    submitbtn.disabled = false
    if (e.keyCode != 13) {
        check = false

    }
    console.log(e.keyCode)
    if (e.keyCode == 13 && check == false) {
        check = true
        var res = ValidatorFunction() //true,false
        if (res == true) {
            Submit()

        }
    }

})

password.addEventListener("keypress", function (e) {
    console.log(password.value)
    submitbtn.disabled = false
    if (e.keyCode == 13 && check == false) {
        check = true
        var res = ValidatorFunction()
        if (res == true) {
            Submit()

        }

    }
})

contact.addEventListener("keypress", function (e) {
    console.log(contact.value)
    submitbtn.disabled = false
    if (e.keyCode == 13 && check == false) {
        check = true
        var res = ValidatorFunction()
        if (res == true) {
            Submit()

        }

    }
})
address.addEventListener("keypress", function (e) {
    console.log(address.value)
    submitbtn.disabled = false
    if (e.keyCode == 13 && check == false) {
        check = true
        var res = ValidatorFunction()
        if (res == true) {
            Submit()
        }
    }
})

name1.addEventListener("keypress", function (e) {
    console.log(name1.value)
    submitbtn.disabled = false
    if (e.keyCode == 13 && check == false) {
        check = true
        var res = ValidatorFunction()
        if (res == true) {
            Submit()
        }
    }
})
fname.addEventListener("keypress", function (e) {
    console.log(fname.value)
    submitbtn.disabled = false
    if (e.keyCode == 13 && check == false) {
        check = true
        var res = ValidatorFunction()
        if (res == true) {
            Submit()
        }
    }
})

function ValidatorFunction() {

    //check all field jo field empty move on that field
    if (name1.value == "") {
        name1.focus()
        ShowToastify("enter name plz")
        return false
    }
    else if (fname.value == "") {
        fname.focus()
        ShowToastify("enter Father Name plz")
        return false
    }
    else if (address.value == "") {
        address.focus()
        ShowToastify("enter Address plz")
        return false
    }
    else if (contact.value == "") {
        contact.focus()
        ShowToastify("enter contact no")
        return false
    }

    else if (email.value == "") {
        ShowToastify("enter email address ")
        email.focus()
        return false

    }
    else if (password.value == "") {
        password.focus()
        ShowToastify("enter password")
        return false
    } return true



}

function ShowToastify(message) {
    Toastify({
        text: message,
        duration: 3000,
        // close: true,
        gravity: "bottom",
        position: "right",
        stopOnFocus: false,
        style: {
            background: "linear-gradient(to right, #1fd819, #3dc967)",
        },
    }).showToast();

    setTimeout(function () {
        submitbtn.disabled = false
        check = false
    }, 3000)
}
function Submit() {
    submitbtn.disabled = true
    console.log(email.value)
    var res = ValidatorFunction()
    if (res == true) {
        ShowToastify("Submit Your Form")
        window.location.href = "./index1.html"
       
    }
}

var openeye = document.getElementById("openeye")
var closeeye = document.getElementById("closeeye")
function SetIcon(tag) {
    console.log(tag.classList)
    if (tag.classList[0] == "eye-icon-close") {
        openeye.style.display = "inline"
        closeeye.style.display = "none"
        password.type = "text"

    }
    else if (tag.classList[0] == "eye-icon-open") {
        closeeye.style.display = "inline"
        openeye.style.display = "none"
        password.type = "password"
    }
}