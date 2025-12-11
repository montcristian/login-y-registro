// Este código controla el envío del formulario de registro:
// - Evita el comportamiento por defecto del formulario.
// - Envía los datos (usuario, email y contraseña) al servidor mediante fetch.
// - Si hay error en la respuesta, muestra el mensaje de error.
// - Si el servidor envía un redirect, redirige al usuario a esa ruta.

const mensajeError = document.getElementsByClassName("error")[0];

document.getElementById("register-form").addEventListener("submit",async(e)=>{
  e.preventDefault();
  console.log(e.target.children.user.value)
  const res = await fetch("http://localhost:4000/api/register",{
    method:"POST",
    headers:{
      "Content-Type" : "application/json"
    },
    body: JSON.stringify({
      user: e.target.children.user.value,
      email: e.target.children.email.value,
      password: e.target.children.password.value
    })
  });
  if(!res.ok) return mensajeError.classList.toggle("escondido",false);
  const resJson = await res.json();
  if(resJson.redirect){
    window.location.href = resJson.redirect;
  }
})