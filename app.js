// app.js (Usando ES6+)

// 1. Declaración con 'const' y 'let'
const nombre = "Kayocolimot";
let proyectosCompletados = 0;

// 2. Función Flecha (Arrow Function)
const iniciarProyecto = (nombreProyecto) => {
    proyectosCompletados++;
    console.log(`¡Hola, ${nombre}! Has iniciado ${nombreProyecto}.`);

    // 3. Desestructuración de Objeto
    const perfil = { lenguaje: 'JavaScript', framework: 'React Native' };
    const { lenguaje, framework } = perfil;
    
    console.log(`Usarás ${lenguaje} para hacer apps en ${framework}.`);
};

iniciarProyecto("Mi Primera Web App con ES6");