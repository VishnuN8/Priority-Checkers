document.getElementById("Submit").onclick = function(){

    let Age = Number(document.getElementById("Age").value);
    let Grade = document.getElementById("Grade").value;
    let Specialneeds = document.getElementById("Specialneeds").value.toLowerCase();
    let Answer = "";

    if (Specialneeds === "yes"){
        Answer = ("Immediate Addmision");

    }
    else if(Age < 4){
        Answer = ("Not Eligible")


    }

    else if(Grade > 90){
        Answer = ("Merit Addmission");

    }
    else if(Grade > 80){
        Answer = ("Secondary Priority")



    }

    else {
        Answer = ("Standard waiting list")
        


    }
document.getElementById("Answer").textContent = Answer;  

}