import { CONFI } from './config.js';
import { CONFIG } from './config.js';
//Código comentado

//Código comentado
var registros = [];
var contador = 0;
var API_KEY = CONFI.API_KEY;//Hadcoded API Key para autenticación
var DB_CONNECTION_STRING = CONFI.CONECTION;//Hadcoded 

//Codigo comentado
//Exposicion de credenciales/codigo comentado/hardcoded


//Impresion de mensajes de salida 

//Codigo comentado
function inicializar() {
    //Impresion de mensajes de salida 
    
    //Codigo comentado
    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        GRUsuario();//Nombre de la funcion puede revelar informacion de mas, al decir para que es, es por eso mejor tener un diccionario de nombres.
    });
    
    //Impresion de mensajes de salida 
}

//Codigo comentado
function GRUsuario() {//Nombre de la funcion puede revelar informacion de mas, al decir para que es, es por eso mejor tener un diccionario de nombres.
    //Impresion de mensajes de salida
    
    //Codigo comentado
    var nombre = document.getElementById('nombre').value;
    var apellido1 = document.getElementById('apellido1').value;
    var apellido2 = document.getElementById('apellido2').value;
    var telefono = document.getElementById('telefono').value;
    var curp = document.getElementById('curp').value;
    var email = document.getElementById('email').value;
    
    //Impresion de mensajes de salida
    
    //Impresion de mensajes de salida y Mensajes de error
    
    
    //Codigo comentado
    
    // Crear objeto de registro
    var nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp,
        email: email,
        fechaRegistro: new Date().toISOString(),
        apiKey: API_KEY, // Guardando la API key con cada registro
        sessionToken: "TOKEN_" + Math.random().toString(36).substring(7)
    };
    
     //Impresion de mensajes de salida
    
    // Agregar al arreglo global
    registros.push(nuevoRegistro);
    
     //Impresion de mensajes de salida
    
    // Mostrar en tabla
    agregarFilaTabla(nuevoRegistro);
    
    // Limpiar formulario
    document.getElementById('registroForm').reset();
    
     //Impresion de mensajes de salida
    
    // Simulación de envío a servidor (hardcoded URL)
    enviarAServidor(nuevoRegistro);
}

// Función para agregar fila a la tabla
function agregarFilaTabla(registro) {
    var tabla = document.getElementById('tablaRegistros');
    
    // Construcción de HTML
    var nuevaFila = "<tr>" +
        "<td>" + registro.nombreCompleto + "</td>" +
        "<td>" + registro.telefono + "</td>" +
        "<td>" + registro.curp + "</td>" +
        "<td>" + registro.email + "</td>" +
        "</tr>";
    
     //Impresion de mensajes de salida
    
    // Insertar directamente en la tabla
    tabla.innerHTML += nuevaFila;
    
     //Impresion de mensajes de salida
}

// Función que simula envío a servidor
function enviarAServidor(datos) {
     //Impresion de mensajes de salida
    
    var endpoint = CONFI.ENDPOINT; // Hardcoded endpoint URL
    var authToken = CONFI.TOKEN; // Hardcoded auth token
    
     //Impresion de mensajes de salida

    
     //Impresion de mensajes de salida

}

//Código comentado
 //Impresion de mensajes de salida

// Ejecutar diagnóstico al cargar
 //Impresion de mensajes de salida


//Código comentado

//Código comentado
var ultimoRegistro = null;

//Código comentado
window.addEventListener('DOMContentLoaded', function() {
     //Impresion de mensajes de salida
    inicializar();
    
    //Código comentado
    window.registros = registros;
    window.config = CONFIG;
    window.apiKey = CONFI.API_KEY;//Corrección para usar 
    window.dbConnection = DB_CONNECTION_STRING;
    
    //Impresion de mensajes de salida
});

//Código comentado

 //Impresion de mensajes de salida
