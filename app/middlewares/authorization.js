import jsonwebtoken from "jsonwebtoken";
import dotenv from "dotenv";
import  {usuarios}  from "../controllers/authentication.controller.js";

dotenv.config();

/*
  Middleware que permite el acceso solo a usuarios autenticados.
  Si el JWT es válido, continúa; si no, redirige al inicio.
 */

function soloAdmin(req, res, next) {
const logueado = revisarCookie(req);
if(logueado) return next();
  return res.redirect("/");
}

/*
  Middleware que permite el acceso solo a usuarios NO autenticados.
 *Si no está logueado, continúa; si está logueado, redirige al panel admin.
 */
function soloPublico(req, res, next) {
    const logueado = revisarCookie(req);
if(!logueado) return next();
  return res.redirect("/admin");
}
/*
 * Función que revisa la cookie "jwt", valida el token,
 * y verifica que el usuario exista. Retorna true si es válido.
 */
function revisarCookie(req){
try{
    const cookieJWT = req.headers.cookie.split("; ").find(cookie => cookie.startsWith("jwt=")).slice(4);
const decodificada = jsonwebtoken.verify(cookieJWT,process.env.JWT_SECRET);
console.log(decodificada);
const usuarioAResvisar = usuarios.find(usuario => usuario.user === decodificada.user);
console.log(usuarioAResvisar);
   if(!usuarioAResvisar){
    return false
  }
  return true;
}
catch{
return false;
}
}


export const methods = {
soloAdmin,
soloPublico,
}