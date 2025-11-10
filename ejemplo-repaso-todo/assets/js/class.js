export class inicioSesion {
  constructor (usuario, contraseña) {
    this.usuario = usuario;
    this.contraseña = contraseña;
  }

  login (usuario, contraseña) {
    const toast = document.getElementById ('toast');

    if (usuario === this.usuario && contraseña === this.contraseña) {
      toast.style.display = 'flex';
      toast.style.backgroundColor = 'green';
      toast.innerText = 'Success';
    } else {
      toast.style.display = 'flex';
      toast.style.backgroundColor = 'red';
      toast.textContent = 'Denied';
    }
  }
  registros (usuario, contraseña, email, edad) {
	if(usuario && contraseña && email && edad){
		  toast.style.display = 'flex';
      toast.style.backgroundColor = 'green';
      toast.innerText = 'Datos guardados';
	}else {
		  toast.style.display = 'flex';
      toast.style.backgroundColor = 'red';
      toast.textContent = 'Falatan datos';
	}
  }
}
