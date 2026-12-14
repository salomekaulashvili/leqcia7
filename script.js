//-----1-----

let student = {
    name: "Ana",
    age: 20,
    course: "JavaScript",
    isActive: true
};

document.getElementById("studentBtn").addEventListener("click", function () {
    document.getElementById("studentInfo").innerHTML =
        "სახელი: " + student.name + "<br>" +
        "ასაკი: " + student.age + "<br>" +
        "კურსი: " + student.course + "<br>" +
        "აქტიურია: " + student.isActive;
});


//-----2-------

let user = {
    name: "Nika",
    age: 20
};

document.getElementById("ageBtn").addEventListener("click", function () {
    user.age = 21;

    document.getElementById("ageInfo").textContent =
        "ახალი ასაკი: " + user.age;
});


//-----3----------

let counter = 0;

document.getElementById("plusBtn").addEventListener("click", function () {
    counter++;

    document.getElementById("counter").textContent = counter;
});

document.getElementById("minusBtn").addEventListener("click", function () {
    if (counter > 0) {
        counter--;
    }

    document.getElementById("counter").textContent = counter;
});


//--4-----

let user2 = {
    name: "Mari",

    sayHello: function () {
        console.log("გამარჯობა, " + this.name);
    }
};

user2.sayHello();


//--------5------

document.getElementById("greetBtn").addEventListener("click", function () {
    let name = document.getElementById("nameInput").value;

    document.getElementById("greetText").textContent =
        "გამარჯობა, " + name;
});


//-----6--------

function sayHello() {
    console.log("გამარჯობა!");
}

function greet(callback) {
    callback();
}

greet(sayHello);


//-------7-------

let user3 = {
    name: "Salome",
    age: 20,
    city: "Tbilisi"
};

function showProfile() {
    document.getElementById("profileInfo").innerHTML =
        "სახელი: " + user3.name + "<br>" +
        "ასაკი: " + user3.age + "<br>" +
        "ქალაქი: " + user3.city;
}

document.getElementById("profileBtn").addEventListener("click", function () {
    showProfile();
});

document.getElementById("cityBtn").addEventListener("click", function () {
    user3.city = "Borjomi";

    showProfile();
});


//---------8--------

let student2 = {
    name: "Luka",
    age: 22,
    course: "JavaScript",
    isActive: true
};

document.getElementById("propertiesBtn").addEventListener("click", function () {
    let result = "";

    for (let key in student2) {
        result += key + ": " + student2[key] + "<br>";
    }

    document.getElementById("propertiesInfo").innerHTML = result;
});