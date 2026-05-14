let opcion = Number(prompt("Ingrese una opción"))

switch (opcion) {
    case 1:
        console.log("Hola")
        break;
    case 2:
        console.log(new Date())
        break;
    case 3:
        console.log("Saliendo...")
        break;
    default:
        console.log("Opción no válida")
}