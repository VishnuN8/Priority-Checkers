document.getElementById("Submit").onclick = function(){

    let Age = Number(document.getElementById("Age").value);
    let Fever = document.getElementById("Fever").value.toLowerCase();
    let Emergency = document.getElementById("Emergency").value.toLowerCase();
    let Answer = "";



if(Emergency === "yes"){
    Answer = "Immediate Help Needed";

}
else if(Age > 60){
    
    if(Fever === "yes"){
        Answer = "High Priority";

    }
    else{
        Answer = "Senior Citizen Regular checkup";

    }
}
else if(Fever === "yes"){
        Answer = "Regular Priority";
        
    }
else{
    Answer = "Regular Checkup";

}

 

}