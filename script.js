function func(){
    let userId = document.getElementById("user").value;
    let password = document.getElementById("pass").value;
    if(userId == 'MysteriousGod' && password == '@hacker'){
        alert("Login Successful")
        window.location.assign("tapas.html")
    }
    else if (userId == 'Soha' && password == 'soha.dev') {
           alert("Login Successful")
           window.location.assign("soha.html")
    }
        else if (userId == 'SAHOOBARSHA' && password == 'PUJA@2006') {
           alert("Login Successful")
           window.location.assign("barsha.html")
    }
        else if (userId == 'jajabaraworld100' && password == 'JuJu@752054') {
           alert("Login Successful")
           window.location.assign("juju.html")
    }
        else if (userId == 'adtshrm007' && password == 'adi2005') {
           alert("Login Successful")
           window.location.assign("aditya.html")
    }
         else if (userId == 'Shreya' && password == 'shreya@coder') {
           alert("Login Successful")
           window.location.assign("shreya.html")
    }
         else if (userId == 'adityastar537@gmail.com' && password == 'Aditya16') {
           alert("Login Successful")
           window.location.assign("adi.html")
    }
         else if (userId == 'sahooashish673@gmail.com' && password == 'ashish@07') {
           alert("Login Successful")
           window.location.assign("asish.html")
    }

    else{
        alert("Invalid User id or Password")
    }
}