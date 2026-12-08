let username  = document.getElementById('username')
 let password  = document.getElementById('password')
 let loginBtn  = document.getElementById('sign_in')

  let getuserName = localStorage.getItem("username")
  let getpassword = localStorage.getItem("password")


loginBtn.addEventListener('click',(e)=>{
    e.preventDefault()
    if(username.value == "" || password.value == ""){
        alert("دخل البيانات")
    }else{
        localStorage.setItem("username", username.value)
        localStorage.setItem("password", password.value)

        setTimeout(() =>{
            window.location ="login.html"
        } ,1500)

    }
})
let show =document.getElementById('show')
  show.addEventListener('click' , () =>{
    password.type = show.checked ? "text" : "password"
})