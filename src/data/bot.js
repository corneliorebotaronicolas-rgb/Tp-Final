const PERSONAS = ['amable', 'bromista', 'tranquilo']

const NO_SON_NOMBRES = [
  'de', 'un', 'una', 'el', 'la', 'muy', 're', 'medio', 'tu', 'yo',
  'estudiante', 'argentino', 'argentina', 'nuevo', 'nueva', 'tu', 'del'
]

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

function elegir(lista) {
  return lista[Math.floor(Math.random() * lista.length)]
}

function capitalizar(palabra) {
  return palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase()
}

export function personaDe(nombre) {
  let suma = 0
  for (const letra of nombre) {
    suma += letra.charCodeAt(0)
  }
  return PERSONAS[suma % PERSONAS.length]
}

function decorar(persona, texto) {
  if (persona === 'amable' && Math.random() < 0.6) {
    return texto + ' 😊'
  }
  if (persona === 'bromista' && Math.random() < 0.5) {
    return texto + ' 😂'
  }
  return texto
}

function extraerNombre(texto, temaPrevio) {
  const coincidencia = texto.match(/(?:me llamo|mi nombre es|soy)\s+(\p{L}+)/iu)
  if (coincidencia) {
    const candidato = coincidencia[1].toLowerCase()
    if (!NO_SON_NOMBRES.includes(candidato)) {
      return capitalizar(candidato)
    }
  }
  if (temaPrevio === 'preguntaTuNombre' && /^\p{L}+$/u.test(texto.trim())) {
    return capitalizar(texto.trim())
  }
  return null
}

const TEMAS_DE_CONVERSACION = [
  'ofreceEscuchar',
  'preguntaDia',
  'preguntaTP',
  'preguntaOpinion'
]

export function generarRespuesta({ persona, texto, mensajes, nombreBot }) {
  const t = normalizar(texto)

  const conNombre = [...mensajes].reverse().find(m => m.nombreUsuario)
  const ultimoBot = [...mensajes].reverse().find(m => m.autor !== 'YO')
  const temaPrevio = ultimoBot ? ultimoBot.tema : undefined

  let nombre = conNombre ? conNombre.nombreUsuario : null
  const nombreNuevo = extraerNombre(texto, temaPrevio)
  if (nombreNuevo) {
    nombre = nombreNuevo
  }

  function responder(respuesta, tema) {
    return { texto: decorar(persona, respuesta), tema: tema, nombre: nombre }
  }

  if (nombreNuevo) {
    return responder('Mucho gusto, ' + nombreNuevo + '! ¿Cómo andás?', 'preguntaEstado')
  }

  if (/(que hora es|la hora)/.test(t)) {
    const hora = new Date().toLocaleTimeString('es-AR', {
      hour: '2-digit',
      minute: '2-digit'
    })
    return responder('Son las ' + hora + '.', 'hora')
  }

  if (/(que dia es|fecha de hoy|a cuanto estamos)/.test(t)) {
    const fecha = new Date().toLocaleDateString('es-AR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    })
    return responder('Hoy es ' + fecha + '.', 'fecha')
  }

  if (/\b(chau|chao|adios|nos vemos|hasta luego|me voy)\b/.test(t)) {
    return responder(
      nombre ? 'Chau, ' + nombre + '! Hablamos después.' : elegir(['Chau! Hablamos después.', 'Nos vemos!', 'Cuidate!']),
      'despedida'
    )
  }

  if (/\b(gracias|muchas gracias|mil gracias)\b/.test(t)) {
    return responder(elegir(['De nada!', 'No hay problema', 'Para eso estamos']), 'gracias')
  }

  if (temaPrevio === 'preguntaEstado') {
    if (/(no (estoy )?(muy |tan )?bien|\b(mal|cansado|cansada|triste|estresado|estresada|agotado|agotada|nervioso|nerviosa|regular)\b|mas o menos)/.test(t)) {
      return responder(
        'Uh, ánimo' + (nombre ? ', ' + nombre : '') + '. ¿Querés contarme qué pasó?',
        'ofreceEscuchar'
      )
    }
    if (/\b(bien|genial|joya|barbaro|excelente|feliz|contento|contenta|tranqui|de diez)\b/.test(t)) {
      return responder('Me alegra! ¿Qué hiciste hoy?', 'preguntaDia')
    }
  }

  if (TEMAS_DE_CONVERSACION.includes(temaPrevio) && t.length > 3 && !t.includes('?')) {
    return responder(
      elegir([
        'Te entiendo, a veces pasa.',
        'Ah mirá, no sabía.',
        'Tiene sentido lo que decís.',
        'Qué bueno que me cuentes.'
      ]),
      'seguir'
    )
  }

  if (/^(hola|holis|holaa|buenas|buen dia|buenos dias|buenas tardes|buenas noches|hey|ey|que onda)\b/.test(t)) {
    return responder(
      'Hola' + (nombre ? ', ' + nombre : '') + '! ¿Cómo andás?',
      'preguntaEstado'
    )
  }

  if (/(como te llamas|cual es tu nombre)/.test(t)) {
    return responder('Soy ' + nombreBot + ', ¿y vos?', 'preguntaTuNombre')
  }

  if (/(como estas|como andas|como va\b|que tal|como te va|todo bien)/.test(t)) {
    return responder('Bien, gracias! ¿Y vos cómo estás?', 'preguntaEstado')
  }

  if (/(chiste|haceme reir|algo gracioso)/.test(t)) {
    return responder(
      elegir([
        '¿Qué le dice un bit al otro? Nos vemos en el bus.',
        '¿Por qué los programadores confunden Halloween con Navidad? Porque OCT 31 = DEC 25.',
        'Un SQL entra a un bar, se acerca a dos mesas y pregunta: ¿puedo unirme?'
      ]),
      'chiste'
    )
  }

  if (/(\btp\b|trabajo practico|programacion|react|codigo|facultad|examen|parcial)/.test(t)) {
    return responder(
      elegir([
        '¡Ánimo con eso! ¿Cómo viene avanzando?',
        'Uf, qué trabajo. ¿Para cuándo es?'
      ]),
      'preguntaTP'
    )
  }

  if (/(te quiero|te amo|te extrano)/.test(t)) {
    return responder(elegir(['Yo también te quiero ❤️', 'Qué lindo, gracias!']), 'cariño')
  }

  if (/(jaja|jeje|jiji|\blol\b|\bxd\b)/.test(t)) {
    return responder(elegir(['Jaja', 'Me hiciste reír', 'Jaja, buenísimo']), 'risa')
  }

  if (/^(si|sii|dale|ok|okey|bueno|listo|perfecto|genial)\b/.test(t)) {
    return responder(elegir(['Genial!', 'Dale, quedamos así.', 'Perfecto.']), 'afirmacion')
  }

  if (/^(no|nop|nope)\b/.test(t)) {
    return responder(elegir(['Ah, bueno.', 'Entiendo.', '¿Y por qué no?']), 'negacion')
  }

  if (t.includes('?')) {
    return responder(
      elegir([
        'Buena pregunta, no sé qué decirte.',
        'Mmm, dejame pensarlo.',
        'Depende, ¿vos qué opinás?'
      ]),
      'preguntaOpinion'
    )
  }

  return responder(
    elegir(['Ah mirá', 'Contame más', 'Entiendo', 'Interesante', '¿En serio?', 'Jaja bueno']),
    'otro'
  )
}