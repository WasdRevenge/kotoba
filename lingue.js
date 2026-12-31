// Lingue del sito: it (testi originali), en, es
const LINGUE = {it:"Italiano", en:"English", es:"Español"};
let LINGUA = "it";
try { const l = localStorage.getItem("kotoba-lingua"); if (l in LINGUE) LINGUA = l; } catch {}
const TESTI = {
 "en": {
  "Scegli i set": "Choose your sets",
  "Inizia il test ({0} parole)": "Start the test ({0} words)",
  " Audio disponibile prima di rispondere": " Audio available before answering",
  "Audio non disponibile su questo browser": "Audio not available in this browser",
  "Ascolta la pronuncia": "Listen to the pronunciation",
  "Domanda {0} di {1}": "Question {0} of {1}",
  "Avanti": "Next",
  "Aiuto: mostra il significato": "Help: show the meaning",
  "Esci": "Quit",
  "Risultato non salvato: controlla la connessione.": "Result not saved: check your connection.",
  "Test completato": "Test complete",
  "Esatte: {0}, sbagliate: {1}": "Correct: {0}, wrong: {1}",
  "Ripeti solo gli errori": "Retry only the mistakes",
  "Torna ai set": "Back to sets",
  "Chiave copiata": "Key copied",
  "Copia non riuscita: seleziona la chiave e copiala a mano.": "Copy failed: select the key and copy it manually.",
  "Copia la chiave": "Copy the key",
  "La tua chiave": "Your key",
  "Da salvare per effettuare la modifica della password.": "Save it: you need it to change your password.",
  "Ho capito": "Got it",
  "Server non raggiungibile. Riprova.": "Server unreachable. Try again.",
  "Carico i risultati...": "Loading results...",
  "Ciao {0}": "Hi {0}",
  "Esci dall'account": "Log out",
  "Impossibile caricare i risultati.": "Could not load the results.",
  "Risposte corrette: {0}%": "Correct answers: {0}%",
  "Nuovo test": "New test",
  "Non hai ancora completato nessun set.": "You haven't completed any set yet.",
  "Nome utente": "Username",
  "Password": "Password",
  "Crea account": "Create account",
  "Nome utente: da 3 a 20 caratteri, solo lettere, numeri e _.": "Username: 3 to 20 characters, only letters, numbers and _.",
  "La password deve avere almeno 8 caratteri.": "The password needs at least 8 characters.",
  "Questo nome utente non è consentito. Scegline un altro.": "This username is not allowed. Choose another.",
  "Accedi": "Log in",
  "Accesso non riuscito: controlla nome utente, password e connessione.": "Login failed: check username, password and connection.",
  "Account": "Account",
  "Password dimenticata?": "Forgot password?",
  "Password dimenticata": "Forgot password",
  "Chiave": "Key",
  "Nuova password": "New password",
  "Cambia password": "Change password",
  "Indietro": "Back",
  "Nome utente non valido.": "Invalid username.",
  "Password troppo corta.": "Password too short.",
  "Questo nome utente non è consentito.": "This username is not allowed.",
  "Nome utente già in uso.": "Username already taken.",
  "Account non creato. Riprova.": "Account not created. Try again.",
  "Nome utente o chiave non corretti.": "Wrong username or key.",
  "Password non modificata. Riprova.": "Password not changed. Try again.",
  "Richiesta non valida.": "Invalid request.",
  "Errore del server.": "Server error.",
  "Torna alla lista dei set": "Back to the set list"
 },
 "es": {
  "Scegli i set": "Elige los sets",
  "Inizia il test ({0} parole)": "Empezar el test ({0} palabras)",
  " Audio disponibile prima di rispondere": " Audio disponible antes de responder",
  "Audio non disponibile su questo browser": "Audio no disponible en este navegador",
  "Ascolta la pronuncia": "Escuchar la pronunciación",
  "Domanda {0} di {1}": "Pregunta {0} de {1}",
  "Avanti": "Siguiente",
  "Aiuto: mostra il significato": "Ayuda: mostrar el significado",
  "Esci": "Salir",
  "Risultato non salvato: controlla la connessione.": "Resultado no guardado: revisa la conexión.",
  "Test completato": "Test completado",
  "Esatte: {0}, sbagliate: {1}": "Aciertos: {0}, errores: {1}",
  "Ripeti solo gli errori": "Repetir solo los errores",
  "Torna ai set": "Volver a los sets",
  "Chiave copiata": "Clave copiada",
  "Copia non riuscita: seleziona la chiave e copiala a mano.": "No se pudo copiar: selecciona la clave y cópiala a mano.",
  "Copia la chiave": "Copiar la clave",
  "La tua chiave": "Tu clave",
  "Da salvare per effettuare la modifica della password.": "Guárdala: la necesitas para cambiar la contraseña.",
  "Ho capito": "Entendido",
  "Server non raggiungibile. Riprova.": "No se puede contactar con el servidor. Inténtalo de nuevo.",
  "Carico i risultati...": "Cargando resultados...",
  "Ciao {0}": "Hola, {0}",
  "Esci dall'account": "Cerrar sesión",
  "Impossibile caricare i risultati.": "No se pudieron cargar los resultados.",
  "Risposte corrette: {0}%": "Respuestas correctas: {0}%",
  "Nuovo test": "Nuevo test",
  "Non hai ancora completato nessun set.": "Todavía no has completado ningún set.",
  "Nome utente": "Nombre de usuario",
  "Password": "Contraseña",
  "Crea account": "Crear cuenta",
  "Nome utente: da 3 a 20 caratteri, solo lettere, numeri e _.": "Usuario: de 3 a 20 caracteres, solo letras, números y _.",
  "La password deve avere almeno 8 caratteri.": "La contraseña debe tener al menos 8 caracteres.",
  "Questo nome utente non è consentito. Scegline un altro.": "Este nombre de usuario no está permitido. Elige otro.",
  "Accedi": "Iniciar sesión",
  "Accesso non riuscito: controlla nome utente, password e connessione.": "No se pudo entrar: revisa usuario, contraseña y conexión.",
  "Account": "Cuenta",
  "Password dimenticata?": "¿Olvidaste la contraseña?",
  "Password dimenticata": "Contraseña olvidada",
  "Chiave": "Clave",
  "Nuova password": "Nueva contraseña",
  "Cambia password": "Cambiar contraseña",
  "Indietro": "Atrás",
  "Nome utente non valido.": "Nombre de usuario no válido.",
  "Password troppo corta.": "Contraseña demasiado corta.",
  "Questo nome utente non è consentito.": "Este nombre de usuario no está permitido.",
  "Nome utente già in uso.": "El nombre de usuario ya está en uso.",
  "Account non creato. Riprova.": "No se creó la cuenta. Inténtalo de nuevo.",
  "Nome utente o chiave non corretti.": "Usuario o clave incorrectos.",
  "Password non modificata. Riprova.": "No se cambió la contraseña. Inténtalo de nuevo.",
  "Richiesta non valida.": "Solicitud no válida.",
  "Errore del server.": "Error del servidor.",
  "Torna alla lista dei set": "Volver a la lista de sets"
 }
};
// nome del set: [nome en, significati en, nome es, significati es]
const PAROLE = {
 "Numeri": [
  "Numbers",
  "one|two|three|four|five|six|seven|eight|nine|ten|hundred|thousand|ten thousand",
  "Números",
  "uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|cien|mil|diez mil"
 ],
 "Calendario": [
  "Calendar",
  "today|tomorrow|yesterday|every day|this year|next year|Monday|Friday|Sunday|birthday",
  "Calendario",
  "hoy|mañana|ayer|todos los días|este año|el año que viene|lunes|viernes|domingo|cumpleaños"
 ],
 "Ora e momenti": [
  "Time of day",
  "morning|noon|night|now|a.m.|p.m.|time|every morning|this evening|half past",
  "Hora y momentos",
  "mañana|mediodía|noche|ahora|antes del mediodía|tarde|tiempo|cada mañana|esta noche|y media"
 ],
 "Colori": [
  "Colours",
  "red|blue|white|black|yellow|green|brown|colour|silver|gold",
  "Colores",
  "rojo|azul|blanco|negro|amarillo|verde|marrón|color|plateado|dorado"
 ],
 "Famiglia": [
  "Family",
  "family|my father|my mother|older brother|older sister|younger brother|younger sister|parents|child|siblings",
  "Familia",
  "familia|mi padre|mi madre|hermano mayor|hermana mayor|hermano menor|hermana menor|padres|niño|hermanos"
 ],
 "Persone": [
  "People",
  "person|man|woman|friend|teacher|student|doctor|office worker|adult|name",
  "Personas",
  "persona|hombre|mujer|amigo|profesor|estudiante|médico|empleado|adulto|nombre"
 ],
 "Corpo": [
  "Body",
  "head|face|eye|ear|nose|mouth|hand|foot or leg|tooth|body",
  "Cuerpo",
  "cabeza|cara|ojo|oreja|nariz|boca|mano|pie o pierna|diente|cuerpo"
 ],
 "Casa": [
  "Home",
  "house|room|kitchen|entrance hall|window|desk|chair|garden|bath|bookshelf",
  "Casa",
  "casa|habitación|cocina|entrada|ventana|escritorio|silla|jardín|baño|estantería"
 ],
 "Cibo e bevande": [
  "Food and drink",
  "water|tea|milk|rice or meal|meat|fish|egg|vegetables|fruit|cooking or dish",
  "Comida y bebida",
  "agua|té|leche|arroz o comida|carne|pescado|huevo|verdura|fruta|cocina o plato"
 ],
 "Scuola": [
  "School",
  "school|classroom|book|dictionary|homework|exam|study|paper|kanji|question",
  "Escuela",
  "escuela|aula|libro|diccionario|deberes|examen|estudio|papel|kanji|pregunta"
 ],
 "Luoghi": [
  "Places",
  "station|hospital|bank|library|park|shop|post office|cinema|cafeteria|police box",
  "Lugares",
  "estación|hospital|banco|biblioteca|parque|tienda|correos|cine|comedor|puesto de policía"
 ],
 "Trasporti": [
  "Transport",
  "train|car|bicycle|subway|airplane|ship|ticket|road|airport|automobile",
  "Transportes",
  "tren|coche|bicicleta|metro|avión|barco|billete|camino|aeropuerto|automóvil"
 ],
 "Natura e stagioni": [
  "Nature and seasons",
  "spring|summer|autumn|winter|rain|snow|wind|sky|mountain|sea",
  "Naturaleza y estaciones",
  "primavera|verano|otoño|invierno|lluvia|nieve|viento|cielo|montaña|mar"
 ],
 "Verbi": [
  "Verbs",
  "to go|to come|to eat|to drink|to see|to listen|to read|to write|to speak|to buy",
  "Verbos",
  "ir|venir|comer|beber|ver|escuchar|leer|escribir|hablar|comprar"
 ],
 "Aggettivi": [
  "Adjectives",
  "big|small|new|old|tall or expensive|cheap|hot|cold|long|short",
  "Adjetivos",
  "grande|pequeño|nuevo|viejo|alto o caro|barato|caluroso|frío|largo|corto"
 ]
};
const T = (testo, ...v) => (TESTI[LINGUA]?.[testo] ?? testo).replace(/\{(\d)\}/g, (_, i) => v[i]);
const colonna = {en:0, es:2}[LINGUA];
const nomeSet = n => colonna === undefined ? n : PAROLE[n]?.[colonna] ?? n;

function menuLingua() {
  const bandiera = l => Object.assign(document.createElement("img"), {src:`img/bandiere/${l}.svg`, alt:""});
  const menu = document.getElementById("lingua"), titolo = menu.querySelector("summary"), elenco = document.createElement("div");
  titolo.append(bandiera(LINGUA));
  titolo.ariaLabel = "Lingua / Language / Idioma: " + LINGUE[LINGUA];
  for (const [l, nome] of Object.entries(LINGUE)) {
    const b = document.createElement("button");
    b.type = "button";
    b.append(bandiera(l), " " + nome);
    b.onclick = () => { try { localStorage.setItem("kotoba-lingua", l); } catch {} location.reload(); };
    elenco.append(b);
  }
  menu.append(elenco);
  document.documentElement.lang = LINGUA;
  document.getElementById("navAccount").textContent = T("Account");
  document.getElementById("navHome").ariaLabel = T("Torna alla lista dei set");
}
