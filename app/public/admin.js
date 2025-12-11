document.getElementsByTagName("button")[0].addEventListener("click",()=>{
    document.cookie = 'jwt=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT; ';
    document.location.href="/";
})
// Este evento se activa al hacer clic en el primer botón de la página.
// Elimina la cookie "jwt" estableciendo una fecha expirada y luego
// redirige al usuario a la página principal.