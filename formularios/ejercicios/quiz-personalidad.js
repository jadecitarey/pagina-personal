
/* =====================================================
   QUIZ DE PERSONALIDAD
   Proyecto: Página personal
   Lenguaje: JavaScript
   Cuestionario académico inspirado en el modelo MBTI
   ===================================================== */


/* 1. BANCO DE PREGUNTAS */

const preguntas = [

    // DIMENSIÓN 1: ENERGÍA (E / I)

    {
        pregunta: "Disfrutas conocer personas nuevas y comenzar conversaciones.",
        dimension: "energia",
        letra: "E"
    },
    {
        pregunta: "Después de convivir con muchas personas, necesitas tiempo a solas para recuperar energía.",
        dimension: "energia",
        letra: "I"
    },
    {
        pregunta: "Te gusta participar activamente en actividades grupales.",
        dimension: "energia",
        letra: "E"
    },
    {
        pregunta: "Prefieres reflexionar antes de compartir tus ideas con otras personas.",
        dimension: "energia",
        letra: "I"
    },
    {
        pregunta: "Cuando tienes una buena noticia, te emociona compartirla inmediatamente.",
        dimension: "energia",
        letra: "E"
    },
    {
        pregunta: "Disfrutas más una conversación profunda con pocas personas que una reunión multitudinaria.",
        dimension: "energia",
        letra: "I"
    },
    {
        pregunta: "Te resulta sencillo acercarte a personas desconocidas en una reunión.",
        dimension: "energia",
        letra: "E"
    },
    {
        pregunta: "Sueles pensar mejor cuando trabajas de manera independiente.",
        dimension: "energia",
        letra: "I"
    },


    // DIMENSIÓN 2: INFORMACIÓN (S / N)

    {
        pregunta: "Prefieres instrucciones claras y ejemplos prácticos para aprender algo nuevo.",
        dimension: "informacion",
        letra: "S"
    },
    {
        pregunta: "Te entusiasma imaginar posibilidades que todavía no existen.",
        dimension: "informacion",
        letra: "N"
    },
    {
        pregunta: "Confías principalmente en la información que puedes comprobar mediante la experiencia.",
        dimension: "informacion",
        letra: "S"
    },
    {
        pregunta: "Cuando conoces algo nuevo, buscas descubrir qué otras ideas podrían relacionarse con ello.",
        dimension: "informacion",
        letra: "N"
    },
    {
        pregunta: "Te concentras más en los detalles y hechos presentes que en las posibilidades futuras.",
        dimension: "informacion",
        letra: "S"
    },
    {
        pregunta: "Disfrutas interpretar símbolos, conceptos y significados que no son evidentes a primera vista.",
        dimension: "informacion",
        letra: "N"
    },
    {
        pregunta: "Prefieres aprender mediante procedimientos que puedas seguir paso a paso.",
        dimension: "informacion",
        letra: "S"
    },
    {
        pregunta: "Te gusta experimentar con ideas originales, aunque todavía no sepas si funcionarán.",
        dimension: "informacion",
        letra: "N"
    },


    // DIMENSIÓN 3: DECISIONES (T / F)

    {
        pregunta: "Al resolver un problema, priorizas analizar los hechos antes que considerar las emociones involucradas.",
        dimension: "decisiones",
        letra: "T"
    },
    {
        pregunta: "Antes de tomar una decisión importante, piensas en cómo afectará a las personas involucradas.",
        dimension: "decisiones",
        letra: "F"
    },
    {
        pregunta: "Consideras que una decisión justa debe aplicar criterios iguales para todos.",
        dimension: "decisiones",
        letra: "T"
    },
    {
        pregunta: "Te resulta importante mantener la armonía incluso cuando existen opiniones diferentes.",
        dimension: "decisiones",
        letra: "F"
    },
    {
        pregunta: "Prefieres recibir una opinión sincera, aunque sea difícil de escuchar.",
        dimension: "decisiones",
        letra: "T"
    },
    {
        pregunta: "Cuando alguien comete un error, procuras comprender sus circunstancias antes de juzgarlo.",
        dimension: "decisiones",
        letra: "F"
    },
    {
        pregunta: "Para elegir entre varias alternativas, comparas sus ventajas y desventajas de manera lógica.",
        dimension: "decisiones",
        letra: "T"
    },
    {
        pregunta: "Tus valores personales tienen una influencia importante en tus decisiones.",
        dimension: "decisiones",
        letra: "F"
    },


    // DIMENSIÓN 4: ORGANIZACIÓN (J / P)

    {
        pregunta: "Te gusta planificar tus actividades antes de comenzar el día.",
        dimension: "organizacion",
        letra: "J"
    },
    {
        pregunta: "Prefieres mantener abiertas tus opciones y decidir sobre la marcha.",
        dimension: "organizacion",
        letra: "P"
    },
    {
        pregunta: "Te sientes más tranquilo cuando terminas tus tareas antes de la fecha límite.",
        dimension: "organizacion",
        letra: "J"
    },
    {
        pregunta: "Disfrutas cambiar tus planes cuando aparece una oportunidad interesante.",
        dimension: "organizacion",
        letra: "P"
    },
    {
        pregunta: "Sueles utilizar agendas, calendarios o listas para organizar tus responsabilidades.",
        dimension: "organizacion",
        letra: "J"
    },
    {
        pregunta: "Prefieres trabajar con libertad, sin seguir un horario demasiado estricto.",
        dimension: "organizacion",
        letra: "P"
    },
    {
        pregunta: "Te gusta tener definidos tus objetivos y los pasos para alcanzarlos.",
        dimension: "organizacion",
        letra: "J"
    },
    {
        pregunta: "Te resulta cómodo adaptarte a situaciones inesperadas sin necesitar un plan previo.",
        dimension: "organizacion",
        letra: "P"
    }

];


/* 2. ELEMENTOS DEL HTML */

// Pantallas principales
const pantallaInicio = document.getElementById("pantalla-inicio");
const pantallaQuiz = document.getElementById("pantalla-quiz");
const pantallaResultado = document.getElementById("pantalla-resultado");

// Datos del participante
const campoNombre = document.getElementById("nombre-participante");
const campoCorreo = document.getElementById("correo-participante");
const campoEdad = document.getElementById("edad-participante");
const campoFecha = document.getElementById("fecha-cuestionario");
const campoConsentimiento = document.getElementById("consentimiento");

// Control range y output
const campoRango = document.getElementById("nivel-equipo");
const valorRango = document.getElementById("nivel-equipo-valor");

// Botones
const btnComenzar = document.getElementById("btn-comenzar");
const btnAnterior = document.getElementById("btn-anterior");
const btnSiguiente = document.getElementById("btn-siguiente");
const btnReiniciar = document.getElementById("btn-reiniciar");

// Progreso
const numeroPregunta = document.getElementById("numero-pregunta");
const porcentajeProgreso = document.getElementById("porcentaje-progreso");
const barraProgreso = document.getElementById("progreso");

// Preguntas y respuestas
const textoPregunta = document.getElementById("texto-pregunta");
const opcionesRespuesta = document.getElementById("opciones-respuesta");

// Resultados
const saludoResultado = document.getElementById("saludo-resultado");
const tipoPersonalidad = document.getElementById("tipo-personalidad");
const nombrePersonalidad = document.getElementById("nombre-personalidad");
const descripcionPersonalidad = document.getElementById("descripcion-personalidad");
const detallePreferencias = document.getElementById("detalle-preferencias");

// Resumen y comentario
const totalRespuestas = document.getElementById("total-respuestas");
const comentarioParticipante = document.getElementById("comentario-participante");


/* 3. VARIABLES DEL CUESTIONARIO */

let nombreParticipante = "";

let preguntaActual = 0;

// null significa que la pregunta todavía no ha sido contestada.
let respuestas = new Array(preguntas.length).fill(null);


/* 4. ESCALA DE RESPUESTAS */

const escalaRespuestas = [
    "Totalmente de acuerdo",
    "De acuerdo",
    "Algo de acuerdo",
    "Neutral",
    "Algo en desacuerdo",
    "En desacuerdo",
    "Totalmente en desacuerdo"
];


/* 5. ACTUALIZAR EL CONTROL RANGE */

campoRango.addEventListener("input", function () {

    valorRango.textContent = campoRango.value;

});


/* 6. INICIAR EL CUESTIONARIO */

btnComenzar.addEventListener("click", function () {

    // Validar los campos del participante.
    const campos = [
        campoNombre,
        campoCorreo,
        campoEdad,
        campoFecha
    ];

    for (let i = 0; i < campos.length; i++) {

        if (!campos[i].checkValidity()) {

            campos[i].reportValidity();
            campos[i].focus();

            return;
        }
    }

    // Validar el consentimiento informado.
    if (!campoConsentimiento.checked) {

        alert("Debes aceptar el consentimiento para participar.");

        campoConsentimiento.focus();

        return;
    }

    // Guardar el nombre del participante.
    nombreParticipante = campoNombre.value.trim();

    // Mostrar el cuestionario y ocultar el inicio.
    pantallaInicio.hidden = true;
    pantallaQuiz.hidden = false;

    preguntaActual = 0;

    mostrarPregunta();

});


/* 7. MOSTRAR LA PREGUNTA ACTUAL */

function mostrarPregunta() {

    const pregunta = preguntas[preguntaActual];

    // Mostrar el texto de la pregunta.
    textoPregunta.textContent = pregunta.pregunta;

    // Actualizar el número de pregunta.
    numeroPregunta.textContent =
        "Pregunta " + (preguntaActual + 1) +
        " de " + preguntas.length;

    // Calcular el porcentaje de progreso.
    const porcentaje =
        Math.round(((preguntaActual + 1) / preguntas.length) * 100);

    porcentajeProgreso.textContent = porcentaje + "%";

    // Actualizar el elemento progress.
    barraProgreso.value = preguntaActual + 1;
    barraProgreso.max = preguntas.length;

    // Limpiar las opciones anteriores.
    opcionesRespuesta.innerHTML = "";

    // Crear las siete opciones de respuesta.
    for (let i = 0; i < escalaRespuestas.length; i++) {

        const etiqueta = document.createElement("label");

        etiqueta.className = "opcion-respuesta";

        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "respuesta";
        radio.value = i + 1;

        // Recuperar la respuesta si ya fue seleccionada.
        if (respuestas[preguntaActual] === i + 1) {

            radio.checked = true;

        }

        // Guardar la respuesta seleccionada.
        radio.addEventListener("change", function () {

            respuestas[preguntaActual] = Number(this.value);

            btnSiguiente.disabled = false;

        });

        const texto = document.createElement("span");

        texto.textContent = escalaRespuestas[i];

        etiqueta.appendChild(radio);
        etiqueta.appendChild(texto);

        opcionesRespuesta.appendChild(etiqueta);

    }

    // Activar o desactivar botones.
    btnAnterior.disabled = preguntaActual === 0;

    btnSiguiente.disabled =
        respuestas[preguntaActual] === null;

    // Cambiar el texto del último botón.
    if (preguntaActual === preguntas.length - 1) {

        btnSiguiente.textContent = "Ver resultados";

    } else {

        btnSiguiente.textContent = "Siguiente";

    }

}


/* 8. AVANZAR A LA SIGUIENTE PREGUNTA */

btnSiguiente.addEventListener("click", function () {

    // Comprobar que la pregunta tenga una respuesta.
    if (respuestas[preguntaActual] === null) {

        alert("Selecciona una respuesta antes de continuar.");

        return;

    }

    // Si todavía hay preguntas, avanzar.
    if (preguntaActual < preguntas.length - 1) {

        preguntaActual++;

        mostrarPregunta();

    } else {

        // Si es la última pregunta, calcular el resultado.
        calcularResultado();

    }

});


/* 9. REGRESAR A LA PREGUNTA ANTERIOR */

btnAnterior.addEventListener("click", function () {

    if (preguntaActual > 0) {

        preguntaActual--;

        mostrarPregunta();

    }

});


/* 10. CALCULAR LAS CUATRO DIMENSIONES */

function calcularResultado() {

    // Las puntuaciones positivas favorecen
    // la primera letra de cada pareja.
    const puntuaciones = {

        energia: 0,
        informacion: 0,
        decisiones: 0,
        organizacion: 0

    };

    // Letras iniciales de cada dimensión.
    const letraInicial = {

        energia: "E",
        informacion: "S",
        decisiones: "T",
        organizacion: "J"

    };

    // Recorrer las 32 preguntas.
    for (let i = 0; i < preguntas.length; i++) {

        const pregunta = preguntas[i];

        const respuesta = respuestas[i];

        // Convertir la respuesta a una puntuación:
        // 1 = +3, 2 = +2, 3 = +1, 4 = 0,
        // 5 = -1, 6 = -2, 7 = -3.
        const valor = 4 - respuesta;

        // Si estar de acuerdo favorece la primera letra,
        // sumamos el valor. Si favorece la segunda,
        // invertimos el signo.
        if (pregunta.letra === letraInicial[pregunta.dimension]) {

            puntuaciones[pregunta.dimension] += valor;

        } else {

            puntuaciones[pregunta.dimension] -= valor;

        }

    }

    // Determinar las cuatro preferencias.
    const resultado = [];

    const dimensiones = [

        {
            nombre: "energia",
            primera: "E",
            segunda: "I"
        },
        {
            nombre: "informacion",
            primera: "S",
            segunda: "N"
        },
        {
            nombre: "decisiones",
            primera: "T",
            segunda: "F"
        },
        {
            nombre: "organizacion",
            primera: "J",
            segunda: "P"
        }

    ];

    for (let i = 0; i < dimensiones.length; i++) {

        const dimension = dimensiones[i];

        const puntos = puntuaciones[dimension.nombre];

        let letra;

        // Si el resultado es positivo, gana la primera letra.
        // Si es negativo, gana la segunda.
        // En empate se muestra la primera letra.
        if (puntos >= 0) {

            letra = dimension.primera;

        } else {

            letra = dimension.segunda;

        }

        resultado.push({

            dimension: dimension.nombre,
            letra: letra,
            puntos: puntos,
            empate: puntos === 0

        });

    }

    // Formar el código de cuatro letras.
    const tipo = resultado.map(item => item.letra).join("");

    // Mostrar el resultado.
    mostrarResultado(tipo, resultado);

}


/* 11. INFORMACIÓN DE LOS 16 TIPOS */

const personalidades = {

    INTJ: {
        nombre: "Arquitecto",
        descripcion: "Suele destacar por su pensamiento estratégico, independencia y capacidad para analizar situaciones complejas. Disfruta planificar y desarrollar ideas a largo plazo."
    },

    INTP: {
        nombre: "Lógico",
        descripcion: "Suele mostrar curiosidad intelectual, pensamiento analítico e interés por comprender cómo funcionan las cosas. Disfruta explorar teorías y resolver problemas."
    },

    ENTJ: {
        nombre: "Comandante",
        descripcion: "Suele orientarse hacia los objetivos, la organización y la toma de decisiones. Disfruta coordinar proyectos y buscar soluciones eficientes."
    },

    ENTP: {
        nombre: "Innovador",
        descripcion: "Suele disfrutar los desafíos intelectuales, debatir ideas y explorar posibilidades. Se interesa por encontrar soluciones diferentes y creativas."
    },

    INFJ: {
        nombre: "Abogado",
        descripcion: "Suele reflexionar profundamente, buscar significado en sus experiencias y considerar el bienestar de otras personas. Valora sus ideales y propósitos."
    },

    INFP: {
        nombre: "Mediador",
        descripcion: "Suele ser una persona reflexiva, creativa y guiada por sus valores. Disfruta explorar ideas y encontrar significado en lo que hace."
    },

    ENFJ: {
        nombre: "Protagonista",
        descripcion: "Suele interesarse por el desarrollo de las personas, la colaboración y la comunicación. Disfruta motivar y apoyar a quienes le rodean."
    },

    ENFP: {
        nombre: "Activista",
        descripcion: "Suele ser entusiasta, curioso y abierto a nuevas experiencias. Disfruta explorar posibilidades, compartir ideas y conectar con otras personas."
    },

    ISTJ: {
        nombre: "Logista",
        descripcion: "Suele valorar la responsabilidad, el orden y la organización. Prefiere trabajar con información concreta y cumplir sus compromisos."
    },

    ISFJ: {
        nombre: "Defensor",
        descripcion: "Suele ser atento, responsable y considerado con las necesidades de otras personas. Valora la cooperación, la confianza y la estabilidad."
    },

    ESTJ: {
        nombre: "Ejecutivo",
        descripcion: "Suele destacar por su organización, practicidad y capacidad para coordinar actividades. Valora las reglas claras y el cumplimiento de objetivos."
    },

    ESFJ: {
        nombre: "Cónsul",
        descripcion: "Suele disfrutar la convivencia, la colaboración y el apoyo a los demás. Valora las relaciones cercanas y los ambientes armoniosos."
    },

    ISTP: {
        nombre: "Virtuoso",
        descripcion: "Suele ser observador, práctico e independiente. Disfruta comprender cómo funcionan los objetos y resolver problemas mediante la experimentación."
    },

    ISFP: {
        nombre: "Aventurero",
        descripcion: "Suele valorar la libertad personal, la creatividad y las experiencias. Disfruta expresarse de manera auténtica y apreciar su entorno."
    },

    ESTP: {
        nombre: "Emprendedor",
        descripcion: "Suele ser práctico, espontáneo y orientado a la acción. Disfruta enfrentar retos, explorar oportunidades y adaptarse a situaciones nuevas."
    },

    ESFP: {
        nombre: "Animador",
        descripcion: "Suele ser sociable, expresivo y entusiasta. Disfruta compartir experiencias, convivir con otras personas y participar en actividades dinámicas."
    }

};


/* 12. MOSTRAR EL RESULTADO FINAL */

function mostrarResultado(tipo, resultado) {

    // Ocultar la pantalla de preguntas.
    pantallaQuiz.hidden = true;

    // Mostrar la pantalla de resultados.
    pantallaResultado.hidden = false;

    // Obtener la información de la personalidad.
    const personalidad = personalidades[tipo];

    // Mostrar el nombre y resultado.
    saludoResultado.textContent =
        "¡Felicidades, " + nombreParticipante + "!";

    tipoPersonalidad.textContent = tipo;

    nombrePersonalidad.textContent = personalidad.nombre;

    descripcionPersonalidad.textContent =
        personalidad.descripcion;

    // Mostrar el total de respuestas registradas.
    totalRespuestas.textContent = respuestas.filter(
        respuesta => respuesta !== null
    ).length;

    // Mostrar el detalle de las cuatro dimensiones.
    detallePreferencias.innerHTML = "";

    const nombresDimensiones = {

        energia: "Energía",
        informacion: "Información",
        decisiones: "Decisiones",
        organizacion: "Organización"

    };

    // Crear una tarjeta para cada dimensión.
    for (let i = 0; i < resultado.length; i++) {

        const preferencia = resultado[i];

        const tarjeta = document.createElement("div");

        tarjeta.className = "preferencia";

        const titulo = document.createElement("h4");

        titulo.textContent =
            nombresDimensiones[preferencia.dimension];

        const descripcion = document.createElement("p");

        const intensidad = Math.abs(preferencia.puntos);

        if (preferencia.empate) {

            descripcion.textContent =
                "No se encontró una preferencia claramente dominante. " +
                "Se muestra " + preferencia.letra +
                " para completar el resultado.";

        } else {

            descripcion.textContent =
                "Preferencia: " + preferencia.letra +
                " | Diferencia de puntuación: " +
                intensidad + " de 24 puntos.";

        }

        // Crear el indicador visual meter.
        const indicador = document.createElement("meter");

        indicador.min = 0;
        indicador.max = 48;
        indicador.value = preferencia.puntos + 24;

        indicador.setAttribute(
            "aria-label",
            "Puntuación de la dimensión " +
            nombresDimensiones[preferencia.dimension]
        );

        // Agregar elementos a la tarjeta.
        tarjeta.appendChild(titulo);

        tarjeta.appendChild(descripcion);

        tarjeta.appendChild(indicador);

        // Agregar tarjeta al contenedor.
        detallePreferencias.appendChild(tarjeta);

    }

}


/* 13. REINICIAR PARA OTRO PARTICIPANTE */

btnReiniciar.addEventListener("click", function () {

    // Limpiar los datos del participante.
    campoNombre.value = "";
    campoCorreo.value = "";
    campoEdad.value = "";
    campoFecha.value = "";

    campoConsentimiento.checked = false;

    // Restablecer el rango.
    campoRango.value = 5;
    valorRango.textContent = "5";

    // Limpiar el comentario.
    comentarioParticipante.value = "";

    nombreParticipante = "";

    // Regresar a la primera pregunta.
    preguntaActual = 0;

    // Borrar todas las respuestas.
    respuestas = new Array(preguntas.length).fill(null);

    // Restablecer el progreso.
    barraProgreso.value = 0;
    porcentajeProgreso.textContent = "0%";

    // Restablecer el resumen.
    totalRespuestas.textContent = "0";

    // Limpiar los resultados anteriores.
    detallePreferencias.innerHTML = "";

    // Mostrar nuevamente la pantalla inicial.
    pantallaResultado.hidden = true;
    pantallaInicio.hidden = false;

});
