function validateForm(){

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var comments = document.getElementById("comments").value;
    var source = document.getElementById("source").value;

    // check opinion radio
    var opinion = document.getElementsByName("opinion");
    var opinionSelected = false;

    for(var i = 0; i < opinion.length; i++){
        if(opinion[i].checked){
            opinionSelected = true;
            break;
        }
    }

    if(name == ""){
        alert("Please enter your name");
        return;
    }

    if(email == ""){
        alert("Please enter your email");
        return;
    }

    if(!opinionSelected){
        alert("Please select your opinion");
        return;
    }

    if(comments == ""){
        alert("Please enter comments");
        return;
    }

    if(source == ""){
        alert("Please select how you learned about website");
        return;
    }

    alert("Registration submitted successfully!");
}

function showImage(category) {

    var image = document.getElementById("albumImage");

    if (category == "birthday") {
        image.src = "birthday.jpg";
    }

    else if (category == "pets") {
        image.src = "pet.jpg";
    }

    else if (category == "cars") {
        image.src = "car.jpg";
    }

}


window.onload = function() {
    showImage('birthday');
};



