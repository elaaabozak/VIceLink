// Same 56-bit permutation as PublicAccount in server.cpp. Keep IDs as strings.
function publicAccount(id){
 return String(100000000000000000n+BigInt.asUintN(56,BigInt(id)*6364136223846793005n+1442695040888963407n))
}
'use strict';
const $=id=>document.getElementById(id);
const paths={date:'M4 5H20V21H4ZM4 10H20M8 2V7M16 2V7M8 14h.01M12 14h.01M16 14h.01',smile:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M7.5 14Q12 19 16.5 14M8.5 9h.01M15.5 9h.01',sticker:'M4 4H20V14L14 20H4ZM14 20V14H20M8 10h.01M13 10h.01M8 13Q10.500 15 13 13',server:'M3 4H21V10H3ZM3 14H21V20H3ZM6 7H8M6 17H8',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',people:'M3 21v-2a6 6 0 0 1 12 0v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4q6 3 0 7M17 14q5 1 4 7',menu:'M3 6H21M3 12H21M3 18H21',send:'M2 3L22 12 2 21 6 12ZM6 12H21',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',hash:'M10 3L6 21M18 3L14 21M4 9H21M3 15H20',volume:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18',lock:'M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10',mic:'M9 5a3 3 0 1 1 6 0v7a3 3 0 1 1-6 0ZM5 11a7 7 0 0 0 14 0M12 18V22',off:'M3 3L21 21M5 11Q5 19 12 19M12 19V22M10 6Q12 0 15 6V10',leave:'M3 16Q12 8 21 16L23 12Q12 2 1 12Z',edit:'M4 16L16 4 20 8 8 20 3 21ZM14 6L18 10',remove:'M4 6H20M9 6V3H15V6M6 6L7 21H17L18 6',link:'M14 4H20V10M20 4L10 14M10 5H4V20H19V14'};
function icon(key,svg=document.createElementNS('http://www.w3.org/2000/svg','svg')){
  svg.setAttribute('viewBox','0 0 24 24');
  svg.innerHTML='<path d="'+paths[key]+'"/>';return svg;
}
document.querySelectorAll('[data-i]').forEach(x=>icon(x.dataset.i,x));
const en={
 'Profil':'Profile',
 'Stockage saturé':'Storage full','Image refusée':'Image rejected',
 'Rôles':'Roles','Membres':'Members','Banni':'Banned','Modérer les messages':'Moderate messages','Tout le monde':'Everyone','Lire ou voir':'Read or view','Écrire ou rejoindre':'Write or join','Catégorie':'Category','Texte 0 · Vocal 2–16':'Text 0 · Voice 2–16','Créer un salon':'Create channel','Créer un rôle':'Create role','Les administrateurs gardent tous les accès.':'Administrators retain full access.',
 'Changer de mot de passe':'Change password','Mot de passe actuel':'Current password','Nouveau mot de passe':'New password','12 à 128 caractères. Tu devras te reconnecter sur tous tes appareils.':'12 to 128 characters. You will need to sign in again on all your devices.',
 'Pseudo ou adresse e-mail':'Username or email','Adresse e-mail':'Email address','Adresse privée, utilisée pour la connexion.':'Private address, used for sign-in.',
 'Mes serveurs':'My servers','Salons':'Channels','En ligne':'Online','Salons vocaux':'Voice rooms','Plus anciens':'Older messages',
 'Connexion':'Sign in','Créer un compte':'Create account','Pseudo':'Username','Mot de passe':'Password',
 'Déconnexion':'Sign out','Retour':'Back','Rechercher':'Search channels','Compte privé':'Private account',
 'Nouveau serveur':'New server','Nom':'Name','Mode':'Mode','Places':'Slots','Enregistrer':'Save','Modifier':'Edit','Supprimer':'Delete','Générer une clé':'Generate key','Renouveler':'Rotate key','Révoquer':'Revoke','Copier':'Copy','Clé copiée':'Key copied',
 'En direct':'Live','Reconnexion…':'Reconnecting…','Parler à la communauté':'Chat with the community','Commence la discussion.':'Start the conversation.',
 'Lecture seule':'Read only','Rejoindre le vocal':'Join voice','Quitter':'Leave','Micro':'Microphone','Son':'Sound','Écrire dans':'Message',
 'Rejoindre VIceLink':'Join VIceLink','Réservé aux membres autorisés':'Restricted to authorized members','Annuler':'Cancel','Confirmer ?':'Confirm?',
 'Bienvenue sur VIceLink':'Welcome to VIceLink','Échange avec les joueurs et les créateurs de VIceLink.':'Meet VIceLink players and creators.',
 'Télécharger':'Download','Règles':'Rules','Respecte les autres. Aucun spam, harcèlement ou partage de données privées.':'Respect others. No spam, harassment or sharing private data.',
 '3 à 24 caractères (A-Z, 0-9, . - _). Mot de passe de 12 à 128 caractères.':'3–24 characters (A-Z, 0-9, . - _). Use a 12–128 character password.',
 'Les clés sont privées. Disponible sur les serveurs compatibles à la prochaine release. La 1.0 actuelle reste autonome.':'Keys are private. Supported by the next dedicated server release. Current 1.0 servers still run independently.',
 'Copie cette ligne dans server.cfg et redémarre le serveur compatible. La clé ne sera plus affichée.':'Copy this line into server.cfg and restart your compatible server. The key is shown only once.',
 'Clé active':'Active key','Sans clé':'No key','Accès refusé':'Access denied','Identifiants incorrects ou session expirée':'Invalid credentials or expired session','Action impossible ou nom déjà pris':'Action unavailable or name taken','Réessaie dans un instant':'Try again shortly','Vérifie les champs':'Check your input','Service indisponible':'Service unavailable',
 'Le vocal utilise le micro et une connexion directe entre participants.':'Voice uses your microphone and a direct connection between participants.',
 'Autorise le microphone sur HTTPS.':'Allow microphone access over HTTPS.','Connexion audio impossible.':'Audio connection failed.',
 'Activer le son':'Enable audio','Sélectionne un salon vocal.':'Select a voice room.','Aucun membre connecté':'Nobody online','Copier le lien':'Copy link','Lien copié':'Link copied',
 'Messages publics. Ne partage jamais de clé.':'Public messages. Never share keys.','Aucun résultat':'No results','Modifier le message':'Edit message',
 'Envoyer':'Send','Aucun serveur enregistré':'No saved servers','Enregistrer le serveur':'Save server','Changer de salon':'Switch room',
 'La clé précédente cessera de fonctionner au prochain démarrage. Continuer ?':'The previous key will stop working on the next startup. Continue?',
 'Le nom, le mode, la description et les places seront appliqués au démarrage.':'Name, mode, description and slots will apply on startup.'
};
Object.assign(en,{"Serveurs":"Servers","Chargement…":"Loading…","Langue":"Language","Fermer":"Close","Parle":"Speaking","Administration":"Administration","Description":"Description","Message":"Message","Bio":"Bio","Community":"Community","Resources":"Resources","Story Mode":"Story Mode","Voice":"Voice","Archives":"Archives","Developer":"Developer","Supporter":"Supporter","Moderator":"Moderator","Member":"Member","International":"International","Admin":"Admin","report-bug":"Report a bug","devblog":"Devblog","Private":"Private","Code":"Code","Emoji":"Emoji"});
const translations={"Serveurs":["Server","Servidores","Server","Серверы"],"Chargement…":["Wird geladen…","Cargando…","Caricamento…","Загрузка…"],"Micro":["Mikro","Micrófono","Microfono","Микрофон"],"Profil":["Profil","Perfil","Profilo","Профиль"],"Stockage saturé":["Speicher voll","Almacenamiento lleno","Spazio esaurito","Хранилище заполнено"],"Image refusée":["Bild abgelehnt","Imagen rechazada","Immagine rifiutata","Изображение отклонено"],"Rôles":["Rollen","Roles","Ruoli","Роли"],"Membres":["Mitglieder","Miembros","Membri","Участники"],"Banni":["Gesperrt","Expulsado permanentemente","Bannato","Заблокирован"],"Modérer les messages":["Nachrichten moderieren","Moderar mensajes","Modera messaggi","Модерация сообщений"],"Tout le monde":["Alle","Todos","Tutti","Все"],"Lire ou voir":["Lesen oder ansehen","Leer o ver","Leggere o vedere","Чтение и просмотр"],"Écrire ou rejoindre":["Schreiben oder beitreten","Escribir o unirse","Scrivere o partecipare","Отправка и подключение"],"Catégorie":["Kategorie","Categoría","Categoria","Категория"],"Texte 0 · Vocal 2–16":["Text 0 · Sprache 2–16","Texto 0 · Voz 2–16","Testo 0 · Voce 2–16","Текст 0 · Голос 2–16"],"Créer un salon":["Kanal erstellen","Crear canal","Crea canale","Создать канал"],"Créer un rôle":["Rolle erstellen","Crear rol","Crea ruolo","Создать роль"],"Les administrateurs gardent tous les accès.":["Admins behalten vollen Zugriff.","Los administradores mantienen el acceso completo.","Gli amministratori mantengono tutti gli accessi.","Администраторы сохраняют полный доступ."],"Changer de mot de passe":["Passwort ändern","Cambiar contraseña","Cambia password","Сменить пароль"],"Mot de passe actuel":["Aktuelles Passwort","Contraseña actual","Password attuale","Текущий пароль"],"Nouveau mot de passe":["Neues Passwort","Nueva contraseña","Nuova password","Новый пароль"],"12 à 128 caractères. Tu devras te reconnecter sur tous tes appareils.":["12 bis 128 Zeichen. Melde dich anschließend auf allen Geräten neu an.","De 12 a 128 caracteres. Tendrás que volver a iniciar sesión en todos tus dispositivos.","Da 12 a 128 caratteri. Dovrai accedere di nuovo su tutti i dispositivi.","От 12 до 128 символов. Потребуется повторный вход на всех устройствах."],"Pseudo ou adresse e-mail":["Benutzername oder E-Mail","Usuario o correo electrónico","Nome utente o email","Имя или эл. почта"],"Adresse e-mail":["E-Mail-Adresse","Correo electrónico","Indirizzo email","Электронная почта"],"Adresse privée, utilisée pour la connexion.":["Private Adresse zur Anmeldung.","Dirección privada para iniciar sesión.","Indirizzo privato per accedere.","Приватный адрес для входа."],"Mes serveurs":["Meine Server","Mis servidores","I miei server","Мои серверы"],"Salons":["Kanäle","Canales","Canali","Каналы"],"En ligne":["Online","En línea","Online","В сети"],"Salons vocaux":["Sprachkanäle","Canales de voz","Canali vocali","Голосовые каналы"],"Plus anciens":["Ältere Nachrichten","Mensajes anteriores","Messaggi precedenti","Ранние сообщения"],"Connexion":["Anmelden","Iniciar sesión","Accedi","Войти"],"Créer un compte":["Konto erstellen","Crear cuenta","Crea account","Создать аккаунт"],"Pseudo":["Benutzername","Usuario","Nome utente","Имя пользователя"],"Mot de passe":["Passwort","Contraseña","Password","Пароль"],"Déconnexion":["Abmelden","Cerrar sesión","Esci","Выйти"],"Retour":["Zurück","Volver","Indietro","Назад"],"Rechercher":["Kanäle suchen","Buscar canales","Cerca canali","Поиск каналов"],"Compte privé":["Privates Konto","Cuenta privada","Account privato","Личный аккаунт"],"Nouveau serveur":["Neuer Server","Nuevo servidor","Nuovo server","Новый сервер"],"Nom":["Name","Nombre","Nome","Название"],"Mode":["Modus","Modo","Modalità","Режим"],"Places":["Plätze","Plazas","Posti","Места"],"Enregistrer":["Speichern","Guardar","Salva","Сохранить"],"Modifier":["Bearbeiten","Editar","Modifica","Изменить"],"Supprimer":["Löschen","Eliminar","Elimina","Удалить"],"Générer une clé":["Schlüssel generieren","Generar clave","Genera chiave","Создать ключ"],"Renouveler":["Schlüssel erneuern","Renovar clave","Rinnova chiave","Заменить ключ"],"Révoquer":["Widerrufen","Revocar","Revoca","Отозвать"],"Copier":["Kopieren","Copiar","Copia","Копировать"],"Clé copiée":["Schlüssel kopiert","Clave copiada","Chiave copiata","Ключ скопирован"],"En direct":["Verbunden","En directo","In diretta","Подключено"],"Reconnexion…":["Verbinde erneut…","Reconectando…","Riconnessione…","Переподключение…"],"Parler à la communauté":["Mit der Community chatten","Hablar con la comunidad","Parla con la community","Общение с сообществом"],"Commence la discussion.":["Beginne die Unterhaltung.","Inicia la conversación.","Inizia la conversazione.","Начните беседу."],"Lecture seule":["Nur lesen","Solo lectura","Sola lettura","Только чтение"],"Rejoindre le vocal":["Sprachkanal beitreten","Unirse al canal de voz","Entra nel vocale","Войти в голосовой канал"],"Quitter":["Verlassen","Salir","Lascia","Покинуть"],"Micro":["Mikro","Micro","Microfono","Микрофон"],"Son":["Ton","Sonido","Audio","Звук"],"Écrire dans":["Nachricht an","Escribir en","Scrivi in","Написать в"],"Rejoindre VIceLink":["VIceLink beitreten","Unirse a VIceLink","Entra in VIceLink","Присоединиться к VIceLink"],"Réservé aux membres autorisés":["Nur für berechtigte Mitglieder","Solo para miembros autorizados","Solo per membri autorizzati","Только для участников с доступом"],"Annuler":["Abbrechen","Cancelar","Annulla","Отмена"],"Confirmer ?":["Bestätigen?","¿Confirmar?","Confermi?","Подтвердить?"],"Bienvenue sur VIceLink":["Willkommen bei VIceLink","Te damos la bienvenida a VIceLink","Benvenuto su VIceLink","Добро пожаловать в VIceLink"],"Échange avec les joueurs et les créateurs de VIceLink.":["Tausch dich mit Spielern und Entwicklern von VIceLink aus.","Conoce a los jugadores y creadores de VIceLink.","Parla con giocatori e creatori di VIceLink.","Общайтесь с игроками и создателями VIceLink."],"Télécharger":["Herunterladen","Descargar","Scarica","Скачать"],"Règles":["Regeln","Reglas","Regole","Правила"],"Respecte les autres. Aucun spam, harcèlement ou partage de données privées.":["Respektiere andere. Kein Spam, keine Belästigung, keine privaten Daten.","Respeta a los demás. No envíes spam, acoses ni compartas datos privados.","Rispetta gli altri. Niente spam, molestie o dati privati.","Уважайте других. Запрещены спам, травля и публикация личных данных."],"3 à 24 caractères (A-Z, 0-9, . - _). Mot de passe de 12 à 128 caractères.":["3–24 Zeichen (A-Z, 0-9, . - _). Passwort mit 12–128 Zeichen.","De 3 a 24 caracteres (A-Z, 0-9, . - _). Contraseña de 12 a 128 caracteres.","3–24 caratteri (A-Z, 0-9, . - _). Password di 12–128 caratteri.","3–24 символа (A-Z, 0-9, . - _). Пароль от 12 до 128 символов."],"Les clés sont privées. Disponible sur les serveurs compatibles à la prochaine release. La 1.0 actuelle reste autonome.":["Schlüssel sind privat. Ab der nächsten Serverversion verfügbar. Version 1.0 bleibt unabhängig.","Las claves son privadas. Se admitirán en la próxima versión del servidor. La 1.0 sigue siendo independiente.","Le chiavi sono private. Disponibili dalla prossima versione del server. La 1.0 resta autonoma.","Ключи конфиденциальны. Поддержка появится в следующей версии сервера. Версия 1.0 останется автономной."],"Copie cette ligne dans server.cfg et redémarre le serveur compatible. La clé ne sera plus affichée.":["Kopiere diese Zeile in server.cfg und starte den kompatiblen Server neu. Der Schlüssel wird nur einmal angezeigt.","Copia esta línea en server.cfg y reinicia el servidor compatible. La clave solo se muestra una vez.","Copia questa riga in server.cfg e riavvia il server compatibile. La chiave viene mostrata una sola volta.","Скопируйте строку в server.cfg и перезапустите совместимый сервер. Ключ показывается один раз."],"Clé active":["Aktiver Schlüssel","Clave activa","Chiave attiva","Активный ключ"],"Sans clé":["Kein Schlüssel","Sin clave","Nessuna chiave","Без ключа"],"Accès refusé":["Zugriff verweigert","Acceso denegado","Accesso negato","Доступ запрещён"],"Identifiants incorrects ou session expirée":["Falsche Anmeldedaten oder Sitzung abgelaufen","Datos incorrectos o sesión caducada","Credenziali errate o sessione scaduta","Неверные данные или сеанс истёк"],"Action impossible ou nom déjà pris":["Aktion nicht möglich oder Name vergeben","Acción no disponible o nombre en uso","Azione non disponibile o nome già in uso","Действие недоступно или имя занято"],"Réessaie dans un instant":["Versuche es gleich erneut","Inténtalo en un momento","Riprova tra poco","Попробуйте чуть позже"],"Vérifie les champs":["Eingaben prüfen","Revisa los campos","Controlla i campi","Проверьте данные"],"Service indisponible":["Dienst nicht verfügbar","Servicio no disponible","Servizio non disponibile","Сервис недоступен"],"Le vocal utilise le micro et une connexion directe entre participants.":["Sprachchat nutzt dein Mikrofon und eine direkte Verbindung zwischen Teilnehmern.","El chat de voz usa el micrófono y una conexión directa entre participantes.","La chat vocale usa il microfono e una connessione diretta tra i partecipanti.","Голосовой чат использует микрофон и прямое соединение между участниками."],"Autorise le microphone sur HTTPS.":["Erlaube den Mikrofonzugriff über HTTPS.","Permite el acceso al micrófono por HTTPS.","Consenti il microfono su HTTPS.","Разрешите доступ к микрофону по HTTPS."],"Connexion audio impossible.":["Audioverbindung fehlgeschlagen.","Error de conexión de audio.","Connessione audio non riuscita.","Не удалось подключить звук."],"Activer le son":["Ton aktivieren","Activar sonido","Attiva audio","Включить звук"],"Sélectionne un salon vocal.":["Wähle einen Sprachkanal.","Selecciona un canal de voz.","Seleziona un canale vocale.","Выберите голосовой канал."],"Aucun membre connecté":["Niemand online","Nadie en línea","Nessuno online","Никого в сети"],"Copier le lien":["Link kopieren","Copiar enlace","Copia link","Скопировать ссылку"],"Lien copié":["Link kopiert","Enlace copiado","Link copiato","Ссылка скопирована"],"Messages publics. Ne partage jamais de clé.":["Öffentliche Nachrichten. Teile niemals Schlüssel.","Mensajes públicos. Nunca compartas claves.","Messaggi pubblici. Non condividere mai chiavi.","Сообщения видны всем. Не делитесь ключами."],"Aucun résultat":["Keine Ergebnisse","Sin resultados","Nessun risultato","Нет результатов"],"Modifier le message":["Nachricht bearbeiten","Editar mensaje","Modifica messaggio","Изменить сообщение"],"Envoyer":["Senden","Enviar","Invia","Отправить"],"Aucun serveur enregistré":["Keine gespeicherten Server","No hay servidores guardados","Nessun server salvato","Нет сохранённых серверов"],"Enregistrer le serveur":["Server speichern","Guardar servidor","Salva server","Сохранить сервер"],"Changer de salon":["Kanal wechseln","Cambiar de canal","Cambia canale","Сменить канал"],"La clé précédente cessera de fonctionner au prochain démarrage. Continuer ?":["Der bisherige Schlüssel wird beim nächsten Start ungültig. Fortfahren?","La clave anterior dejará de funcionar al reiniciar. ¿Continuar?","La chiave precedente non funzionerà al prossimo avvio. Continuare?","Старый ключ перестанет работать при следующем запуске. Продолжить?"],"Le nom, le mode, la description et les places seront appliqués au démarrage.":["Name, Modus, Beschreibung und Plätze gelten ab dem nächsten Start.","El nombre, modo, descripción y plazas se aplicarán al iniciar.","Nome, modalità, descrizione e posti verranno applicati all’avvio.","Название, режим, описание и места применятся при запуске."],"Mon profil":["Mein Profil","Mi perfil","Il mio profilo","Мой профиль"],"Image invalide ou trop grande":["Bild ungültig oder zu groß","Imagen no válida o demasiado grande","Immagine non valida o troppo grande","Неверное или слишком большое изображение"],"Changer la photo":["Foto ändern","Cambiar foto","Cambia foto","Изменить фото"],"Retirer la photo":["Foto entfernen","Quitar foto","Rimuovi foto","Удалить фото"],"écrit":["Text","texto","testo","текст"],"vocal":["Sprache","voz","voce","голос"],"Réactiver":["Freigeben","Reactivar","Riattiva","Разрешить"],"Couper":["Stummschalten","Silenciar","Silenzia","Отключить"],"Expulser":["Rauswerfen","Expulsar","Espelli","Исключить"],"Bannir":["Sperren","Bloquear","Banna","Заблокировать"],"Image jointe":["Anhang","Imagen adjunta","Immagine allegata","Вложение"],"Joindre une image":["Bild anhängen","Adjuntar imagen","Allega immagine","Прикрепить изображение"],"Joindre un GIF":["GIF anhängen","Adjuntar GIF","Allega GIF","Прикрепить GIF"],"Gras":["Fett","Negrita","Grassetto","Жирный"],"Italique":["Kursiv","Cursiva","Corsivo","Курсив"],"Souligné":["Unterstrichen","Subrayado","Sottolineato","Подчёркнутый"],"Barré":["Durchgestrichen","Tachado","Barrato","Зачёркнутый"],"Bloc de code":["Codeblock","Bloque de código","Blocco di codice","Блок кода"],"Balises autorisées sans attributs. Pour montrer le code, utilise { }.":["Erlaubte Tags ohne Attribute. Benutze { } für Quellcode.","Etiquetas permitidas sin atributos. Usa { } para mostrar código.","Tag consentiti senza attributi. Usa { } per mostrare il codice.","Разрешены теги без атрибутов. Для кода используйте { }."],"Vocal coupé par la modération":["Sprachchat von der Moderation gesperrt","Voz silenciada por moderación","Voce disattivata dalla moderazione","Голос отключён модератором"],"Langue":["Sprache","Idioma","Lingua","Язык"],"Fermer":["Schließen","Cerrar","Chiudi","Закрыть"],"Parle":["Spricht","Hablando","Sta parlando","Говорит"],"Administration":["Verwaltung","Administración","Amministrazione","Управление"],"Description":["Beschreibung","Descripción","Descrizione","Описание"],"Message":["Nachricht","Mensaje","Messaggio","Сообщение"],"Bio":["Über mich","Biografía","Biografia","О себе"],"Community":["Community","Comunidad","Comunità","Сообщество"],"Resources":["Ressourcen","Recursos","Risorse","Ресурсы"],"Story Mode":["Story-Modus","Modo historia","Modalità storia","Сюжетный режим"],"Voice":["Sprachchat","Voz","Voce","Голос"],"Archives":["Archiv","Archivo","Archivio","Архив"],"Developer":["Entwickler","Desarrollador","Sviluppatore","Разработчик"],"Supporter":["Unterstützer","Colaborador","Sostenitore","Спонсор"],"Moderator":["Moderator","Moderador","Moderatore","Модератор"],"Member":["Mitglied","Miembro","Membro","Участник"],"International":["International","Internacional","Internazionale","Международные"],"Admin":["Admin","Admin","Admin","Админ"],"report-bug":["Fehler melden","Informar de un error","Segnala errore","Сообщить об ошибке"],"devblog":["Entwicklerblog","Blog de desarrollo","Diario di sviluppo","Блог разработки"],"Private":["Privat","Privado","Privato","Приватный"],"Code":["Code","Código","Codice","Код"],"Emoji":["Emoji","Emoji","Emoji","Эмодзи"]};
const locales={fr:'Français',en:'English',de:'Deutsch',es:'Español',it:'Italiano',ru:'Русский'};
let locale=[localStorage.getItem('vimp-language'),localStorage.getItem('visocial-lang'),navigator.language.slice(0,2),'en'].find(k=>Object.hasOwn(locales,k));
function t(s){
 if(locale==='fr')return ({Member:'Membre',Moderator:'Modérateur',Developer:'Développeur',Community:'Communauté',Resources:'Ressources','Story Mode':'Mode histoire',Voice:'Vocal',Private:'Privé','report-bug':'Signaler un bug',devblog:'Devblog'})[s]||s;
 if(locale==='en')return Object.hasOwn(en,s)?en[s]:s;
 return translations[s]?.[Object.keys(locales).indexOf(locale)-2]||s
}
function flag(code){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 30 20');svg.setAttribute('aria-hidden','true');
 const colors={fr:['#143b94','white','#ec3343'],it:['#00965f','white','#cf283b'],de:['black','#dd001b','#ffca05'],ru:['white','#1348ae','#db2939'],es:['#bf142d','#ffcd18','#bf142d']};
 if(code==='en')svg.innerHTML='<rect width="30" height="20" fill="#163371"/><path stroke="white" stroke-width="4" d="M0 0L30 20M0 20L30 0"/><path stroke="#d92444" stroke-width="1.7" d="M0 0L30 20M0 20L30 0"/><path stroke="white" stroke-width="7" d="M15 0V20M0 10H30"/><path stroke="#d92444" stroke-width="4" d="M15 0V20M0 10H30"/>';
 else colors[code].forEach((fill,i)=>{
   const r=document.createElementNS(svg.namespaceURI,'rect'),vertical=['fr','it'].includes(code);
   r.setAttribute('fill',fill);r.setAttribute('width',30);r.setAttribute('height',20);
   r.setAttribute(vertical?'x':'y',vertical?10*i:code==='es'?[0,5,15][i]:20*i/3);svg.append(r)
 });
 return svg
}
let alertsEnabled=localStorage.getItem('vi-alerts')!=='off',alertAudio;
function showAlerts(){
 const button=$('alerts');
 const label=({fr:'Notifications sonores',en:'Notification sounds',es:'Sonidos de notificación',de:'Benachrichtigungstöne',it:'Suoni di notifica',ru:'Звуки уведомлений'})[locale];
 button.title=label;button.setAttribute('aria-label',label);
 button.setAttribute('aria-pressed',String(alertsEnabled));
 const bell=icon('volume');
 bell.firstChild.setAttribute('d','M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 20q2 3 4 0'+(alertsEnabled?'':'M2 2l20 20'));
 button.replaceChildren(bell)
}
function enableAlertAudio(){
 if(!alertsEnabled||alertAudio?.state==='running')return;
 try{alertAudio??=new AudioContext();alertAudio.resume().catch(()=>{})}catch{}
}
for(const event of ['pointerdown','keydown'])document.addEventListener(event,enableAlertAudio,true);
$('alerts').onclick=()=>{
 alertsEnabled=!alertsEnabled;localStorage.setItem('vi-alerts',alertsEnabled?'on':'off');
 showAlerts();enableAlertAudio()
};
function localize(){
 showAlerts();
 document.documentElement.lang=locale;
 $('lang').replaceChildren(flag(locale));$('lang').title=t('Langue');$('lang').setAttribute('aria-label',t('Langue'));
 $('inbox').title=dmTitle();$('inbox').setAttribute('aria-label',dmTitle());
 $('admin').title=t('Administration');$('members').title=t('Membres');
 $('closeDialog').setAttribute('aria-label',t('Fermer'));
 $('compose').querySelector('textarea').setAttribute('aria-label',t('Message'));
 $('inbox').querySelector('span').textContent=words('Messages','Messages','Nachrichten','Mensajes','Messaggi','Сообщения');
 const nav=[words('Accueil','Home','Start','Inicio','Home','Главная'),words('Serveurs','Servers','Server','Servidores','Server','Серверы'),words('Projet','Project','Projekt','Proyecto','Progetto','Проект'),words('Télécharger','Download','Download','Descargar','Scarica','Скачать')];
 $('app-link').textContent=words('Application VIceLink pour Windows ↓','VIceLink app for Windows ↓','VIceLink-App für Windows ↓','Aplicación VIceLink para Windows ↓','App VIceLink per Windows ↓','Приложение VIceLink для Windows ↓');
 $('app-link').hidden=!/Windows/.test(navigator.userAgent);
 $('legal').textContent=words('Mentions légales et confidentialité','Legal notice and privacy','Impressum und Datenschutz','Aviso legal y privacidad','Note legali e privacy','Правовая информация и конфиденциальность');
 document.querySelectorAll('[data-n]').forEach(n=>n.textContent=nav[n.dataset.n]);
 document.querySelectorAll('[data-t]').forEach(n=>n.textContent=t(n.dataset.t));
 $('filter').placeholder=t('Rechercher');

 $('menu').title=t('Salons');$('options').title=words('Options','Settings','Einstellungen','Opciones','Opzioni','Настройки');$('options').setAttribute('aria-label',$('options').title);$('options').replaceChildren(icon('gear'));
 $('compose').querySelector('[type=submit]').title=t('Envoyer');
}

function setLocale(code){
 locale=code;localStorage.setItem('vimp-language',code);try{tellKeys()}catch{}
 localStorage.removeItem('visocial-lang');localize();buildTools();
 if(!state)return;
 paintAccount();
 if(state.user)$('status').textContent=t(peer?'En direct':'Reconnexion…');
 route(true);presence(state);controls()
}
$('lang').onclick=()=>{
 const grid=el('div','','locale-list');
 for(const [code,name] of Object.entries(locales)){
   const option=button('',()=>{$('modal').close();setLocale(code)},code===locale?'primary':'');
   option.lang=code;option.dataset.locale=code;option.append(flag(code),name);grid.append(option)
 }
 show('Langue',grid)
};
let emojiList;
// The emojis and the GIFs one keeps (30/12/2026, suggested by Diphool): on the account, the same on all its devices.
const favs=()=>({emoji:[],gif:[],...state.user?.favs}),favWord=()=>words('Favoris','Favourites','Favoriten','Favoritos','Preferiti','Избранное');
async function favTurn(kind,value){
 const old=state.user.favs,now=favs(),on=!now[kind].includes(value),most=kind==='gif'?200:100;
 if(on&&now[kind].length>=most){notify(words('La liste des favoris est pleine.','The list of favourites is full.','Die Favoritenliste ist voll.','La lista de favoritos está llena.','L’elenco dei preferiti è pieno.','Список избранного заполнен.'));return false}
 state.user.favs={...now,[kind]:on?[value,...now[kind]]:now[kind].filter(x=>x!==value)};
 try{await api('favs',{favs:state.user.favs})}catch(e){state.user.favs=old;notify(e.message);return !on}
 return on
}
// The star on a GIF.
function favStar(id,after){
 const b=button('',async e=>{e.stopPropagation();draw(!favs().gif.includes(id));draw(await favTurn('gif',id));after?.()},'fav-star'),draw=on=>{b.setAttribute('aria-pressed',String(on));b.title=on?words('Retirer des favoris','Remove from favourites','Aus Favoriten entfernen','Quitar de favoritos','Rimuovi dai preferiti','Убрать из избранного'):words('Ajouter aux favoris','Add to favourites','Zu Favoriten hinzufügen','Añadir a favoritos','Aggiungi ai preferiti','Добавить в избранное');b.setAttribute('aria-label',b.title)};
 b.append(icon('star'));draw(favs().gif.includes(id));return b
}
// The emoji window: one section a family with its tab, the last ones used first, the skin colour chosen once, and a search in the
// language of the page (vl-emoji-xx.js). A family is only drawn when it comes near.
const emojiTabs={'Smileys & Emotion':['😀',()=>words('Visages et émotions','Faces and emotions','Gesichter und Gefühle','Caras y emociones','Faccine ed emozioni','Лица и эмоции')],'People & Body':['👋',()=>words('Gestes et personnes','Gestures and people','Gesten und Menschen','Gestos y personas','Gesti e persone','Жесты и люди')],'Animals & Nature':['🌴',()=>words('Animaux et nature','Animals and nature','Tiere und Natur','Animales y naturaleza','Animali e natura','Животные и природа')],'Food & Drink':['🍔',()=>words('Nourriture et boissons','Food and drink','Essen und Trinken','Comida y bebida','Cibo e bevande','Еда и напитки')],'Travel & Places':['🚗',()=>words('Voyage et lieux','Travel and places','Reisen und Orte','Viajes y lugares','Viaggi e luoghi','Поездки и места')],'Activities':['🎮',()=>words('Activités','Activities','Aktivitäten','Actividades','Attività','Занятия')],'Objects':['💡',()=>words('Objets','Objects','Objekte','Objetos','Oggetti','Предметы')],'Symbols':['💜',()=>words('Symboles','Symbols','Symbole','Símbolos','Simboli','Символы')],'Flags':['🏁',()=>words('Drapeaux','Flags','Flaggen','Banderas','Bandiere','Флаги')]};
const emojiTones=['','light','medium-light','medium','medium-dark','dark'],emojiNames=new Map();
// An emoji this PC cannot draw shows an empty box, or two pictures side by side: it is left out.
const emojiDraws=(()=>{let pen;const kept=new Map();return e=>{
 if(kept.has(e))return kept.get(e);pen??=Object.assign(document.createElement('canvas'),{width:40,height:40}).getContext('2d',{willReadFrequently:true});
 pen.clearRect(0,0,40,40);pen.font='24px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';pen.textBaseline='top';pen.fillStyle='#000';const wide=pen.measureText('😀').width||30,ok=pen.measureText(e).width<wide*1.45;pen.fillText(e,2,4);
 const d=pen.getImageData(0,0,40,40).data;let colour=false;for(let i=0;i<d.length&&!colour;i+=4)if(d[i+3]>40&&Math.max(d[i],d[i+1],d[i+2])>24)colour=true;
 kept.set(e,ok&&colour);return ok&&colour}})();
async function emojiPicker(title,choose,selected=[],own=true){
 emojiList??=await api('emoji');
 if(!emojiNames.has(locale))emojiNames.set(locale,locale==='en'?{}:await import('/vl-emoji-'+locale+'.js').then(m=>m.default).catch(()=>({})));
 const names=emojiNames.get(locale),plain=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const page=el('div','','emoji-page'),search=el('input'),find=el('label','','search'),tabs=el('nav','','emoji-tabs'),grid=el('div','','emoji-list'),foot=el('div','','emoji-foot'),tones=el('div','','emoji-tones');
 // Keeping: a click on an emoji adds it to the favourites or takes it out, instead of writing it. The right button does it at any time.
 let keeping=false;const turn=async value=>{await favTurn('emoji',value);if(!page.isConnected)return;const at=grid.scrollTop,high=grid.scrollHeight;render();grid.scrollTop=at&&!search.value?at+grid.scrollHeight-high:at},hold=(b,value)=>{const go=b.onclick;b.onclick=()=>keeping?turn(value):go();if(state.user)b.oncontextmenu=e=>{e.preventDefault();turn(value)};b.classList.toggle('kept',favs().emoji.includes(value));return b};
 let tone=saved('vl-emoji-tone','');if(!emojiTones.includes(tone))tone='';
 const base=emojiList.filter(r=>!/skin tone/.test(r[1])),toned=new Map(emojiList.filter(r=>/skin tone/.test(r[1])).map(r=>[r[1],r[0]]));
 const skin=([e,n])=>!tone?e:toned.get(n+': '+tone+' skin tone')||toned.get(n.replace(': ',': '+tone+' skin tone, '))||e;
 const known=new Set(emojiList.map(r=>r[0])),recent=saved('vl-emoji-recent',[]).filter(e=>known.has(e)).slice(0,27),row=new Map(base.map(r=>[r[0],r]));
 const used=(e,mine)=>{if(!mine)keep('vl-emoji-recent',JSON.stringify([e,...recent.filter(x=>x!==e)].slice(0,27)));$('modal').close();return choose(e,mine)};
 const nameOfIt=r=>names[r[0]]?.[0]||r[1];
 const tile=r=>{const e=skin(r),b=button('',()=>used(e));b.textContent=e;b.title=nameOfIt(r);b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(selected.some(x=>x.mine&&x.emoji===e)));return hold(b,e)};
 const smile=e=>{const value='[e:'+e.key+':'+e.name+']',b=button('',()=>used(value,e));b.append(smileImage(e.key,e.name,''));b.title=':'+e.name+': · '+e.club.name;b.setAttribute('aria-label',e.name);b.setAttribute('aria-pressed',String(selected.some(x=>x.mine&&x.emoji===value)));return hold(b,value)};
 const watch=new IntersectionObserver(all=>{for(const x of all)if(x.isIntersecting)x.target.fill?.()},{root:grid,rootMargin:'500px'});
 let parts=[];
 // `make` gives the tiles of a section; `n`, how many it will hold, keeps its place before it is drawn.
 const part=(mark,name,n,make)=>{const box=el('section'),line=el('div','','emoji-grid picker');box.append(el('h3',name),line);line.style.minHeight=Math.ceil(n/18)*42+'px';box.fill=()=>{box.fill=null;watch.unobserve(box);line.style.minHeight='';line.append(...make())};
   const b=button('',()=>{box.fill?.();grid.scrollTop=box.offsetTop-grid.offsetTop});if(typeof mark==='string')b.textContent=mark;else b.append(mark);b.title=name;b.setAttribute('aria-label',name);tabs.append(b);grid.append(box);parts.push([b,box]);watch.observe(box)};
 const lit=()=>{const at=grid.scrollTop+grid.offsetTop+30;let on=parts[0];for(const p of parts)if(p[1].offsetTop<=at)on=p;if(grid.scrollTop+grid.clientHeight>=grid.scrollHeight-4)on=parts.at(-1);for(const [b] of parts)b.setAttribute('aria-pressed',String(b===on?.[0]))};
 function render(){
   const q=plain(search.value.trim());watch.disconnect();parts=[];tabs.replaceChildren();grid.replaceChildren();grid.scrollTop=0;tabs.hidden=!!q;const mine=own?mySmiles(false):[];
   if(q){
     const score=r=>{const n=plain(nameOfIt(r));return r[0]===search.value.trim()||n===q?0:n.startsWith(q)?1:n.split(/[^\p{L}\d]+/u).some(w=>w.startsWith(q))?2:n.includes(q)?3:plain((names[r[0]]?.[1]||'')+' '+r[1]).split(' ').some(w=>w.startsWith(q))?4:9};
     const found=base.map(r=>[score(r),r]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).filter(r=>r[2]==='Flags'||emojiDraws(r[0])).slice(0,180),line=el('div','','emoji-grid picker');
     line.append(...mine.filter(e=>plain(e.name).includes(q)).map(smile),...found.map(tile));grid.append(line.children.length?line:el('p',words('Aucun emoji trouvé.','No emoji found.','Kein Emoji gefunden.','Ningún emoji encontrado.','Nessuna emoji trovata.','Эмодзи не найдены.'),'club-note'));return
   }
   const liked=favs().emoji.map(v=>{const own=v.startsWith('[')&&mine.find(e=>'[e:'+e.key+':'+e.name+']'===v);return own?()=>smile(own):v.startsWith('[')?null:()=>{const b=tile(row.get(v)||[v,emojiList.find(r=>r[0]===v)?.[1]||v]);b.textContent=v;b.onclick=()=>used(v);return hold(b,v)}}).filter(Boolean);
   if(liked.length)part(icon('star'),favWord(),liked.length,()=>liked.map(make=>make()));
   const often=recent.length?recent:state.reactions.slice(0,27);
   part(icon('date'),recent.length?words('Récents','Recent','Zuletzt benutzt','Recientes','Recenti','Недавние'):words('Les plus utilisés','Most used','Am häufigsten','Más usados','Più usate','Часто используемые'),often.length,()=>often.map(e=>{const b=tile(row.get(e)||[e,emojiList.find(r=>r[0]===e)?.[1]||e]);b.textContent=e;b.onclick=()=>used(e);return hold(b,e)}));
   const clubs=new Map();for(const e of mine)(clubs.get(e.club.name)||clubs.set(e.club.name,[]).get(e.club.name)).push(e);
   for(const [name,list] of clubs)part(smileImage(list[0].key,name,''),name,list.length,()=>list.map(smile));
   for(const [g,[mark,name]] of Object.entries(emojiTabs)){const list=base.filter(r=>r[2]===g);if(list.length)part(mark,name(),list.length,()=>list.filter(r=>g==='Flags'||emojiDraws(r[0])).map(tile))}
   lit()
 }
 const hands=['✋','✋🏻','✋🏼','✋🏽','✋🏾','✋🏿'];emojiTones.forEach((k,i)=>{const b=button('',()=>{tone=k;keep('vl-emoji-tone',JSON.stringify(k));for(const o of tones.children)o.setAttribute('aria-pressed',String(o===b));const at=grid.scrollTop;render();grid.scrollTop=at});b.textContent=hands[i];b.setAttribute('aria-pressed',String(k===tone));b.setAttribute('aria-label',words('Couleur de peau','Skin colour','Hautfarbe','Color de piel','Colore della pelle','Цвет кожи')+' '+(i+1));tones.append(b)});
 search.type='search';search.placeholder=words('Rechercher un emoji','Search an emoji','Emoji suchen','Buscar un emoji','Cerca un’emoji','Найти эмодзи');search.setAttribute('aria-label',search.placeholder);find.append(icon('search'),search);
 const told=el('span');grid.addEventListener('pointerover',e=>{const b=e.target.closest('button');if(b)told.textContent=b.title});
 const star=button('',()=>{keeping=!keeping;star.setAttribute('aria-pressed',String(keeping));page.classList.toggle('keeping',keeping);told.textContent=keeping?words('Clique sur un emoji pour l’ajouter ou le retirer.','Click an emoji to add or remove it.','Klick auf ein Emoji, um es hinzuzufügen oder zu entfernen.','Haz clic en un emoji para añadirlo o quitarlo.','Clicca un’emoji per aggiungerla o toglierla.','Нажми на эмодзи, чтобы добавить или убрать его.'):''},'fav-mode');star.append(icon('star'),el('span',favWord()));star.setAttribute('aria-pressed','false');star.hidden=!state.user;foot.append(star,told,tones);
 let wait;search.oninput=()=>{clearTimeout(wait);wait=setTimeout(render,120)};grid.onscroll=lit;page.append(find,tabs,grid,foot);show(title,page);render();search.focus()
}
function el(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function button(label,fn,cls){let b=el('button',t(label),cls);b.type='button';b.onclick=fn;return b}
function ico(label,key,fn){let b=button('',fn);b.title=t(label);b.append(icon(key));return b}
function show(title,...contents){
  $('heading').textContent=t(title);$('content').replaceChildren(...contents);
  if(!$('modal').open)$('modal').showModal()
}
$('closeDialog').onclick=()=>$('modal').close();
// The close event comes a little late: a window opened again meanwhile keeps its content.
let savedUi;
// A click beside a window closes it (29/12/2026, the user). Pressed and released there: a text selected from inside to outside stays.
{const box=$('modal'),beside=e=>{const r=box.getBoundingClientRect();return e.target===box&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)};let down=false;
 box.addEventListener('pointerdown',e=>{down=e.button===0&&beside(e)});box.addEventListener('click',e=>{if(down&&beside(e))$('closeDialog').click();down=false})}
$('modal').onclose=()=>{
 if($('modal').open)return;
 $('content').replaceChildren();
 stopTest();recording=null;
 if(savedUi){state.user.ui=savedUi;savedUi=undefined;applyLook()}
};
let timeout;
function notify(msg){
  // At the top of the window, over an open one too, wherever its page is scrolled to.
  const box=$('notice');clearTimeout(timeout);box.textContent=t(msg);box.hidden=false;
  if(box.showPopover){box.popover='manual';if(box.matches(':popover-open'))box.hidePopover();box.showPopover()}
  timeout=setTimeout(()=>{if(box.hidePopover&&box.matches(':popover-open'))box.hidePopover();box.hidden=true},4200+Math.min(4000,String(msg).length*25));
}
// The Windows app draws its own small card at the right of the screen when it is not in front (not over a full-screen game); a browser
// asks Windows. `target`: the page that a click opens.
function toast(title,text,target,tag){
 if(!alertsEnabled||!disturbed())return;
 if(desktopApp)return desktopApp.postMessage(['TOAST',target,...[title,text].map(x=>plainSmiles(String(x)).replace(/\[gif:\w+\]/g,'GIF').replace(/\s+/g,' ').slice(0,180))].join('\t'));
 if(document.hidden&&'Notification' in window&&Notification.permission==='granted')try{
   const note=new Notification(title,{body:plainSmiles(text),icon:'/favicon-256.png',tag});note.onclick=()=>{window.focus();$('modal').close();location.hash=target;note.close()}
 }catch{}
}
// Where I was named since I last looked: counted as a call until the channel is opened.
const named=new Map(),namesMe=text=>{const me=state.user?.name.toLowerCase();return !!me&&[...text.matchAll(/(?<![\w@])@([a-zA-Z0-9_.-]{3,24})(?![\w-])/g)].some(m=>m[1].toLowerCase()===me||m[1].replace(/\.$/,'').toLowerCase()===me)};
// Someone called everyone: a card on the page, and a Windows notification when the page is in the background.
function called({room:where,topic:thread,everyone:{name,text}}){
 if(!disturbed())return;
 const forum=isForum(where)&&where!=='clips',target=where+(forum?'/'+thread:'');
 if(!document.hidden&&room===where&&(!forum||topic===thread))return;
 const open=()=>{box.hidden=true;$('modal').close();location.hash=target};
 const box=$('ping'),title=name+' · '+(clubIn(where)?myClub(clubIn(where))?.name+' · ':'')+label(where),go=button(words('Voir','View','Ansehen','Ver','Vedi','Открыть'),open,'primary');
 const close=button('×',()=>box.hidden=true);close.setAttribute('aria-label',words('Fermer','Close','Schließen','Cerrar','Chiudi','Закрыть'));
 const line=el('div');line.append(go);
 if('Notification' in window&&Notification.permission==='default')line.append(button(words('Me prévenir aussi hors de la page','Also notify me outside the page','Auch außerhalb der Seite benachrichtigen','Avisarme también fuera de la página','Avvisami anche fuori dalla pagina','Уведомлять и вне страницы'),e=>Notification.requestPermission().then(()=>e.target.remove())));
 box.replaceChildren(close,el('b',title),el('p',plainSmiles(text)),line);box.hidden=false;
 toast(title,text,target,'everyone-'+target)
}
// This device, for the bans only: the Windows app gives its own (never the real one), a browser draws one and keeps it.
let device='';
function deviceId(){
 if(!device)try{device=localStorage.getItem('vl-device')||'';if(!/^[0-9a-f]{64}$/.test(device)){device=[...crypto.getRandomValues(new Uint8Array(32))].map(b=>b.toString(16).padStart(2,'0')).join('');localStorage.setItem('vl-device',device)}}catch{}
 return device
}
// What opens in a window (profile, options, administration...): the ring in the middle when it takes a moment.
async function api(action,body){
 if(body||!/^(profile|admin|hosts|devices|benches|accounts\?|club\?)/.test(action))return ask(action,body);
 let ring;const soon=setTimeout(()=>{if(document.querySelector('.loading'))return;ring=loading();ring.classList.add('over');($('modal').open?$('modal'):document.body).append(ring)},300);
 try{return await ask(action)}finally{clearTimeout(soon);ring?.remove()}
}
async function ask(action,body){
  let res;const last=carried&&!body?keptName(action):'';
  const asked=body?{method:'POST',headers:{'Content-Type':'application/json','X-VIMP':'visocial','X-VL-Device':deviceId()},body:JSON.stringify(body)}:{};
  // A line that hangs at the start of the app: what is known shows after five seconds.
  if(last==='state'&&!state)asked.signal=AbortSignal.timeout(5000);
  try{res=await fetch('/api/visocial/'+action,asked).catch(async err=>{if(err.name==='TimeoutError'&&!await recall(last,true))return fetch('/api/visocial/'+action);throw err})}
  catch{if(carried)noLine();const old=last&&await recall(last);if(old)return old;throw Error('Service indisponible')}
  if(carried&&res.status>=502){noLine();const old=last&&await recall(last);if(old)return old}
  if(!res.ok)throw Object.assign(Error(({507:'Stockage saturé',415:'Image refusée',413:'Image refusée',400:'Vérifie les champs',401:'Identifiants incorrects ou session expirée',403:'Accès refusé',409:'Action impossible ou nom déjà pris',429:'Réessaie dans un instant'})[res.status]||'Service indisponible'),{status:res.status});
  if(!last)return res.json();
  const data=await res.json();keepLast(last,data);return data
}
// --- The Windows app carries this page. Without a connection it opens all the same, with the last known channels and messages:
// the app keeps them on this PC, readable by this Windows account only. Private messages are never kept.
const carried=/ VIceLinkApp\//.test(navigator.userAgent)&&'carried' in document.documentElement.dataset&&window.chrome?.webview||null;
let cutOff=false,fromKept=false,probing;
function keptName(action){
 if(action==='state')return 'state';
 const [,name,rest]=/^messages\?room=([a-z0-9-]{1,48})(&.*)?$/.exec(action)||[];
 return name&&(!rest||/^&topic=0$|^&limit=60$/.test(rest))?'room-'+name:''
}
function keepLast(name,data){
 if(name==='state'){
   // Another account, or nobody any more: nothing of the one before stays.
   const who=String(data.user?.id??'');let was=null;try{was=localStorage.getItem('vl-kept')}catch{}
   if(was!==null&&was!==who)carried.postMessage('FORGET');
   try{localStorage.setItem('vl-kept',who)}catch{}
   if(!data.user)return;
   carried.postMessage('ROOMS\t,'+data.access.join(','))
 }else if(!state?.user)return;
 carried.postMessage('KEEP\t'+name+'\t'+JSON.stringify(name==='state'?data:data.slice(-60)))
}
async function recall(name,look){
 try{
   const res=await fetch('/app/store?k='+name);if(!res.ok)return null;const data=await res.json();if(look)return data;
   // Nobody is shown as online: that is not known.
   if(name==='state'){fromKept=true;data.online=[];data.playing={};data.voice=Array.isArray(data.voice)?[]:{}}
   return data
 }catch{return null}
}
function noLine(){
 if(cutOff)return;cutOff=true;
 let bar=$('cut');if(!bar){bar=el('div');bar.id='cut';bar.setAttribute('role','status');document.body.append(bar)}
 const again=el('button',words('Réessayer','Try again','Erneut versuchen','Reintentar','Riprova','Повторить'));again.type='button';again.onclick=lineBack;
 bar.replaceChildren(el('b',words('Pas de connexion','No connection','Keine Verbindung','Sin conexión','Nessuna connessione','Нет соединения')),el('span',words('Tu vois les derniers salons connus. VIceLink réessaie tout seul.','You see the last known channels. VIceLink keeps trying by itself.','Du siehst die zuletzt bekannten Kanäle. VIceLink versucht es von selbst weiter.','Ves los últimos canales conocidos. VIceLink sigue intentándolo solo.','Vedi gli ultimi canali noti. VIceLink riprova da solo.','Показаны последние известные каналы. VIceLink сам пробует снова.')),again);bar.hidden=false;
 clearInterval(probing);probing=setInterval(lineBack,5000)
}
// The connection is back: the page starts again when it was opened without it, or when the live news stopped for good.
async function lineBack(){
 let ok=false;try{ok=(await fetch('/api/visocial/state',{signal:AbortSignal.timeout(8000)})).ok}catch{}
 if(!ok)return;
 if(!state||fromKept||live?.readyState===2){if(state&&busyPage())return;return location.reload()}
 clearInterval(probing);cutOff=false;$('cut').hidden=true
}
window.onunhandledrejection=e=>cutOff&&e.reason?.message==='Service indisponible'?0:notify(en[e.reason?.message]?e.reason.message:'Service indisponible');
function link(text,href,cls){const a=el('a',text,'as-button '+(cls||''));a.href=href;return a}
function form(fields,submit,fn){
 const f=el('form');
 for(const [name,label,value='',type='text',max=48,min=1] of fields){
  const l=el('label',t(label)),i=el(name==='text'?'textarea':'input');i.name=name;if(name!=='text')i.type=type;i.value=value;i.required=min>0;
  if(type==='number'){i.min=min;i.max=max}else{i.maxLength=max;i.minLength=min}
  if(type==='password')i.autocomplete=submit==='Connexion'||name==='old'?'current-password':'new-password';
  if(name==='name')i.autocomplete='username';if(name==='name'&&min===3){i.pattern='[a-zA-Z0-9_.\\-]{3,24}';i.autocomplete='username'}
  l.append(i);f.append(l);
 }
 const b=el('button',t(submit),'primary');f.append(b);
 f.onsubmit=async e=>{e.preventDefault();b.disabled=true;try{await fn(Object.fromEntries(new FormData(f)))}finally{b.disabled=false}};
 return f;
}
let state,room,peer,live,revision=0;
const activation=/^#activate=([\w-]{43})$/.exec(location.hash)?.[1];
if(activation)history.replaceState(null,'','/visocial');
// The site's own administration, in the look of the settings: a menu on the left, one page at a time.
const adminTabs=()=>[['home','home',words('Vue d’ensemble','Overview','Übersicht','Resumen','Panoramica','Обзор')],['rooms','hash',t('Salons')],['roles','crown',t('Rôles')],['users','people',t('Membres')],['servers','server',t('Serveurs')],['clubs','compass',w('explore')]];
async function adminPanel(tab='home',query='',edit){
 if(!adminMode())return;
 const data=await api('admin?q='+encodeURIComponent(query)),wrap=el('div','','options admin-panel'),nav=el('nav','','options-nav'),body=el('div','','options-body'),head=el('div','','admin-head'),list=el('div','','admin-list'),titles=adminTabs();
 if(!titles.some(x=>x[0]===tab))tab='home';
 for(const [id,shape,title] of titles){const b=button('',()=>id==='clubs'?($('modal').close(),wanted.all=true,location.hash='explore',exploreList()):adminPanel(id));b.append(icon(shape),el('span',title));b.setAttribute('aria-pressed',String(id===tab));nav.append(b)}
 const full=link('','/admin.html','admin-full');full.append(icon('globe'),el('span',words('Panneau complet','Full panel','Alle Einstellungen','Panel completo','Pannello completo','Полная панель')+' ↗'));nav.append(full);
 body.append(head,list);wrap.append(nav,body);show('Administration',wrap);$('heading').textContent=t('Administration')+' · '+homeName();
 const heading=(text,...acts)=>{const line=el('div','','photo-actions');line.append(...acts);head.replaceChildren(el('h2',text),line)};
 const submit=async obj=>{await api('admin',obj);await adminPanel(tab,query)},sure=(text,fn)=>()=>{if(confirm(text))return fn()};
 const add=(text,fn)=>{const b=button('',fn,'primary');b.append(icon('plus'),el('span',text));return b};
 const row=(face,name,small,...acts)=>{const line=el('div','','admin-line'),text=el('div');text.append(el('b',name),...(small?[el('small',small)]:[]));line.append(face,text,...acts);return line};
 const face=shape=>{const box=el('span','','admin-face');box.append(icon(shape));return box};
 const toggle=(name,on,value)=>{const l=el('label','','toggle'),i=el('input');i.type='checkbox';i.checked=on;if(value)i.value=value;l.append(i,document.createTextNode(name));return l};
 const field=(title,...nodes)=>{const box=el('div','','account-field');box.append(el('b',title),...nodes);return box};
 const search=()=>{const f=el('form','','search admin-search'),q=el('input');q.type='search';q.maxLength=24;q.value=query;q.placeholder=t('Pseudo');q.setAttribute('aria-label',t('Pseudo'));f.append(icon('search'),q);f.onsubmit=e=>{e.preventDefault();return adminPanel(tab==='servers'?'servers':'users',q.value.trim())};return f};
 const editor=(title,fields,save)=>{
   const f=el('form','','admin-form'),go=el('button',t('Enregistrer'),'primary'),end=el('div','','photo-actions');go.type='submit';end.append(go,button('Retour',()=>adminPanel(tab,query)));f.append(...fields,end);
   f.onsubmit=async e=>{e.preventDefault();go.disabled=true;try{await save()}catch(err){notify(err.message)}finally{go.disabled=false}};heading(title);list.replaceChildren(f);f.querySelector('input')?.focus()
 };
 const text=(value,max,min=1)=>{const i=el('input');i.value=value??'';i.maxLength=max;i.minLength=min;i.required=min>0;return i};
 if(tab==='home'){
   heading(titles[0][2]);const cards=el('div','','admin-cards'),active=data.hosts.filter(h=>h.active&&!h.blocked).length;
   for(const [shape,n,name,go] of [['people',(state.members||[]).length,t('Membres'),'users'],['check',state.online.length,w('online'),'users'],['volume',state.voice.length,words('En vocal','In voice','Im Sprachraum','En voz','In vocale','В голосовом'),'rooms'],['server',active+' / '+data.hosts.length,t('Serveurs'),'servers'],['hash',data.rooms.length,t('Salons'),'rooms'],['crown',data.roles.length,t('Rôles'),'roles']]){
     const b=button('',()=>adminPanel(go),'admin-card');b.append(icon(shape),el('b',typeof n==='number'?n.toLocaleString(locale):n),el('span',name));cards.append(b)
   }
   const play=Object.keys(state.playing||{}),now=el('div','','admin-now');for(const name of state.online.slice(0,40))now.append(avatar(name));
   list.append(cards,field(words('En ligne maintenant','Online now','Jetzt online','En línea ahora','Online adesso','Сейчас в сети')+' · '+state.online.length+(play.length?' · 🎮 '+play.length:''),now),field(words('Trouver un membre','Find a member','Mitglied finden','Buscar un miembro','Trova un membro','Найти участника'),search()));return
 }
 if(tab==='rooms'){
   const choices=[{name:t('Tout le monde'),id:'*'},...data.roles.filter(x=>x.id!=='admin')];
   const editRoom=(r={})=>{
     const name=text(r.name,36),zone=text(r.category||'Community',28),kind=el('select'),seats=el('select'),zones=el('datalist');zones.id='adminZones';for(const z of new Set(data.rooms.map(x=>x.category)))zones.append(new Option(t(z),z));zone.setAttribute('list','adminZones');
     kind.append(new Option(w('text'),'0'),new Option(w('voice'),'1'));kind.value=r.cap?'1':'0';kind.disabled=!!r.id;seatChoices(seats,r.cap);kind.onchange=()=>seats.hidden=kind.value==='0';kind.onchange();
     const access=(key,title)=>{
       const box=el('div','','choices'),picked=new Set(r[key]||[]);
       const paintAll=()=>{for(const b of box.children)b.setAttribute('aria-pressed',String(picked.has(b.dataset.role)))};
       for(const role of choices){const b=button('',()=>{if(role.id==='*'){const on=picked.has('*');picked.clear();if(!on)picked.add('*')}else{picked.delete('*');picked.has(role.id)?picked.delete(role.id):picked.add(role.id)}paintAll()});b.textContent=t(role.name);b.dataset.role=role.id;box.append(b)}
       paintAll();const line=field(t(title),box);line.value=()=>[...picked];return line
     };
     const read=access('read','Lire ou voir'),write=access('write','Écrire ou rejoindre'),line=el('div','','admin-two');line.append(kind,seats);
     editor(r.id?label(r.id):t('Créer un salon'),[field(t('Nom'),name),field(t('Catégorie'),zone,zones),field(w('kind'),line),read,write,el('p',t('Les administrateurs gardent tous les accès.'),'club-note')],()=>submit({op:'room',id:r.id,name:name.value.trim(),category:zone.value.trim(),cap:kind.value==='1'?Number(seats.value):0,read:read.value(),write:write.value()}))
   };
   heading(t('Salons'),add(t('Créer un salon'),()=>editRoom()));
   for(const zone of new Set(data.rooms.map(r=>r.category))){
     const box=el('div','','admin-box');box.append(el('h3',t(zone)));
     for(const r of data.rooms.filter(x=>x.category===zone)){
       const names=r.read.includes('*')?t('Tout le monde'):r.read.map(id=>t(data.roles.find(x=>x.id===id)?.name||id)).join(', ');
       box.append(row(face(r.cap?'volume':r.read.includes('*')?'hash':'lock'),label(r.id),(r.cap?seatsText(r.cap)+' · ':'')+names,ico('Modifier','edit',()=>editRoom(r)),...(r.id==='general'?[]:[ico('Supprimer','remove',sure(label(r.id)+' · '+t('Supprimer')+' ?',()=>submit({op:'dropRoom',id:r.id})))])))
     }
     list.append(box)
   }
   if(edit){const r=data.rooms.find(x=>x.id===edit);if(r)editRoom(r)}return
 }
 if(tab==='roles'){
   const editRole=(r={})=>{const name=text(r.name,28),mod=toggle(t('Modérer les messages'),!!r.moderate);editor(r.id?t(r.name):t('Créer un rôle'),[field(t('Nom'),name),mod],()=>submit({op:'role',id:r.id,name:name.value.trim(),moderate:mod.firstChild.checked}))};
   heading(t('Rôles'),add(t('Créer un rôle'),()=>editRole()));const box=el('div','','admin-box');
   for(const r of data.roles){const n=(state.members||[]).filter(m=>m.role===r.id).length,own=r.id.startsWith('r-');box.append(row(face(r.moderate||r.id==='admin'?'crown':'people'),t(r.name),plural(n)+(r.moderate?' · '+t('Modérer les messages'):''),...(own?[ico('Modifier','edit',()=>editRole(r)),ico('Supprimer','remove',sure(r.name+' · '+t('Supprimer')+' ?',()=>submit({op:'dropRole',id:r.id})))]:[])))}
   list.append(box);return
 }
 if(tab==='servers'){
   heading(t('Serveurs'));const box=el('div','','admin-box');
   for(const h of [...data.hosts].sort((a,b)=>Number(!!b.active)-Number(!!a.active))){
     const dot=face('server');dot.classList.add(h.blocked?'bad':h.active?'good':'idle');const keys=el('select');for(let n=1;n<=10;n++)keys.add(new Option(n+' 🔑',String(n)));keys.value=String(h.plan.keys);
     keys.title=words('Nombre de clés de serveur de ce compte. C’est gratuit.','Number of server keys for this account. Free of charge.','Anzahl der Serverschlüssel dieses Kontos. Kostenlos.','Número de claves de servidor de esta cuenta. Es gratis.','Numero di chiavi server di questo account. È gratis.','Число ключей сервера для этого аккаунта. Бесплатно.');keys.setAttribute('aria-label',keys.title);
     keys.onchange=()=>submit({op:'serverPlan',uid:h.uid,keys:Number(keys.value)});
     box.append(row(dot,h.name+' · #'+h.id,h.owner+' · vi:'+publicAccount(h.uid),keys,button(h.blocked?'Débannir':'Bannir',sure(t('Confirmer ?')+' '+h.name+' #'+h.id,()=>submit({op:'blockHost',id:h.id,blocked:!h.blocked})),h.blocked?'':'danger')))
   }
   if(!data.hosts.length)box.append(el('p',t('Aucun résultat'),'club-empty'));list.append(box);return
 }
 heading(t('Membres'),search());const box=el('div','','admin-box'),here=new Set(state.online);
 for(const u of data.users){
   const pick=el('select');pick.disabled=u.role==='admin';pick.setAttribute('aria-label',w('role')+' · '+u.name);
   for(const role of [...data.roles,{name:t('Banni'),id:'banned'}])if(role.id!=='admin'||pick.disabled)pick.append(new Option(t(role.name),role.id));
   pick.value=u.role;pick.onchange=()=>{if(confirm(t('Confirmer ?')+' '+u.name+' · '+pick.selectedOptions[0].text))return submit({op:'assign',id:u.id,role:pick.value});pick.value=u.role};
   const line=row(avatar(u.name),u.name,'vi:'+publicAccount(u.id)+(here.has(u.name)?' · '+w('online'):''),pick);line.classList.toggle('here',here.has(u.name));line.classList.toggle('out',u.role==='banned');box.append(line)
 }
 if(!data.users.length)box.append(el('p',t('Aucun résultat'),'club-empty'));list.append(box)
}
// The site's administrator has the site's panel. Whoever runs a community has the same button for that community, and nothing else:
// the one on the page, or the only one they run, or a choice.

let adminIdentity=null;
const siteOwner=()=>state?.user?.role==='admin';
const adminMode=()=>siteOwner()&&adminIdentity===state.user.name;
const ordinary=()=>!siteOwner()||adminMode();
const adminButton=()=>{
 if(!siteOwner()||adminIdentity!==state.user.name)adminIdentity=null;
 $('admin').hidden=!siteOwner();$('admin').setAttribute('aria-pressed',String(adminMode()))
};
$('admin').onclick=()=>{
 if(!siteOwner())return;
 const menu=el('div','','account-page'),label=el('label','','toggle'),toggle=el('input');
 toggle.type='checkbox';toggle.checked=adminMode();
 label.append(toggle,el('span',words('Afficher l’application en mode admin','Show app in admin mode','Adminmodus anzeigen','Mostrar en modo admin','Modalità amministratore','Режим администратора')));
 toggle.onchange=()=>{
   adminIdentity=toggle.checked?state.user.name:null;wanted.all=false;adminButton();
   $('modal').close();delete $('explore').dataset.drawn;route();if(adminMode())$('admin').click()
 };
 menu.append(label);
 if(adminMode()){
   const panel=button('Administration',()=>adminPanel(),'primary'),clubs=button('',()=>{
     $('modal').close();wanted.all=true;delete $('explore').dataset.drawn;
     if(location.hash==='#explore')explorePage();else location.hash='explore'
   });clubs.textContent=w('manage')+' · '+w('explore');menu.append(panel,clubs)
 }
 show('Administration',menu)
};
function auth(signup=false,code,add=false){
 const title=signup?'Créer un compte':'Connexion';
 show(title,el('p',signup?t('3 à 24 caractères (A-Z, 0-9, . - _). Mot de passe de 12 à 128 caractères.'):t('Pseudo ou adresse e-mail')),
 form([...(signup?[['name','Pseudo','','text',24,3],['email','Adresse e-mail','','email',254,5]]:[['name','Pseudo ou adresse e-mail','','text',254,1]]),['password','Mot de passe','','password',128,12]],title,async data=>{
 if(code)data.activation=code;if(signup)data.home=false;if(add)data.add=true;await api(signup?'signup':'login',data);if(add)await leave();const me=(await api('state')).user;await unlockKeys(data.password,false,me.id).catch(()=>{});location.reload()}),
 ...(signup?[(()=>{const p=el('p',words('Moins de 15 ans ? Demande l’accord d’un parent. ','Under 15? Ask a parent first. ','Unter 15? Frag zuerst deine Eltern. ','¿Menos de 15 años? Pide permiso a tus padres. ','Meno di 15 anni? Chiedi a un genitore. ','Нет 15 лет? Спроси разрешения у родителей. ')),a=el('a',words('En créant un compte, tu acceptes les conditions d’utilisation. Lis-les, avec tes droits, ici','By creating an account, you accept the terms of use. Read them, and your rights, here','Mit dem Konto akzeptierst du die Nutzungsbedingungen. Lies sie und deine Rechte hier','Al crear una cuenta, aceptas las condiciones de uso. Léelas, con tus derechos, aquí','Creando un account accetti le condizioni d’uso. Leggile qui, con i tuoi diritti','Создавая аккаунт, ты принимаешь условия использования. Прочитай их и свои права здесь'));a.href='/legal.html';a.target='_blank';a.className='inline';p.append(a);return p})()]:[]),
 button(signup?'Connexion':'Créer un compte',()=>auth(!signup,undefined,add)));
 if(code){const field=$('content').querySelector('[name=name]');field.value='Admin'}
}
let serverSlots=1024;
function editHost(h={}){
 show(h.id?'Modifier':'Nouveau serveur',el('p',t('Le nom, le mode, la description et les places seront appliqués au démarrage.')),
 form([['name','Nom',h.name],['mode','Mode',h.mode||'Free roam','text',28],['description','Description',h.description,'text',180,0],['slots','Places',Math.min(h.slots||32,serverSlots),'number',serverSlots,1]],'Enregistrer le serveur',async data=>{
 await api('host',{...data,slots:+data.slots,op:'save',id:h.id});await hosts()}),button('Retour',hosts))
}
async function hosts(){
 if(!state?.user)return auth();
 let data;
 try{data=await api('hosts?plan=1')}
 catch(e){
   if(e.status===401)return auth();
   return show('Mes serveurs',el('p',tr('Impossible de charger tes serveurs.','Could not load your servers.')+' ('+(e.status||'Network')+')'),button(tr('Réessayer','Retry'),hosts,'primary'))
 }
 const list=Array.isArray(data)?data:data.hosts;
 let plan=data.plan;
 if(!plan){
   try{plan=await api('plan')}catch{
     return show('Mes serveurs',el('p',tr('Mise à jour des quotas requise. Tes serveurs sont conservés.','Quota update required. Your servers are preserved.')),
       ...list.map(h=>el('div',h.name+' · '+h.slots,'item')),button(tr('Réessayer','Retry'),hosts,'primary'))
   }
 }
 serverSlots=plan.slots;
 const used=list.filter(h=>h.active).length;
 show('Mes serveurs',el('strong','VIceLink · vi:'+publicAccount(state.user.id)),
 el('p',plan.slots+tr(' joueurs par serveur',' players per server')+' · '+used+' / '+plan.keys+' 🔑'),
 button('Nouveau serveur',()=>editHost(),'primary'),button(guideTitle(),hostGuidePanel),...list.map(h=>{
  const card=el('div','','item');
  const op=async type=>{
   if((h.active||type==='delete')&&!confirm(t(h.active?'La clé précédente cessera de fonctionner au prochain démarrage. Continuer ?':'Confirmer ?')))return;
   const {key}=await api('host',{op:type,id:h.id});
   if(!key)return hosts();
   const line='visocial_key = '+key;
   show(h.name,el('p',t('Copie cette ligne dans server.cfg et redémarre le serveur compatible. La clé ne sera plus affichée.')),el('code',line),
    button('Copier',async()=>{await navigator.clipboard.writeText(line);notify('Clé copiée')},'primary'),button('Retour',hosts));
  };
  card.append(el('strong',h.name),el('p',h.mode+' · '+h.slots+' · '+t(h.active?'Clé active':'Sans clé')),button('Modifier',()=>editHost(h)),...(h.active||used<plan.keys?[button(h.active?'Renouveler':'Générer une clé',()=>op('rotate'))]:[]));
  if(h.issued&&!h.active)card.append(el('p',tr('Clé suspendue · quota atteint','Key suspended · limit reached')));
  if(h.issued)card.append(button('Révoquer',()=>op('revoke')));
  card.append(button('Supprimer',()=>op('delete'),'danger'));return card
 }),...(!list.length?[el('p',t('Aucun serveur enregistré'))]:[]),el('p',words('Tout est gratuit : jusqu’à 1024 joueurs par serveur et une clé par compte. Pour une autre clé, demande à l’équipe.','Everything is free: up to 1024 players per server and one key per account. For another key, ask the team.','Alles ist kostenlos: bis zu 1024 Spieler pro Server und ein Schlüssel pro Konto. Für einen weiteren frag das Team.','Todo es gratis: hasta 1024 jugadores por servidor y una clave por cuenta. Para otra clave, pide al equipo.','È tutto gratis: fino a 1024 giocatori per server e una chiave per account. Per un’altra chiave, chiedi al team.','Всё бесплатно: до 1024 игроков на сервер и один ключ на аккаунт. Нужен ещё ключ — напиши команде.')));
}

const guideTitle=()=>(hostGuide[locale]||hostGuide.en).title;
// The steps already finished come from the account: profile saved, key issued, server seen by the site.
async function hostGuidePanel(){
 let list=[];
 if(state.user)try{list=await api('hosts')}catch{}
 const done=[...(state.user?[1]:[]),...(list.length?[2]:[]),...(list.some(h=>h.active)?[3]:[]),...(list.some(h=>h.active&&h.seen)?[4,5,7]:[])];
 const box=el('div','','host-guide');
 renderHostGuide(box,locale,{done,account:state.user?'vi:'+publicAccount(state.user.id):'',open:{1:()=>auth(true),2:()=>hosts()}});
 show(guideTitle(),box)
}
$('account').onclick=()=>state?.user?accountMenu():auth();
Object.assign(paths,{exit:'M10 4H4V20H10M15 8L19 12L15 16M19 12H9',rack:'M4 4H20V11H4ZM4 13H20V20H4ZM7 7.5H8M7 16.5H8M11 7.5H17M11 16.5H17'});
// One's own menu: the card as others see it, the status, then what there is to open, each with its sign.
async function accountMenu(){
 const me=state.user,data=await api('profile?name='+encodeURIComponent(me.name)),card=el('div','','me-card'),cover=el('div','','me-cover'),who=el('div','','me-who'),names=el('div'),nick=el('strong',me.name),face=el('span','','face'),code='vi:'+publicAccount(me.id);
 drawCover(cover,data.theme||0,data.look.banner?bannerImage(me.name,data.look.banner==='video'):null);paint(nick,me.name);
 const pic=avatar(me.name,false),here=()=>face.dataset.here=me.invisible?'off':me.busy?'busy':'on';face.append(pic);here();
 const id=button(code,async()=>{try{await navigator.clipboard.writeText(code);notify(words('Identifiant copié.','ID copied.','ID kopiert.','ID copiado.','ID copiato.','ID скопирован.'))}catch{}},'me-id');id.title=words('Copier mon identifiant','Copy my ID','Meine ID kopieren','Copiar mi ID','Copia il mio ID','Скопировать мой ID');
 const line=el('div','','me-line');line.append(nick);if(Number.isFinite(data.score))line.append(el('b',data.score.toLocaleString(locale)+' VP','me-points'));names.append(line,id);who.append(face,names);card.append(cover,who);
 const status=el('div','','me-status');
 for(const [shape,text,more] of [['online',hereWord('on'),{}],['busy',words('Occupé','Busy','Beschäftigt','Ocupado','Occupato','Занят'),{busy:true}],['eye',words('Invisible','Invisible','Unsichtbar','Invisible','Invisibile','Невидимка'),{invisible:true}]]){
   const on=()=>!!more.busy===(!!me.busy&&!me.invisible)&&!!more.invisible===!!me.invisible,b=button('',async()=>{await api('look',{invisible:false,busy:false,...more});Object.assign(me,{invisible:false,busy:false},more);drawSelf();here();for(const o of status.children)o.setAttribute('aria-pressed',String(o===b))});
   b.append(icon(shape),el('span',text));b.setAttribute('aria-pressed',String(on()));status.append(b)
 }
 const list=el('nav','','me-list'),row=(shape,text,go,cls='')=>{const b=typeof go==='string'?el('a','','me-row '+cls):button('',go,'me-row '+cls);if(typeof go==='string'){b.href=go;b.target='_blank';b.rel='noopener'}b.append(icon(shape),el('span',text));return b},part=(...rows)=>{const box=el('div','','me-part');box.append(...rows);list.append(box)};
 part(row('people',words('Mon profil','My profile','Mein Profil','Mi perfil','Il mio profilo','Мой профиль'),()=>settingsPanel('profile')),row('crown',badgeTitle(),()=>settingsPanel('badges')),row('gear',words('Options','Settings','Einstellungen','Opciones','Opzioni','Настройки'),()=>settingsPanel('display')));
 
 part(row('plus',addAccountText(),addAccount),row('exit',t('Déconnexion'),async()=>{await leave();await forgetKeys();await api('logout',{});location.reload()},'danger'));
 show(words('Mon compte','My account','Mein Konto','Mi cuenta','Il mio account','Мой аккаунт'),el('i','','account-menu'),card,status,list)
}

function drawer(id){
 for(const side of ['rail','right'])$(side).classList.toggle('open',side===id);
 $('shade').hidden=!id
}
$('menu').onclick=()=>drawer('rail');
$('members').onclick=()=>{if(matchMedia('(max-width:980px)').matches)drawer('right');else show('En ligne',$('online').cloneNode(true))};
$('shade').onclick=()=>drawer();
document.querySelectorAll('.close').forEach(n=>n.onclick=()=>drawer());
const channelNames={"general":["général","general","allgemein","general","generale","общий"],"welcome":["bienvenue","welcome","willkommen","bienvenida","benvenuto","приветствие"],"community-share":["partages","community-share","austausch","compartir","condivisioni","публикации"],"screenshot":["captures","screenshots","screenshots","capturas","schermate","скриншоты"],"music":["musique","music","musik","música","musica","музыка"],"download":["téléchargement","download","download","descargas","download","загрузки"],"can-you-run-it":["configuration requise","can-you-run-it","Systemanforderungen","requisitos","requisiti","требования"],"support-us":["nous soutenir","support-us","unterstützen","apóyanos","sostienici","поддержать"],"discussion":["discussion","discussion","Diskussion","debate","discussione","обсуждение"],"servers":["serveurs","servers","Server","servidores","server","серверы"],"mods":["mods","mods","Mods","mods","mod","моды"],"discussion-spoil":["discussion spoilers","story spoilers","Story-Spoiler","spoilers","spoiler","спойлеры"],"build":["versions","builds","Versionen","versiones","versioni","сборки"],"dedicated-server-build":["versions du serveur dédié","dedicated server builds","Serverversionen","versiones del servidor","versioni server","сборки сервера"],"team":["équipe","team","Team","equipo","squadra","команда"]};
function label(id){
 if(callWith(id))return words('Appel · ','Call · ','Anruf · ','Llamada · ','Chiamata · ','Звонок · ')+(nameOf(callWith(id))||'…');
 const den=clubIn(id)&&myClub(clubIn(id));if(den?.brief&&!state.caps[id])return words('Lobby de : ','Lobby of: ','Lobby von: ','Lobby de: ','Lobby di: ','Лобби: ')+den.owner;
 const name=state.labels[id]||id;
 if(name===id){
   if(id==='rules')return t('Règles');
   if(['devblog','report-bug'].includes(id))return t(id);
   if(Object.hasOwn(channelNames,id))return channelNames[id][Object.keys(locales).indexOf(locale)]
 }
 return /^Voice #\d+$/.test(name)?t('Voice')+name.slice(5):name==='private'?t('Private'):name
}
const openedThreads=new Set();
let readSerial=0,readKey='',timerUnread,seenTimer,seenAt=0;
function updateUnread(){
 clearTimeout(timerUnread);
 timerUnread=setTimeout(async()=>{
   if(!state.user)return;
   const ticket=++readSerial,items=await api('unread').catch(()=>null); // signed out meanwhile, or offline: the next one counts again
   if(!items||ticket!==readSerial)return;
   state.unread=items.filter(x=>x.thread||x.room!==waitingRead?.room);rooms();
   titleCount();
   for(const node of document.querySelectorAll('.thread'))flagThread(node)
 },100)
}
function paintAccount(){
 $('account').textContent=state.user?.name||t('Connexion');
 $('face').replaceChildren(...(state.user?[avatar(state.user.name)]:[]));drawSelf();buildTools()
}
// The account, in its own frame at the foot of the channels: picture, name, what others see, and in a call the microphone and the
// sound. The header keeps it only where the channels are not on the page (Communities, Mods, a small window).
let selfDrawn='';
function drawSelf(){
 const box=$('self'),me=state?.user;box.hidden=!me;document.body.classList.toggle('has-self',!!me);
 if(!me){selfDrawn='';box.replaceChildren();return}
 const muted=joined&&!stream?.getAudioTracks()[0]?.enabled,quiet=joined&&$('sound').classList.contains('off'),mode=state.playing?.[me.name];
 const text=joined?words('En vocal','In a call','Im Gespräch','En llamada','In chiamata','В звонке')+' · '+label(joined):me.invisible?words('Invisible','Invisible','Unsichtbar','Invisible','Invisibile','Невидимка'):me.busy?hereWord('busy'):mode?playTag(me.name).textContent:hereWord(state.moods?.[me.name]||'on');
 const now=JSON.stringify([me.name,me.invisible,me.busy,avatarVersion.get(me.name),state.looks?.[me.name],joined,muted,quiet,text,locale]);if(now===selfDrawn)return;selfDrawn=now;
 const who=button('',()=>$('account').click(),'self-who'+(me.name.length>14?' long':'')),names=el('span'),name=el('b',me.name),tools=el('div','','self-tools');
 name.className='me';paint(name,me.name);names.append(name,el('small',text));who.append(names);who.title=me.name;
 box.classList.toggle('unseen',!!me.invisible);box.dataset.here=me.busy?'busy':state.moods?.[me.name]||'on';box.classList.toggle('in-call',!!joined);
 if(joined)tools.append(ico(muted?words('Activer mon micro','Unmute','Mikrofon an','Activar mi micro','Attiva microfono','Включить микрофон'):words('Couper mon micro','Mute','Mikrofon aus','Silenciar mi micro','Disattiva microfono','Выключить микрофон'),muted?'off':'mic',()=>{$('mic').click();drawSelf()}),
  ico(words('Son du vocal','Call sound','Ton des Gesprächs','Sonido de la llamada','Audio della chiamata','Звук звонка'),'volume',()=>{$('sound').click();drawSelf()}));
 tools.append(ico(words('Options','Settings','Einstellungen','Opciones','Opzioni','Настройки'),'gear',()=>settingsPanel()));
 tools.firstChild.classList.toggle('is-off',!!muted);const face=avatar(me.name);face.title=words('Changer mon statut','Change my status','Status ändern','Cambiar mi estado','Cambia il mio stato','Сменить статус');face.onclick=()=>{const r=face.getBoundingClientRect();statusMenu(r.left,r.top-8)};box.replaceChildren(face,who,tools)
}
// What the others see. Busy: nothing rings, no card, no window; what waits is still counted.
function statusMenu(x,y){
 const me=state.user,set=more=>async()=>{await api('look',{invisible:false,busy:false,...more});Object.assign(me,{invisible:false,busy:false},more);drawSelf()},row=(shape,text,more,on)=>[on?'check':shape,text,set(more)];
 menuAt(x,y,[[row('online',hereWord('on'),{},!me.busy&&!me.invisible),row('busy',words('Occupé : aucune notification','Busy: no notification','Beschäftigt: keine Benachrichtigung','Ocupado: sin avisos','Occupato: nessuna notifica','Занят: без уведомлений'),{busy:true},me.busy&&!me.invisible),row('eye',words('Invisible','Invisible','Unsichtbar','Invisible','Invisibile','Невидимка'),{invisible:true},me.invisible)],
  [...accounts.map(a=>['people',a.name,()=>useAccount(a.id)]),['plus',addAccountText(),addAccount],['gear',words('Options','Settings','Einstellungen','Opciones','Opzioni','Настройки'),()=>settingsPanel()]]]);
 if(openedMenu)openedMenu.style.top=Math.max(6,y-openedMenu.offsetHeight)+'px'
}
// --- Several accounts at once: a line of their own, above the tabs. The others keep their session; their private messages are counted here.
let accounts=[],accountsDrawn='';
const addAccountText=()=>words('Ajouter un compte','Add an account','Konto hinzufügen','Añadir una cuenta','Aggiungi un account','Добавить аккаунт');
function addAccount(){
 if(accounts.length>=4)return notify(words('5 comptes au maximum.','5 accounts at most.','Höchstens 5 Konten.','5 cuentas como máximo.','Massimo 5 account.','Не больше 5 аккаунтов.'));
 auth(false,undefined,true);$('content').prepend(el('p',words('Tu restes connecté à ton compte actuel. Tu passeras de l’un à l’autre avec les onglets tout en haut.','You stay signed in to your current account. The tabs at the very top take you from one to the other.','Du bleibst im aktuellen Konto angemeldet. Mit den Tabs ganz oben wechselst du.','Sigues conectado a tu cuenta actual. Las pestañas de arriba del todo te llevan de una a otra.','Resti connesso al tuo account attuale. Passi dall’uno all’altro con le schede in alto.','Ты останешься в текущем аккаунте. Переключайся вкладками в самом верху.')))
}
async function useAccount(id){
 if(joined&&!confirm(words('Changer de compte te fait quitter le vocal. Continuer ?','Changing accounts leaves the call. Go on?','Beim Kontowechsel verlässt du das Gespräch. Weiter?','Cambiar de cuenta te saca de la llamada. ¿Seguir?','Cambiando account esci dalla chiamata. Continuare?','При смене аккаунта ты выйдешь из звонка. Продолжить?')))return;
 await leave();await api('switch',{id});history.replaceState(null,'',location.pathname);location.reload()
}
async function seeAccounts(){
 if(!state?.user||fromKept)return;const before=new Map(accounts.map(a=>[a.id,a.unread])),first=!accountsDrawn;
 try{accounts=await api('accounts')}catch{return}
 for(const a of accounts)if(!first&&a.unread>(before.get(a.id)??a.unread))toast(a.name,words('Nouveau message privé sur cet autre compte','New private message on this other account','Neue private Nachricht auf diesem anderen Konto','Nuevo mensaje privado en esta otra cuenta','Nuovo messaggio privato su quest’altro account','Новое личное сообщение в другом аккаунте'),'messages','account-'+a.id);
 drawAccounts()
}
function drawAccounts(){
 const strip=$('accounts'),me=state?.user;strip.hidden=!me||!accounts.length;const now=JSON.stringify([locale,me?.id,me?.name,avatarVersion.get(me?.name),accounts]);if(now===accountsDrawn)return;accountsDrawn=now;if(!me)return;
 const all=[{id:me.id,name:me.name,unread:0},...accounts].sort((a,b)=>a.id-b.id);
 strip.replaceChildren(...all.map(a=>{
   const on=a.id===me.id,box=el('div','','account-tab'+(on?' active':'')),open=button('',()=>on?null:useAccount(a.id),'account-open');open.append(avatar(a.name,false),el('span',a.name));if(on)open.setAttribute('aria-current','true');if(a.unread)open.append(badge(a.unread,true));open.title=a.name;box.append(open);
   if(!on){const off=button('×',async()=>{if(!confirm(words('Déconnecter ce compte ?','Sign this account out?','Dieses Konto abmelden?','¿Cerrar la sesión de esta cuenta?','Disconnettere questo account?','Выйти из этого аккаунта?')))return;await api('signoff',{id:a.id});await keyStore('readwrite',s=>s.delete(a.id)).catch(()=>{});await seeAccounts()},'tab-close');off.setAttribute('aria-label',t('Déconnexion')+' · '+a.name);box.append(off)}
   return box
 }));
 const plus=ico('','plus',addAccount);plus.className='tab-plus';plus.title=addAccountText();plus.setAttribute('aria-label',addAccountText());strip.append(plus);if(tabs)placeWeb()
}
setInterval(seeAccounts,45000);
const disturbed=()=>!state?.user?.busy;
// Away after 15 minutes without a page in front.
let inFront=Date.now(),toldAway=false;
function checkAway(){
 if(document.hasFocus()&&!document.hidden)inFront=Date.now();
 const away=Date.now()-inFront>=(window.awayAfter||900000);if(!peer||!state?.user||away===toldAway)return;
 toldAway=away;api('away',{peer,on:away}).catch(()=>{toldAway=!away})
}
setInterval(checkAway,15000);addEventListener('focus',checkAway);document.addEventListener('visibilitychange',checkAway);
let waitingRead=null;
function tellRead(){
 const mark=waitingRead;clearTimeout(seenTimer);if(!mark)return;
 waitingRead=null;seenAt=Date.now();api('seen',mark).catch(()=>{readKey=''})
}
function markRead(){
 const feed=$('feed'),id=messages.at(-1)?.id;
 if(forumRoom()&&!topic&&state.user&&!document.hidden){
   // Reads the first messages shown. Answers stay unread until their thread is opened.
   for(const m of messages)if(state.unread?.some(x=>x.room===room&&x.thread===m.id)&&!openedThreads.has(m.id)){openedThreads.add(m.id);api('seen',{room,id:m.id}).then(updateUnread).catch(()=>{})}
   return
 }
 if(!id||!state.user||document.hidden||state.caps[room]||feed.scrollHeight-feed.scrollTop-feed.clientHeight>45)return;
 const key=room+'/'+id;if(readKey===key)return;
 readKey=key;if(waitingRead&&waitingRead.room!==room)tellRead();
 waitingRead={room,id};clearTimeout(seenTimer);
 state.unread=(state.unread||[]).filter(x=>x.room!==room||x.thread);titleCount();rooms();
 // At once when one opens a channel, then at most every five seconds while the talk goes on.
 if(Date.now()-seenAt>5000)tellRead();else seenTimer=setTimeout(tellRead,5000)
}
$('feed').addEventListener('scroll',markRead);
document.addEventListener('visibilitychange',markRead);
let callsAll=false;
function mentionText(parent,text){
 let start=0;
 for(const m of text.matchAll(/(?<![\w@])@([a-zA-Z0-9_.-]{3,24})(?![\w-])/g)){
   if(callsAll&&m[1].replace(/\.+$/,'').toLowerCase()==='everyone'){
     parent.append(smiles(text.slice(start,m.index)),el('span','@everyone','tag self'));start=m.index+9;continue
   }
   const raw=m[1],user=state.members?.find(x=>x.name.toLowerCase()===raw.toLowerCase()||x.name.toLowerCase()===raw.replace(/\.$/,'').toLowerCase());
   if(!user)continue;
   parent.append(smiles(text.slice(start,m.index)));
   const tag=button('@'+user.name,()=>profile(user.name),'tag');
   if(user.name===state.user?.name)tag.classList.add('self');
   parent.append(tag);start=m.index+user.name.length+1
 }
 parent.append(smiles(text.slice(start)))
}
function suggest(){
 const box=$('suggestions'),end=input.selectionStart;
 box.replaceChildren();box.hidden=true;
 // The commands of the bots that are here, at the start of a message.
 const order=!$('compose').hidden&&state.user&&input.value.slice(0,end).match(/^\/([\w-]{0,24})$/);
 if(order){
   const here=new Set((place?clubData.get(place)?.members||[]:homePeople()).map(m=>m.name)),found=(state.bots||[]).filter(b=>here.has(b.name)).flatMap(b=>b.commands.map(c=>({...c,bot:b.name}))).filter(c=>c.name.startsWith(order[1].toLowerCase())).slice(0,6);
   for(const c of found){const b=button('/'+c.name,()=>{input.setRangeText('/'+c.name+' ',0,end,'end');input.focus();input.oninput()});b.prepend(avatar(c.bot,false));b.append(el('small',c.about||c.bot));box.append(b)}
   box.hidden=!found.length;return
 }
 const match=input.value.slice(0,end).match(/(?:^|\s)@([\w.-]{0,24})$/);
 if(!match||!state.user||$('compose').hidden)return;
 const typed=match[1].toLowerCase(),all=moderates()&&'everyone'.startsWith(typed)?[{name:'everyone'}]:[];
 for(const {name} of [...all,...(place?clubData.get(place)?.members||[]:homePeople()).filter(x=>x.name.toLowerCase().startsWith(typed))].slice(0,5)){
   const b=button('@'+name,()=>{
     input.setRangeText('@'+name+' ',end-match[1].length-1,end,'end');
     input.focus();input.oninput()
   });
   if(all.length&&name==='everyone')b.append(el('small',words('prévient tout le monde','notifies everyone','benachrichtigt alle','avisa a todos','avvisa tutti','уведомляет всех')));
   else b.prepend(avatar(name,false));
   box.append(b)
 }
 box.hidden=!box.childElementCount
}
// Muted by this person: a community (its number) or a channel. Nothing is counted, nothing rings.
const mutedIn=id=>(myOrder().mute||[]).some(x=>x===id||x===clubIn(id));
const unreadIn=id=>state.access.includes(id)&&!mutedIn(id)?(state.unread||[]).filter(x=>x.room===id).reduce((n,x)=>n+x.n,0):0;
const pingIn=id=>!mutedIn(id)&&state.access.includes(id)&&(named.has(id)||(state.unread||[]).some(x=>x.room===id&&x.ping));
const badge=(n,ping)=>el('span',(ping?'@ ':'')+(n>99?'99+':n),ping?'unread ping':'unread');
function roomButton(id){
 const access=state.access.includes(id),count=unreadIn(id);
 const b=button('',()=>{if(!access)return notify('Réservé aux membres autorisés');drawer();location.hash=id});if(access)b.dataset.tab=id;
 if(!access)b.append(icon('lock'));
 const own=clubRoom(id);if(own?.emoji)b.append(el('span',own.emoji,'room-emoji'));else if(own?.forum)b.append(icon('chatOn'));
 const name=el('span',label(id));if(own?.color)name.style.color=readable(own.color);b.append(name);b.dataset.room=id;if(access&&arranges())b.title=w('orderHint');
 if(count)b.append(badge(count,pingIn(id)));
 const gear=roomGear(id);if(gear)b.append(gear);
 if(id===room){b.classList.add('active');b.setAttribute('aria-current','page')}
 return b;
}
// Pictures of the categories and of the voice rooms, always the same one for the same name.
// They are drawn by VIceLink-App/art/pictures. On one screen each is used once: see homePics, clubPics and freePicture.
const pictures=['avenue','world','workshop','drive','talk','core','cocktail','motel','arcade','voice','marina','flamingo','wheel','deep','swamp','bridge','flight','stage','storm','patrol','lighthouse','tape','diner','court','cinema','paint','pad'];
const zonePicture={Community:'avenue',International:'world',Resources:'workshop','Story Mode':'drive',VIceLink:'talk','VI-Engine':'core',Supporter:'cocktail',Archives:'motel',Developer:'arcade'};
const seatPictures=['voice','marina','flamingo','wheel','deep','swamp'];
const roomPicture={general:'bridge','community-share':'paint',screenshot:'lighthouse',music:'tape','fr-french':'flight','us-english':'diner','ro-romania':'storm',servers:'patrol',mods:'pad','story-mods':'cinema','discussion-spoil':'stage'};
// Each drawing has one picture for Dusk and one for Ocean; pages already open take the other when the look changes.
const picFile=name=>'/vl-pic-'+name+(document.documentElement.dataset.theme==='ocean'?'-ocean':'')+'.jpeg';
const picUrl=name=>'url('+picFile(name)+')';
addEventListener('vi-look',()=>{
 const turn=s=>s.replace(/(\/vl-pic-[a-z]+)(?:-ocean)?\.jpeg/g,(_,f)=>f+(document.documentElement.dataset.theme==='ocean'?'-ocean':'')+'.jpeg');
 for(const e of document.querySelectorAll('[style*="/vl-pic-"]'))e.setAttribute('style',turn(e.getAttribute('style')));
 for(const e of document.querySelectorAll('img[src*="/vl-pic-"]'))e.src=turn(e.getAttribute('src'))
});
const pictureNo=text=>[...text].reduce((n,c)=>(n*31+c.codePointAt(0))%99991,7);
const pictureOf=text=>pictures[pictureNo(text)%pictures.length];
// The first picture from `at` that is not on the screen yet. `used` starts again once all of them are.
function freePicture(at,used){
 if(pictures.every(p=>used.has(p)))used.clear();
 for(let i=0;;i++){const name=pictures[(at+i)%pictures.length];if(!used.has(name)){used.add(name);return name}}
}
// A channel's own band: none of those the list beside it shows.
function homePics(){
 const used=new Set([...Object.values(zonePicture),...seatPictures]),zones={},seats={};
 // By name, not by place: moving a channel or a room changes no picture.
 for(const g of Object.keys(state.groups).sort())zones[g]=zonePicture[g]||freePicture(pictureNo(g),used);
 Object.keys(state.caps).filter(id=>!clubIn(id)).sort((a,b)=>b.startsWith('voice-')-a.startsWith('voice-')||(a<b?-1:1)).forEach((id,i)=>seats[id]=seatPictures[i]||freePicture(pictureNo(id),used));
 return {zones,seats,bar:id=>roomPicture[id]||freePicture(pictureNo(id),new Set([...used]))}
}
function clubPics(c){
 const used=new Set(c.banner?[]:[clubDrawing(c)]),zones={},seats={},at=c.id*5;
 [...c.groups].sort((a,b)=>a.id-b.id).forEach((g,i)=>zones[g.id]=freePicture(at+i*4+3,used));
 c.rooms.filter(r=>r.cap).sort((a,b)=>a.id<b.id?-1:1).forEach((r,i)=>seats[r.id]=freePicture(at+i*4+1,used));
 return {zones,seats,bar:id=>freePicture(pictureNo(id),new Set(used))}
}
let seatsDrawn='';
// --- Order. The channels, categories and voice rooms of a place have one order, the same for everybody: only its staff
// moves them, and the server checks it again (action arrange). The order of the communities in the band is each person's own.
let carrying=null,redraw=false;
let pendingOrder=null,orderTimer=0;
const arranges=()=>ordinary()&&!!state.user&&!state.panel?.includes('view')&&(place?!!myClub(place)?.can.some(x=>x==='moderate'||x==='rooms'):!!state.arrange);
const myOrder=()=>pendingOrder||state.user?.order||{band:[]};
// `now` is the usual order, `mine` the kept one. What is not in the kept one stands behind the one it usually follows.
function arrange(now,mine){
 const out=mine.filter(x=>now.includes(x));
 now.forEach((x,i)=>{if(out.includes(x))return;let at=0;for(let k=i-1;k>=0;k--){const p=out.indexOf(now[k]);if(p>=0){at=p+1;break}}out.splice(at,0,x)});
 return out
}
const bandOrder=list=>arrange(list.map(c=>c.id),myOrder().band).map(id=>list.find(c=>c.id===id));
function keepBand(){
 const o=pendingOrder={...myOrder().off?{off:myOrder().off}:{},...myOrder().mute?{mute:myOrder().mute}:{},band:[...$('clubs').querySelectorAll('[data-club]')].map(n=>Number(n.dataset.club))};clearTimeout(orderTimer);
 orderTimer=setTimeout(async()=>{orderTimer=0;try{await api('order',{order:o});state.user.order=o}catch(e){notify(e.message)}if(pendingOrder===o)pendingOrder=null},500);
 orderDrawn()
}
const orderDrawn=()=>{seatsDrawn=bandDrawn='';rooms()};
// The lists are drawn again often: the keyboard focus stays on the same thing.
function heldFocus(){
 const at=document.activeElement,box=at?.closest('[data-room],[data-voice],[data-group],[data-club]');if(!box)return ()=>{};
 const mark=['room','voice','group','club'].find(k=>box.dataset[k]!==undefined),key=box.dataset[mark],inside=box!==at&&(mark==='group'?'summary':'.vcard');
 return ()=>{if(at.isConnected)return;const now=[...document.querySelectorAll('[data-'+mark+']')].find(n=>n.dataset[mark]===key);(inside&&now?.querySelector(inside)||now)?.focus({preventScroll:true})}
}
const mayMove=(kind,node)=>kind==='club'?!!state.user:arranges()&&(kind==='voice'||!$('rooms').dataset.fixed)&&(kind!=='room'||state.access.includes(node.dataset.room));
// Where something stands: its category, and what comes behind it.
function spotOf(kind,node){
 let next=node.nextElementSibling;const mark={room:'room',voice:'voice',zone:'group',club:'club'}[kind];
 while(next&&!next.dataset[mark])next=next.nextElementSibling;
 return {group:kind==='room'?node.closest('.zone').dataset.group:undefined,before:next?.dataset[mark]??null}
}
let lastMove=null,sending=0,moves=Promise.resolve();
const undoable=()=>lastMove?.place===place&&arranges();
function moveDone(kind,node,was){
 if(kind==='club')return keepBand();
 const item=node.dataset[kind==='zone'?'group':kind],move={place,kind,item,...spotOf(kind,node)};
 if(move.group===was.group&&move.before===was.before)return orderDrawn();
 lastMove={place,move:{place,kind,item,...was}};sendMove(move)
}
function undoButton(){
 const b=button('',()=>{const {move}=lastMove;lastMove=null;sendMove(move)},'order-back');b.append(icon('back'),el('span',w('orderUndo')));return b
}
// Shown here at once, then saved. The others learn it from the server, and this page reads the result again at the end.
function sendMove(move){
 showMove(move);orderDrawn();sending++;
 moves=moves.then(()=>api('arrange',move)).catch(e=>{lastMove=null;notify(e.message)}).then(async()=>{
   if(--sending)return;
   try{const fresh=await api('state');if(sending)return;state=fresh;clubData.delete(move.place);orderDrawn()}catch{}
 })
}
function showMove({place,kind,item,group,before}){
 const put=(list,x,fits=()=>true,key=x=>x)=>{const i=list.findIndex(o=>key(o)===before&&fits(o)),last=list.findLastIndex(fits);list.splice(i>=0?i:last>=0?last+1:list.length,0,x)};
 const take=(list,x)=>list.splice(list.indexOf(x),1);
 const voices=()=>{const ids=Object.keys(state.caps);take(ids,item);put(ids,item,id=>clubIn(id)===place);state.caps=Object.fromEntries(ids.map(id=>[id,state.caps[id]]))};
 if(place){
   const c=myClub(place),key=g=>'c'+place+':'+g.id;
   if(kind==='zone'){const g=c.groups.find(g=>key(g)===item);take(c.groups,g);put(c.groups,g,undefined,key)}
   else{const r=c.rooms.find(r=>r.id===item);take(c.rooms,r);if(kind==='room')r.group=c.groups.find(g=>key(g)===group).id;put(c.rooms,r,o=>!!o.cap===!!r.cap&&(!!r.cap||o.group===r.group),o=>o.id);if(kind==='voice')voices()}
 }else if(kind==='zone'){const name=item.slice(2);take(state.zones,name);put(state.zones,name,undefined,z=>'z:'+z)}
 else if(kind==='voice')voices();
 else{for(const ids of Object.values(state.groups))if(ids.includes(item))take(ids,item);put(state.groups[group.slice(2)]??=[],item,id=>!state.caps[id])}
}
const movable=[['room','#rooms [data-room]'],['zone','#rooms .zone>summary'],['voice','#voiceRooms [data-voice]'],['club','#clubs [data-club]']];
function gripOf(target){
 if(!target.closest||target.closest('.paint'))return null;
 for(const [kind,sel] of movable){const n=target.closest(sel);if(n)return !mayMove(kind,n)?null:{kind,node:kind==='zone'?n.parentElement:n}}
 return null
}
const moveName=({kind,node})=>kind==='zone'?node.querySelector('summary span')?.textContent:kind==='room'?label(node.dataset.room):kind==='voice'?label(node.dataset.voice):node.querySelector('.club-name')?.textContent;
// Puts what is carried where the pointer is. True when something changed place.
function carryTo(x,y){
 const {kind,node}=carrying,under=document.elementFromPoint(x,y);if(!under)return false;
 const was=[node.parentElement,node.nextSibling];
 const beside=(n,across)=>{const r=n.getBoundingClientRect();n[(across?x>r.left+r.width/2:y>r.top+r.height/2)?'after':'before'](node)};
 const swap=(sel,across)=>{const n=under.closest(sel);if(n&&n!==node)beside(n,across);return n};
 if(kind==='room'){
   if(!swap('#rooms [data-room]',true)){const zone=under.closest('#rooms .zone');if(zone&&!zone.contains(node)){zone.open=true;zone.querySelector('.chips').append(node)}}
 }else if(kind==='zone')swap('#rooms .zone',false);
 else if(kind==='voice')swap('#voiceRooms [data-voice]',false);
 else swap('#clubs [data-club]',true);
 return was[0]!==node.parentElement||was[1]!==node.nextSibling
}
let press=null,afterMove=0,follow=0;
function startCarry(at){
 const {kind,node,x,y}=press,r=node.getBoundingClientRect(),ghost=node.cloneNode(true);
 ghost.classList.add('carried');ghost.style.width=r.width+'px';ghost.style.maxHeight='240px';ghost.inert=true;
 document.body.append(ghost);node.classList.add('leaving');document.body.classList.add('carrying');
 carrying={kind,node,ghost,was:spotOf(kind,node),dx:x-r.left,dy:Math.min(y-r.top,220),moved:false,at};getSelection()?.removeAllRanges();moveCarry(at);
 // The list follows while the pointer stays near its edge.
 const list=kind==='club'?$('clubs'):kind==='voice'?$('right'):$('rooms');
 follow=setInterval(()=>{
   const r=list.getBoundingClientRect(),{x,y}=carrying.at,was=list.scrollTop+list.scrollLeft;
   if(kind==='club')list.scrollLeft+=x<r.left+40?-14:x>r.right-40?14:0;else list.scrollTop+=y<r.top+44?-14:y>r.bottom-44?14:0;
   if(was!==list.scrollTop+list.scrollLeft)moveCarry(carrying.at)
 },30)
}
function moveCarry(at){
 const {ghost,dx,dy}=carrying;carrying.at=at;ghost.style.translate=(at.x-dx)+'px '+(at.y-dy)+'px';
 if(carryTo(at.x,at.y))carrying.moved=true
}
function endCarry(keepIt){
 clearTimeout(press?.timer);press=null;if(!carrying)return;
 const {kind,node,ghost,moved,was}=carrying,late=redraw;clearInterval(follow);ghost.remove();node.classList.remove('leaving');document.body.classList.remove('carrying');carrying=null;redraw=false;afterMove=Date.now();
 if(keepIt&&moved)moveDone(kind,node,was);else if(moved||late)orderDrawn()
}
document.addEventListener('pointerdown',e=>{
 if(e.button||!e.isPrimary||press)return;const grip=gripOf(e.target);if(!grip)return;
 press={...grip,x:e.clientX,y:e.clientY,id:e.pointerId,touch:e.pointerType!=='mouse'};
 // A finger holds a moment first: a quick slide still scrolls the list.
 if(press.touch)press.timer=setTimeout(()=>{if(press){navigator.vibrate?.(15);startCarry({x:press.x,y:press.y})}},380)
});
document.addEventListener('pointermove',e=>{
 if(!press||e.pointerId!==press.id)return;const at={x:e.clientX,y:e.clientY};
 if(carrying)return moveCarry(at);
 const far=Math.hypot(at.x-press.x,at.y-press.y);
 if(press.touch){if(far>9){clearTimeout(press.timer);press=null}}else if(far>6)startCarry(at)
});
document.addEventListener('pointerup',e=>{if(press&&e.pointerId===press.id)endCarry(true)});
document.addEventListener('pointercancel',e=>{if(press&&e.pointerId===press.id)endCarry(false)});
window.addEventListener('blur',()=>endCarry(false));
document.addEventListener('touchmove',e=>{if(carrying)e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(carrying||press?.touch)e.preventDefault()});
// The click that ends a move opens nothing.
document.addEventListener('click',e=>{if(e.detail&&Date.now()-afterMove<60){e.preventDefault();e.stopPropagation()}},true);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&carrying){e.preventDefault();return endCarry(false)}
 if(!e.altKey||e.ctrlKey||e.metaKey||!/^Arrow/.test(e.key)||e.target.matches?.('input,textarea,select'))return;
 const grip=gripOf(e.target);if(!grip)return;
 const {kind,node}=grip,back=e.key==='ArrowUp'||e.key==='ArrowLeft',peer={zone:'.zone',club:'[data-club]',room:'[data-room]',voice:'[data-voice]'}[kind],near=back?node.previousElementSibling:node.nextElementSibling;
 e.preventDefault();const was=spotOf(kind,node);
 if(near?.matches(peer))near[back?'before':'after'](node);
 else if(kind==='room'){
   // At the end of its category, a channel goes on in the next one.
   const zones=[...$('rooms').querySelectorAll('.zone')],zone=zones[zones.indexOf(node.closest('.zone'))+(back?-1:1)];if(!zone)return;
   zone.open=true;zone.querySelector('.chips')[back?'append':'prepend'](node)
 }else return;
 const name=moveName(grip),spot=[...node.parentElement.children].filter(n=>n.matches(peer)).indexOf(node)+1,
   again={zone:()=>[...document.querySelectorAll('#rooms .zone')].find(z=>z.dataset.group===node.dataset.group)?.querySelector('summary'),room:()=>[...document.querySelectorAll('#rooms [data-room]')].find(b=>b.dataset.room===node.dataset.room),
     voice:()=>{const n=[...document.querySelectorAll('#voiceRooms [data-voice]')].find(b=>b.dataset.voice===node.dataset.voice);return n?.querySelector('.vcard')||n},club:()=>document.querySelector('#clubs [data-club="'+node.dataset.club+'"]')}[kind];
 moveDone(kind,node,was);again()?.focus();$('order-said').textContent=w('orderMoved',name,spot)
});
// Not a word for half an hour in a call: a sleepy face beside the name.
const idleWord=()=>words('Absent : n’a rien dit depuis 30 minutes','Away: has said nothing for 30 minutes','Abwesend: seit 30 Minuten nichts gesagt','Ausente: no ha hablado en 30 minutos','Assente: non parla da 30 minuti','Отошёл: молчит уже 30 минут');
const idleFace=()=>{const e=el('span','😴','idle-face');e.title=idleWord();e.setAttribute('role','img');e.setAttribute('aria-label',idleWord());return e};
const heldWord=()=>words('Micro coupé par la modération','Microphone cut by the staff','Mikrofon von der Moderation stummgeschaltet','Micrófono silenciado por la moderación','Microfono disattivato dalla moderazione','Микрофон отключён модерацией');
function voiceCard(id){
 const people=state.voice.filter(v=>v.room===id),cap=state.caps[id];
 const b=button('',()=>{drawer();location.hash=id},'vcard'),top=el('span'),seats=el('span','','seats');
 const own=myClub(place);setArt(b,id,picUrl((own?clubPics(own):homePics()).seats[id]||pictureOf(id)));
 const look=clubRoom(id),name=el('b',(look?.emoji?look.emoji+' ':'')+label(id));if(look?.color)name.style.color=readable(look.color);
 top.append(name,el('small',cap===99?people.length+' · ∞':people.length+' / '+cap));
 for(const v of people){const a=el('span','','seat'),mic=el('span','','seat-mic');a.dataset.seat=v.id;a.title=v.name;a.classList.toggle('off',!!v.muted);mic.append(icon(v.muted?'off':'mic'));a.append(avatar(v.name,false),mic);if(v.idle){a.append(idleFace());a.title=v.name+' · '+idleWord()}if(v.held){a.classList.add('held');a.title=v.name+' · '+heldWord()}seats.append(a)}
 for(let i=people.length;i<(cap===99?Math.min(16,people.length+1):cap);i++)seats.append(el('i'));
 const gear=roomGear(id);if(gear)top.append(gear);b.append(top,seats);b.setAttribute('aria-label',label(id)+' '+people.length+(cap===99?'':' / '+cap));
 b.classList.toggle('active',id===room);b.classList.toggle('joined',id===joined);if(arranges())b.title=w('orderHint');
 if(!canPaint(id)){b.dataset.voice=id;return b}
 const box=el('div','','vbox');box.dataset.voice=id;box.append(b,paintButton(id,label(id),b.style.getPropertyValue('--pic')));return box
}
// "Wear the community's theme", where it is offered and not imposed.
function wearButton(id,theme){
 if(!theme||theme.force)return null;const worn=saved('vl-worn',[]),on=worn.includes(id),b=button('',()=>{keep('vl-worn',JSON.stringify(on?worn.filter(x=>x!==id):[...worn,id].slice(-100)));applyLook();rooms()},'club-wear');
 b.append(icon('image'),el('span',on?words('Remettre mon thème','Back to my theme','Mein Design zurück','Volver a mi tema','Torna al mio tema','Вернуть мою тему'):words('Mettre le thème de la communauté','Wear the community’s theme','Community-Design tragen','Usar el tema de la comunidad','Usa il tema della community','Включить тему сообщества')));return b
}
function rooms(){
 if(carrying){redraw=true;return}
 const focus=heldFocus(),nav=$('rooms'),pos=nav.scrollTop,filter=$('filter').value.trim().toLowerCase();
 const old=new Map([...nav.querySelectorAll('details')].map(d=>[d.dataset.group,d.open]));
 nav.replaceChildren();drawBand();drawTabs();
 nav.dataset.fixed=filter?'1':'';document.body.classList.toggle('arranges',arranges());
 if(place&&myClub(place))clubRail(nav,filter,old);
 else{
   const drawn=homePics().zones;
   if(runsHome()&&!filter){const b=button('',()=>homeCentre(),'centre-open');b.append(icon('gear'),el('span',w('manage')));nav.append(b)}
   if(state.user&&!filter){const wear=wearButton(0,state.homeCard?.theme);if(wear)nav.append(wear)}
   for(const group of state.zones){
     const ids=(state.groups[group]||[]).filter(id=>!state.caps[id]&&id!=='clips'),found=ids.filter(id=>(group+' '+t(group)+' '+id+' '+label(id)).toLowerCase().includes(filter));
     if(found.length||!filter)nav.append(zoneBox('z:'+group,t(group),found,picUrl(drawn[group]),!!filter||(old.get('z:'+group)??true)))
   }
 }
 if(!nav.children.length)nav.append(el('p',t('Aucun résultat')));
 if(!filter&&undoable()&&lastMove.move.kind!=='voice')nav.append(undoButton());
 nav.scrollTop=pos;
 // Drawn again only when something changed, so that the pictures do not blink at every arrival.
 const voices=Object.keys(state.caps).filter(id=>state.access.includes(id)&&clubIn(id)===place),undo=undoable()&&lastMove.move.kind==='voice';
 $('sounds').hidden=!voices.length;
 const now=JSON.stringify([locale,room,joined,arranges(),undo,voices.map(id=>[id,label(id),state.caps[id],state.art?.[id],canPaint(id)]),state.voice.map(v=>[v.id,v.room,v.name,v.muted,avatarVersion.get(v.name)])]);
 if(now!==seatsDrawn){seatsDrawn=now;$('voiceRooms').replaceChildren(...voices.map(voiceCard),...undo?[undoButton()]:[])}
 focus()
}
$('filter').oninput=rooms;
const tr=(fr,en)=>locale==='en'?en:t(fr);
const mediaBase='/api/visocial/';
const formats='image/jpeg,image/png,image/gif,image/webp';
const films='video/mp4,video/quicktime,video/webm,video/x-matroska,.mp4,.mov,.m4v,.webm,.mkv';
const isFilm=file=>/^video\//.test(file.type)||/\.(mp4|mov|m4v|webm|mkv)$/i.test(file.name||'');
// Films and heavy GIFs: the owner of the site only, for her account and the official community (visocial.mjs, big).
const bigOk=()=>state?.user?.role==='admin';
const bigPicker=fn=>picker(fn,bigOk());
function picker(fn,heavy){
 const file=el('input');file.type='file';file.accept=formats+(heavy?','+films:'');
 file.onchange=()=>{if(file.files[0])fn(file.files[0])};
 file.click()
}
async function readPicture(file,limit){
 if(!formats.split(',').includes(file.type)||file.size>limit*1048576)throw Error('format');
 const img=new Image(),url=URL.createObjectURL(file);
 try{img.src=url;await img.decode();if(img.naturalWidth*img.naturalHeight>32000000)throw Error('dimensions')}
 finally{URL.revokeObjectURL(url)}
 return new Promise((resolve,reject)=>{
  const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=reject;reader.readAsDataURL(file);
 })
}
function badPic(max){notify(tr('Image invalide ou trop grande','Invalid or oversized image')+' · JPG, PNG, GIF, WebP · '+max+' MB')}
const heavyNote=()=>words('Vidéo 150 Mo, GIF 100 Mo','Video 150 MB, GIF 100 MB','Video 150 MB, GIF 100 MB','Vídeo 150 MB, GIF 100 MB','Video 150 MB, GIF 100 MB','Видео 150 МБ, GIF 100 МБ');
// Why a film, a GIF or a banner was not taken.
function badBig(e,max=25){
 if(e?.message==='stopped')return;
 if(!bigOk())return badPic(max);
 if(e?.message==='film')return notify(words('Cette vidéo ne se lit pas ici. Convertis-la en MP4 (H.264).','This video does not play here. Convert it to MP4 (H.264).','Dieses Video läuft hier nicht. Wandle es in MP4 (H.264) um.','Este vídeo no se reproduce aquí. Conviértelo a MP4 (H.264).','Questo video non si riproduce qui. Convertilo in MP4 (H.264).','Это видео здесь не воспроизводится. Преобразуй его в MP4 (H.264).'));
 if(e?.status&&e.status!==413&&e.status!==415)return notify(e.message);
 notify(words('Fichier refusé ou trop lourd','File refused or too large','Datei abgelehnt oder zu groß','Archivo rechazado o demasiado grande','File rifiutato o troppo grande','Файл отклонён или слишком большой')+' · MP4, MOV, WebM, GIF, JPG, PNG · '+heavyNote())
}
const filmUrl=url=>/[#&]film$/.test(url);
function filmNode(src,controls){
 const v=el('video');v.src=src;v.playsInline=true;v.preload='metadata';
 if(controls)v.controls=true;else{v.muted=v.loop=true;v.tabIndex=-1;v.setAttribute('aria-hidden','true');v.disablePictureInPicture=true}
 return v
}
// A film or a heavy GIF leaves in pieces. The bar at the bottom says how far it is and can stop it.
async function sendBig(file,going=()=>true,told,clip=false){
 const film=isFilm(file),url=URL.createObjectURL(file);
 try{
   if(!film&&file.type!=='image/gif'||file.size>(film?150:100)*1048576)throw Error('format');
   if(film)await new Promise((ok,no)=>{const v=el('video'),end=setTimeout(()=>no(Error('film')),15000);v.muted=true;v.preload='metadata';v.onloadeddata=()=>{clearTimeout(end);v.videoWidth?ok():no(Error('film'));v.removeAttribute('src');v.load()};v.onerror=()=>{clearTimeout(end);no(Error('film'))};v.preload='auto';v.src=url});
   else{const img=new Image();img.src=url;await img.decode()}
 }finally{URL.revokeObjectURL(url)}
 let stop=false;const bar=el('div','','sending'),text=el('span'),line=el('progress');line.max=100;line.value=0;
 const paint=n=>{line.value=n;const t=words('Envoi','Sending','Senden','Enviando','Invio','Отправка')+' · '+Math.floor(n)+' %';text.textContent=t;told?.(t)};
 if(!told){bar.append(text,line,button('×',()=>stop=true));($('modal').open?$('modal'):document.body).append(bar)}paint(0);
 try{
   const {id,part}=await api('big',{size:file.size,...(clip?{clip:true}:{})});
   for(let at=0;at<file.size;at+=part){
     const put=()=>fetch(mediaBase+'big-piece?id='+id+'&at='+at,{method:'POST',headers:{'Content-Type':'application/octet-stream','X-VIMP':'visocial'},body:file.slice(at,at+part)});
     let res;
     for(let again=0;again<5;again++){
       if(stop||!going())throw Error('stopped');
       res=await put().catch(()=>null);if(res&&res.status<500&&res.status!==429)break;
       await new Promise(r=>setTimeout(r,1500*(again+1)))
     }
     if(!res?.ok)throw Object.assign(Error('Service indisponible'),{status:res?.status||503});
     paint(Math.min(100,(at+part)/file.size*100))
   }
   if(stop||!going())throw Error('stopped');
   return {big:id}
 }finally{bar.remove()}
}
Object.assign(paths,{start:'M7 4L20 12L7 20Z',popout:'M14 4H20V10M20 4L12 12M18 14V20H4V6H10',popin:'M20 10H14V4M14 10L21 3M18 14V20H4V6H10',shrink:'M4 14H10V20M20 10H14V4M14 10L20 4M10 14L4 20',grow:'M14 4H20V10M10 20H4V14M20 4L14 10M4 20L10 14'});
const avatarVersion=new Map();
function avatar(name,interactive=true){
 const box=el(interactive?'button':'span',name.slice(0,2).toUpperCase(),'avatar');
 if(interactive){box.type='button';box.onclick=()=>profile(name);box.title=name}
 box.dataset.avatar=name;
 const look=state?.looks?.[name];
 if(look?.frame)box.dataset.frame=look.frame;
 if(look?.shape)box.dataset.shape=look.shape;
 const img=new Image();img.alt='';img.loading='lazy';img.style.opacity='0';
 img.onload=()=>{img.style.opacity='1';box.replaceChildren(img)};
 img.onerror=()=>img.remove();box.append(img);
 img.src=mediaBase+'avatar?name='+encodeURIComponent(name)+'&v='+(avatarVersion.get(name)||0);
 return box
}
Object.assign(paths,{cube:'M12 2L21 7V17L12 22L3 17V7ZM3 7L12 12L21 7M12 12V22M7.500 4.500L16.500 9.500',sword:'M20 3L9 14M20 3V7L11 16M20 3H16L7 12M5 12L12 19M8.500 15.500L4 20',ball:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 7L16.500 10.500L15 15.500H9L7.500 10.500ZM12 7V2.500M16.500 10.500L21 9M15 15.500L18 20M9 15.500L6 20M7.500 10.500L3 9',gauge:'M4 18a9 9 0 1 1 16 0M12 14L16 8M12 14h.01',pad:'M7 7H17Q21 7 22 14Q22.5 19 20 19Q18 19 16 15H8Q6 19 4 19Q1.5 19 2 14Q3 7 7 7ZM8 9.5V12.5M6.5 11H9.5M15.5 10h.01M17.5 12h.01',globe:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M2 12H22M12 2Q5.5 12 12 22Q18.5 12 12 2',back:'M15 4L7 12L15 20',next:'M9 4L17 12L9 20',again:'M20 12a8 8 0 1 1-2.4-5.7M20 3V8H15',plus:'M12 4V20M4 12H20',box:'M12 2L21 7V17L12 22L3 17V7ZM3 7L12 12L21 7M12 12V22',pin:'M9 3H15L14 10L18 14H6L10 10ZM12 14V21',compass:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M15.5 8.5L13.5 13.5L8.5 15.5L10.5 10.5Z',home:'M3 11L12 4L21 11M5 10V20H19V10',megaphone:'M3 10V14H7L15 19V5L7 10ZM19 9Q21 12 19 15',check:'M4 12L10 18L20 6',crown:'M3 8L7 13L12 5L17 13L21 8L19 19H5Z',eye:'M2 12Q7 5 12 5T22 12Q17 19 12 19T2 12M15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',keyboard:'M2 6H22V18H2ZM6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14H18',image:'M3 5H21V19H3ZM3 16L9 11L13 15L16 12L21 16M15 9h.01',gear:'M10.4 5.1L10.5 2.4L13.5 2.4L13.6 5.1L15.8 6.0L17.7 4.2L19.8 6.3L18.0 8.2L18.9 10.4L21.6 10.5L21.6 13.5L18.9 13.6L18.0 15.8L19.8 17.7L17.7 19.8L15.8 18.0L13.6 18.9L13.5 21.6L10.5 21.6L10.4 18.9L8.2 18.0L6.3 19.8L4.2 17.7L6.0 15.8L5.1 13.6L2.4 13.5L2.4 10.5L5.1 10.4L6.0 8.2L4.2 6.3L6.3 4.2L8.2 6.0ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',up:'M6 15L12 9L18 15',down:'M6 9L12 15L18 9',
 screen:'M2 4H22V18H2ZM8 22H16M12 18V22M12 15V7M8 11L12 7L16 11',stopShare:'M5 5H19V19H5Z',
 chatOff:'M2 2L22 22M4 5H3V18H6V22L10 18H16M9 4H21V16',
 chatOn:'M3 4H21V18H10L6 22V18H3Z M7 11H17',
 kick:'M14 8a4 4 0 1 1-8 0a4 4 0 1 1 8 0M3 21v-2q0-5 7-5q4 0 5 2M16 11h6m-3-3 3 3-3 3',
 ban:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M5 5l14 14'
});
const words=(fr,en,de,es,it,ru)=>({fr,en,de,es,it,ru})[locale];
const dmTitle=()=>words('Messages privés','Direct messages','Direktnachrichten','Mensajes privados','Messaggi privati','Личные сообщения');
localize();
// --- Private messages: end-to-end encryption -----------------------------------------------------------
// Each account has a pair of keys. The private one stays on this device, unreadable even for this page (it can only be
// used), and a copy locked by the password waits on the site for the other devices. The site never sees the text.
// The form of a message is described in visocial.mjs: change both together.
const subtle=globalThis.crypto?.subtle,ecdh={name:'ECDH',namedCurve:'P-256'},utf8=new TextEncoder(),flat=new Uint8Array(12);
const b64=b=>btoa(Array.from(new Uint8Array(b),c=>String.fromCharCode(c)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const raw=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const join2=(a,b)=>{const out=new Uint8Array(a.byteLength+b.byteLength);out.set(new Uint8Array(a));out.set(new Uint8Array(b),a.byteLength);return out};
// The keys of this device.
function keyStore(mode,fn){
 return new Promise((done,fail)=>{
   const open=indexedDB.open('vicelink',1);open.onupgradeneeded=()=>open.result.createObjectStore('keys');open.onerror=()=>fail(open.error);
   open.onsuccess=()=>{const base=open.result,job=base.transaction('keys',mode),ask=fn(job.objectStore('keys'));job.oncomplete=()=>{base.close();done(ask?.result)};job.onerror=()=>{base.close();fail(job.error)}}
 })
}
const passwordLock=async(password,salt)=>subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},await subtle.importKey('raw',utf8.encode(password),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
async function lockBox(password,pkcs8,pub){
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 return {salt:b64(salt),box:b64(join2(iv,await subtle.encrypt({name:'AES-GCM',iv,additionalData:utf8.encode(pub)},await passwordLock(password,salt),pkcs8)))}
}
async function openBox(password,{box,salt,pub}){const all=raw(box);return subtle.decrypt({name:'AES-GCM',iv:all.slice(0,12),additionalData:utf8.encode(pub)},await passwordLock(password,raw(salt)),all.slice(12))}
let myKey,siteKey;
// "ready", "locked" (the key exists, this device does not have it) or "none" (this account never had one).
async function keyState(){
 siteKey=(await api('keys')).key;
 if(myKey?.id===siteKey?.id&&myKey)return 'ready';
 myKey=siteKey&&await keyStore('readonly',s=>s.get(state.user.id)).catch(()=>null);
 if(myKey&&myKey.id===siteKey.id)return 'ready';
 myKey=undefined;return siteKey?'locked':'none'
}
async function holdKey(id,pkcs8,uid){
 myKey={id,key:await subtle.importKey('pkcs8',pkcs8,ecdh,false,['deriveBits'])};
 await keyStore('readwrite',s=>s.put(myKey,uid)).catch(()=>{})
}
// With the password at hand (sign-in, or asked once): takes the key back, or makes the first one.
async function unlockKeys(password,reset=false,as){
 if(!subtle)return;
 const uid=as||state?.user?.id||(await api('state')).user.id,{key}=await api('keys');
 if(key&&!reset)return holdKey(key.id,await openBox(password,key),uid);
 const pair=await subtle.generateKey(ecdh,true,['deriveBits']),pub=b64(await subtle.exportKey('raw',pair.publicKey)),pkcs8=await subtle.exportKey('pkcs8',pair.privateKey);
 const made=await api('keys',{password,pub,reset,...await lockBox(password,pkcs8,pub)});
 siteKey=made.key;await holdKey(made.key.id,pkcs8,uid)
}
const forgetKeys=()=>{myKey=undefined;dropPictures();carried?.postMessage('FORGET');return keyStore('readwrite',s=>s.delete(state?.user?.id||0)).catch(()=>{})};
async function changePassword(values){
 const {key}=await api('keys');
 // Wrong current password: the site says so.
 const keys=key?{id:key.id,...await lockBox(values.next,await openBox(values.old,key).catch(()=>{throw Error('Identifiants incorrects ou session expirée')}),key.pub)}:undefined;
 await api('password',{...values,keys});await forgetKeys()
}
const messageLock=async(shared,salt,use)=>subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt,info:utf8.encode('vicelink-dm-1')},await subtle.importKey('raw',shared,'HKDF',false,['deriveKey']),{name:'AES-GCM',length:256},false,[use]);
async function sealMessage(text,peerId,peerKey){
 const once=await subtle.generateKey(ecdh,true,['deriveBits']),pub=new Uint8Array(await subtle.exportKey('raw',once.publicKey)),key=crypto.getRandomValues(new Uint8Array(32)),iv=crypto.getRandomValues(new Uint8Array(12)),locks=[];
 for(const k of [siteKey,peerKey]){
   const shared=await subtle.deriveBits({name:'ECDH',public:await subtle.importKey('raw',raw(k.pub),ecdh,false,[])},once.privateKey,256);
   locks.push(b64(await subtle.encrypt({name:'AES-GCM',iv:flat},await messageLock(shared,pub,'encrypt'),key)))
 }
 const body=await subtle.encrypt({name:'AES-GCM',iv,additionalData:utf8.encode(state.user.id+':'+peerId)},await subtle.importKey('raw',key,'AES-GCM',false,['encrypt']),utf8.encode(text));
 return ['e1',siteKey.id,peerKey.id,b64(pub),...locks,b64(join2(iv,body))].join('.')
}
const opened=new Map();
async function openMessage(id,body,sender,receiver){
 if(!body.startsWith('e1.'))return body;
 // By what is encrypted, not by its number: a message can be changed.
 if(opened.has(body))return opened.get(body);
 let text='🔒 '+words('Message illisible : il a été écrit pour une autre clé.','Unreadable message: it was written for another key.','Nachricht nicht lesbar: Sie wurde für einen anderen Schlüssel geschrieben.','Mensaje ilegible: se escribió para otra clave.','Messaggio illeggibile: è stato scritto per un’altra chiave.','Сообщение не прочитать: оно написано для другого ключа.');
 try{
   const [,from,to,pub,forSender,forReceiver,rest]=body.split('.'),mine=[from,to].indexOf(String(myKey.id));
   const shared=await subtle.deriveBits({name:'ECDH',public:await subtle.importKey('raw',raw(pub),ecdh,false,[])},myKey.key,256),all=raw(rest);
   const key=await subtle.decrypt({name:'AES-GCM',iv:flat},await messageLock(shared,raw(pub),'decrypt'),raw([forSender,forReceiver][mine]));
   text=new TextDecoder().decode(await subtle.decrypt({name:'AES-GCM',iv:all.slice(0,12),additionalData:utf8.encode(sender+':'+receiver)},await subtle.importKey('raw',key,'AES-GCM',false,['decrypt']),all.slice(12)));
   if(opened.size>3000)opened.clear();opened.set(body,text)
 }catch{}
 return text
}
// Asked once on a device that was already signed in.
function askPassword(how,then){
 const page=el('div','','club-share'),none=how==='none';
 page.append(el('p',none?words('Tes messages privés sont maintenant chiffrés : seuls toi et la personne à qui tu écris peuvent les lire. Entre ton mot de passe une fois pour créer ta clé.','Your private messages are now encrypted: only you and the person you write to can read them. Enter your password once to create your key.','Deine privaten Nachrichten sind jetzt verschlüsselt: Nur du und die andere Person können sie lesen. Gib einmal dein Passwort ein, um deinen Schlüssel zu erstellen.','Tus mensajes privados ahora están cifrados: solo tú y la otra persona podéis leerlos. Escribe tu contraseña una vez para crear tu clave.','I tuoi messaggi privati ora sono cifrati: solo tu e l’altra persona potete leggerli. Inserisci la password una volta per creare la chiave.','Личные сообщения теперь зашифрованы: их можете прочитать только ты и собеседник. Введи пароль один раз, чтобы создать ключ.')
   :words('Entre ton mot de passe pour lire tes messages privés sur cet appareil.','Enter your password to read your private messages on this device.','Gib dein Passwort ein, um deine privaten Nachrichten auf diesem Gerät zu lesen.','Escribe tu contraseña para leer tus mensajes privados en este dispositivo.','Inserisci la password per leggere i messaggi privati su questo dispositivo.','Введи пароль, чтобы читать личные сообщения на этом устройстве.')),
   form([['password','Mot de passe','','password',128,1]],words('Continuer','Continue','Weiter','Continuar','Continua','Продолжить'),async({password})=>{
     try{await unlockKeys(password)}catch(e){return notify(e.status?e.message:'Identifiants incorrects ou session expirée')}
     return then()
   }));
 show(dmTitle(),page)
}
async function withKeys(then){
 if(!subtle)return notify('Service indisponible');
 const how=await keyState();return how==='ready'?then():askPassword(how,then)
}
let dmSerial=0,dmList=[],dmWith=0,dmView='talks';
const dmWords={
 talks:['Discussions','Chats','Chats','Conversaciones','Chat','Беседы'],friends:['Amis','Friends','Freunde','Amigos','Amici','Друзья'],
 add:['Ajouter en ami','Add friend','Als Freund hinzufügen','Añadir amigo','Aggiungi amico','Добавить в друзья'],addPlace:['Pseudo de la personne','Their username','Benutzername der Person','Nombre de la persona','Nome utente della persona','Имя пользователя'],
 sent:['Demande envoyée','Request sent','Anfrage gesendet','Solicitud enviada','Richiesta inviata','Заявка отправлена'],isFriend:['Ami','Friend','Freund','Amigo','Amico','Друг'],
 asks:['Demandes reçues','Requests received','Erhaltene Anfragen','Solicitudes recibidas','Richieste ricevute','Входящие заявки'],asked:['Demandes envoyées','Requests sent','Gesendete Anfragen','Solicitudes enviadas','Richieste inviate','Исходящие заявки'],
 accept:['Accepter','Accept','Annehmen','Aceptar','Accetta','Принять'],refuse:['Refuser','Refuse','Ablehnen','Rechazar','Rifiuta','Отклонить'],cancel:['Annuler','Cancel','Abbrechen','Cancelar','Annulla','Отменить'],drop:['Retirer des amis','Remove friend','Freund entfernen','Quitar de amigos','Rimuovi dagli amici','Удалить из друзей'],
 online:['En ligne','Online','Online','En línea','Online','В сети'],offline:['Hors ligne','Offline','Offline','Sin conexión','Offline','Не в сети'],
 noFriend:['Aucun ami pour l’instant. Tape un pseudo pour envoyer une demande.','No friends yet. Type a username to send a request.','Noch keine Freunde. Gib einen Benutzernamen ein, um eine Anfrage zu senden.','Aún no tienes amigos. Escribe un nombre para enviar una solicitud.','Ancora nessun amico. Scrivi un nome utente per inviare una richiesta.','Пока нет друзей. Введи имя, чтобы отправить заявку.'],
 noTalk:['Aucune discussion. Choisis un ami ou ouvre le profil d’un membre.','No chats. Choose a friend or open a member’s profile.','Keine Chats. Wähle einen Freund oder öffne ein Profil.','No hay conversaciones. Elige un amigo o abre un perfil.','Nessuna chat. Scegli un amico o apri un profilo.','Бесед нет. Выбери друга или открой профиль участника.'],
 pick:['Choisis une discussion','Choose a chat','Wähle einen Chat','Elige una conversación','Scegli una chat','Выбери беседу'],
 unknown:['Personne ne porte ce pseudo.','Nobody has this username.','Niemand hat diesen Benutzernamen.','Nadie tiene ese nombre.','Nessuno ha questo nome utente.','Такого пользователя нет.'],already:['C’est déjà fait : regarde ta liste.','Already done: check your list.','Schon erledigt: Sieh in deiner Liste nach.','Ya está hecho: mira tu lista.','Già fatto: guarda la tua lista.','Уже сделано: проверь список.'],
 wants:['{0} veut t’ajouter en ami.','{0} wants to add you as a friend.','{0} möchte dein Freund sein.','{0} quiere añadirte como amigo.','{0} vuole aggiungerti agli amici.','{0} хочет добавить тебя в друзья.'],
 safe:['Chiffré de bout en bout : seuls toi et {0} pouvez lire cette discussion.','End-to-end encrypted: only you and {0} can read this chat.','Ende-zu-Ende-verschlüsselt: Nur du und {0} können diesen Chat lesen.','Cifrado de extremo a extremo: solo tú y {0} podéis leer esta conversación.','Cifrato end-to-end: solo tu e {0} potete leggere questa chat.','Сквозное шифрование: беседу читаете только ты и {0}.'],
 write:['Écrire à {0}','Message {0}','Nachricht an {0}','Escribir a {0}','Scrivi a {0}','Написать {0}'],today:['Aujourd’hui','Today','Heute','Hoy','Oggi','Сегодня'],yesterday:['Hier','Yesterday','Gestern','Ayer','Ieri','Вчера']
};
const dw=(key,value)=>dmWords[key][Object.keys(locales).indexOf(locale)].replace('{0}',value??'');
const isOnline=name=>state.online.includes(name);
// The game somebody plays, told by their launcher.
// Ours come from the engine; the others from the application, by the list of the site (games.mjs).
let gameKinds=null,kindsAsked=null;
const askKinds=()=>kindsAsked??=api('games').then(l=>{gameKinds=new Map(l.map(g=>[g[1],g[2]]))}).catch(()=>{});
const gameName=mode=>mode==='solo'?'VI - Single Player':mode==='vimp'?'VI - Multiplayer':mode||'';
// The icon of the game itself, when it is known; a drawing of ours until then.
const noIcon=new Map();
function gameArt(mode){
 if(mode==='solo'||mode==='vimp'){
   const mark=el('span','','game-art vi-activity '+mode),pic=new Image();
   pic.src=mode==='vimp'?'/vl-multi-mark.jpeg':'/vl-vi-mark.jpeg';pic.alt='';mark.append(pic);

   return mark
 }
 const box=el('span','','game-art'),draw=()=>{if(!box.querySelector('img'))box.replaceChildren(icon(gameKinds?.get(mode)||'pad'))};draw();if(!gameKinds)askKinds().then(draw);
 if(!(noIcon.get(mode)>Date.now())){const i=new Image();i.alt='';i.onload=()=>{box.replaceChildren(i);box.classList.add('real')};i.onerror=()=>noIcon.set(mode,Date.now()+60000);i.src=mediaBase+'game-icon?name='+encodeURIComponent(mode)}
 return box
}
const playWord=mode=>mode==='solo'?words('Joue en mode Histoire','Playing Story Mode','Spielt den Story-Modus','Juega al modo Historia','Gioca alla modalità Storia','Играет в режиме истории'):mode&&gameName(mode)?words('Joue à','Playing','Spielt','Juega a','Gioca a','Играет в')+' '+gameName(mode):'';
const hereOf=name=>isOnline(name)?state.moods?.[name]||'on':'',hereWord=here=>({on:words('En ligne','Online','Online','En línea','Online','В сети'),away:words('Absent','Away','Abwesend','Ausente','Assente','Нет на месте'),busy:words('Occupé','Busy','Beschäftigt','Ocupado','Occupato','Занят')})[here]||words('Hors ligne','Offline','Offline','Sin conexión','Offline','Не в сети');
const playsNow=name=>playWord(state.playing?.[name]);
function playTag(name,mode=state.playing?.[name]){const tag=el('small','','play-tag');tag.dataset.mode=mode;tag.title=playWord(mode);tag.append(gameArt(mode),el('span',gameName(mode)));return tag}
const asksWaiting=()=>(state.friends||[]).filter(f=>!f.ok&&!f.mine).length;
function dmBadge(){
 const n=dmList.reduce((sum,row)=>sum+row.unread,0)+asksWaiting();
 $('dmCount').textContent=n>99?'99+':String(n);$('dmCount').hidden=!n;titleCount()
}
async function dmRefresh(){
 if(!state.user)return;
 const seq=++dmSerial,items=await api('dm');
 if(seq!==dmSerial)return;
 dmList=items;dmBadge();if($('dmList'))drawInbox()
}
// A small face with a light when the person is there.
function presenceFace(name){const box=el('span','','face');box.dataset.here=hereOf(name);box.append(avatar(name,false));return box}
const shortTime=ts=>{const d=new Date(ts),now=new Date();return d.toDateString()===now.toDateString()?d.toLocaleTimeString(locale,{timeStyle:'short'}):d.toLocaleDateString(locale,{day:'2-digit',month:'2-digit'})};
function drawInbox(){
 const list=$('dmList');if(!list)return;
 const tabs=$('dmTabs'),asks=asksWaiting();tabs.replaceChildren();
 for(const [id,n] of [['talks',dmList.reduce((a,r)=>a+r.unread,0)],['friends',asks]]){const b=button('',()=>{dmView=id;drawInbox()});b.append(dw(id));if(n)b.append(badge(n));b.setAttribute('aria-pressed',String(dmView===id));tabs.append(b)}
 list.replaceChildren();$('friendAdd').hidden=dmView!=='friends';
 if(dmView==='friends')return drawFriends(list);
 const known=new Set(dmList.map(r=>r.id)),rows=[...dmList];
 // The person whose page was just opened has no message yet: shown at the top.
 if(dmWith&&!known.has(dmWith)){const name=nameOf(dmWith);if(name)rows.unshift({id:dmWith,name,unread:0,body:'',ts:0})}
 if(!rows.length)list.append(el('p',dw('noTalk'),'dm-none'));
 for(const row of rows){
   const b=button('',()=>location.hash='messages/'+row.id,'dmRow'),detail=el('span','','dm-said'),said=el('small',row.body.startsWith('e1.')?'🔒':row.body.slice(0,100));b.dataset.tab='messages/'+row.id;
   detail.append(el('strong',row.name),said);
   if(myKey&&row.body)openMessage(row.message,row.body,row.sender,row.sender===row.id?state.user.id:row.id).then(text=>said.textContent=(row.sender===state.user.id?words('Toi','You','Du','Tú','Tu','Ты')+' : ':'')+plainSmiles(text.replace(/\[gif:\w+\]/g,'GIF')).slice(0,100));
   b.append(presenceFace(row.name),detail);const end=el('span','','dm-end');if(row.ts)end.append(el('time',shortTime(row.ts)));if(row.unread)end.append(el('b',String(row.unread),'dmCount'));b.append(end);
   if(row.id===dmWith){b.classList.add('active');b.setAttribute('aria-current','true')}
   list.append(b)
 }
}
const nameOf=id=>dmList.find(r=>r.id===id)?.name||(state.friends||[]).find(f=>f.id===id)?.name||dmNames.get(id);
const dmNames=new Map();
async function friend(op,peer,name){
 try{await api('friend',{op,...(peer?{peer}:{name})});return true}
 catch(e){notify(e.status===404?dw('unknown'):e.status===409?dw('already'):e.message)}
}
function drawFriends(list){
 const all=state.friends||[],group=(title,people,tools)=>{
   if(!people.length)return;
   list.append(el('small',title+' · '+people.length,'dm-group'));
   for(const f of people){
     const row=el('div','','dmRow friend'),open=button('',()=>f.ok?location.hash='messages/'+f.id:profile(f.name),'friend-name');open.append(presenceFace(f.name),el('strong',f.name),nameBits(f.name));dmNames.set(f.id,f.name);
     row.append(open,...tools(f));list.append(row)
   }
 };
 const act=(title,key,op,cls)=>f=>{const b=ico('',key,()=>{if(op==='remove'&&f.ok&&!confirm(dw('drop')+' · '+f.name+' ?'))return;return friend(op,f.id)});b.title=dw(title);b.setAttribute('aria-label',dw(title)+' · '+f.name);if(cls)b.classList.add(cls);return b};
 group(dw('asks'),all.filter(f=>!f.ok&&!f.mine),f=>[act('accept','check','accept','yes')(f),act('refuse','remove','remove')(f)]);
 const friends=all.filter(f=>f.ok),drop=act('drop','remove','remove');
 group(dw('online'),friends.filter(f=>isOnline(f.name)),f=>[drop(f)]);group(dw('offline'),friends.filter(f=>!isOnline(f.name)),f=>[drop(f)]);
 group(dw('asked'),all.filter(f=>!f.ok&&f.mine),f=>[act('cancel','remove','remove')(f)]);
 if(!all.length)list.append(el('p',dw('noFriend'),'dm-none'))
}
// --- Files in the private messages: locked here with a key of their own, which travels inside the encrypted message only.
const dmFileMost=50*1048576,dmPictures={png:'image/png',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif'};
async function sendDmFile(id,file,tell){
 if(file.size>dmFileMost)throw Error(words('50 Mo au maximum.','50 MB at most.','Höchstens 50 MB.','50 MB como máximo.','Massimo 50 MB.','Не больше 50 МБ.'));if(!file.size)throw Error('Vérifie les champs');
 const key=crypto.getRandomValues(new Uint8Array(32)),iv=crypto.getRandomValues(new Uint8Array(12)),bytes=await file.arrayBuffer();
 const box=new Uint8Array(await subtle.encrypt({name:'AES-GCM',iv},await subtle.importKey('raw',key,'AES-GCM',false,['encrypt']),bytes)),{id:to,part}=await api('dm',{op:'file',peer:id,size:box.length});
 for(let at=0;at<box.length;at+=part){
   const put=()=>fetch(mediaBase+'dm-piece?id='+to+'&at='+at,{method:'POST',headers:{'Content-Type':'application/octet-stream','X-VIMP':'visocial'},body:box.subarray(at,at+part)});
   let res=await put().catch(()=>null);for(let again=1;again<4&&(!res||res.status>=500);again++){await new Promise(r=>setTimeout(r,1500*again));res=await put().catch(()=>null)}
   if(!res?.ok)throw Error('Service indisponible');tell(Math.min(100,Math.round((at+part)/box.length*100)))
 }
 const head=new Uint8Array(bytes.slice(0,12)),sign=String.fromCharCode(...head),kind=sign.startsWith('\x89PNG')?'png':sign.startsWith('\xff\xd8\xff')?'jpeg':sign.startsWith('GIF8')?'gif':sign.startsWith('RIFF')&&sign.slice(8)==='WEBP'?'webp':'';
 let name=file.name||'image.'+(kind||'bin');if(name.length>100)name=name.slice(0,80)+name.slice(-20);
 return '[file:'+to+':'+b64(key)+':'+b64(iv)+':'+file.size+':'+kind+':'+b64(utf8.encode(name))+']'
}
async function readDmFile([,id,key,iv,,kind]){
 const res=await fetch(mediaBase+'dm-file?id='+id);if(!res.ok)throw Error(words('Ce fichier n’est plus disponible.','This file is no longer available.','Diese Datei ist nicht mehr verfügbar.','Este archivo ya no está disponible.','Questo file non è più disponibile.','Этот файл больше недоступен.'));
 return new Blob([await subtle.decrypt({name:'AES-GCM',iv:raw(iv)},await subtle.importKey('raw',raw(key),'AES-GCM',false,['decrypt']),await res.arrayBuffer())],{type:dmPictures[kind]||'application/octet-stream'})
}
const dmShown=new Map();   // the pictures already read
function dmFileNode(m,ready){
 const name=fileName(m[6]),box=el('div','','dm-file'),size=Number(m[4]),risky=/\.(exe|msi|bat|cmd|com|scr|ps1|vbs|js|jse|wsf|hta|lnk|reg|jar|dll|asi|iso)$/i.test(name);
 const save=async()=>{
   if(risky&&!confirm(words('Ce fichier peut lancer un programme sur ton PC. Ne l’ouvre que si tu fais confiance à cette personne.','This file can run a program on your PC. Open it only if you trust this person.','Diese Datei kann ein Programm auf deinem PC starten. Öffne sie nur, wenn du dieser Person vertraust.','Este archivo puede ejecutar un programa en tu PC. Ábrelo solo si confías en esta persona.','Questo file può avviare un programma sul tuo PC. Aprilo solo se ti fidi di questa persona.','Этот файл может запустить программу на ПК. Открывай, только если доверяешь этому человеку.')))return;
   const url=URL.createObjectURL(await readDmFile(m)),a=el('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
 };
 const row=button('',async()=>{row.disabled=true;try{await save()}finally{row.disabled=false}},'dm-file-row'),said=el('span');said.append(el('b',name),el('small',sizeText(size)));row.append(icon('box'),said,icon('download'));
 if(!dmPictures[m[5]]||size>12*1048576){box.append(row);return box}
 const show=url=>{const img=new Image();img.alt=name;img.className='attachment';img.onload=()=>ready?.();img.onerror=()=>box.replaceChildren(row);img.src=url;const open=button('',()=>{const big=new Image();big.src=url;big.alt=name;big.className='dm-big';window.show(name,big,row)},'dm-picture');open.append(img);open.setAttribute('aria-label',name);box.replaceChildren(open)};
 if(dmShown.has(m[1])){show(dmShown.get(m[1]));return box}
 box.append(row);readDmFile(m).then(blob=>{if(dmShown.size>60){const [old,url]=dmShown.entries().next().value;dmShown.delete(old);URL.revokeObjectURL(url)}const url=URL.createObjectURL(blob);dmShown.set(m[1],url);show(url)}).catch(()=>{row.disabled=true;said.lastChild.textContent=words('Ce fichier n’est plus disponible.','This file is no longer available.','Diese Datei ist nicht mehr verfügbar.','Este archivo ya no está disponible.','Questo file non è più disponibile.','Этот файл больше недоступен.')});
 return box
}
// --- Calls between two friends: a voice room for them alone ("dm-3-12"), with the voice, the shared screen and the music of the others.
const callWith=id=>{const m=/^dm-(\d+)-(\d+)$/.exec(id||'');return m&&state?.user?Number(m[1])===state.user.id?Number(m[2]):Number(m[2])===state.user.id?Number(m[1]):0:0};
const callId=id=>'dm-'+Math.min(id,state.user.id)+'-'+Math.max(id,state.user.id);
const callw=k=>({call:words('Appeler','Call','Anrufen','Llamar','Chiama','Позвонить'),join:words('Rejoindre l’appel','Join the call','Anruf beitreten','Unirse a la llamada','Entra in chiamata','Войти в звонок'),rings:words('Ça sonne…','Ringing…','Es klingelt…','Sonando…','Squilla…','Вызов…'),on:words('En appel','In the call','Im Anruf','En llamada','In chiamata','В звонке'),
 comes:words('Appel de ','Call from ','Anruf von ','Llamada de ','Chiamata da ','Звонок от '),calls:words('t’appelle','is calling you','ruft dich an','te llama','ti chiama','звонит тебе'),yes:words('Répondre','Answer','Annehmen','Responder','Rispondi','Ответить'),no:words('Refuser','Decline','Ablehnen','Rechazar','Rifiuta','Отклонить'),said:words(' ne peut pas répondre.',' cannot answer.',' kann nicht antworten.',' no puede responder.',' non può rispondere.',' не может ответить.'),friends:words('Les appels sont pour les amis.','Calls are for friends.','Anrufe sind für Freunde.','Las llamadas son para amigos.','Le chiamate sono per gli amici.','Звонки только для друзей.')}[k]);
// The shared screens stand above the conversation during its call, and in the channel everywhere else.
function seatScreens(home=false){const at=!home&&joined&&callWith(joined)&&exploring==='messages'&&callWith(joined)===dmWith&&$('dmThread');if(at){if(at.previousSibling!==stageGrip)putStage(at);return true}if(screensGrid.parentNode!==$('chat'))putStage($('feed'));return false}
let ringing=null,callMet='';
function ringEnd(){if(!ringing)return;clearInterval(ringing.tick);clearTimeout(ringing.end);ringing.box.remove();ringing=null}
function ringStart({from,name,room:id}){
 if(joined===id)return;ringEnd();dmNames.set(from,name);
 const box=el('div','','call-card'),text=el('div'),yes=button(callw('yes'),async()=>{ringEnd();openDM(from,name);await join(id);controls()},'primary'),no=button(callw('no'),()=>{ringEnd();api('refuse',{room:id}).catch(()=>{})});
 text.append(el('b',name),el('small',callw('calls')));box.setAttribute('role','alertdialog');box.setAttribute('aria-label',callw('comes')+name);box.append(avatar(name),text,yes,no);document.body.append(box);if(box.showPopover){box.popover='manual';box.showPopover()}
 const sing=()=>{if(!state.user?.busy)joinChime()};sing();ringing={id,box,tick:setInterval(sing,2600),end:setTimeout(ringEnd,40000)};toast(callw('comes')+name,'VIceLink','messages/'+from,'call')
}
// The one who called left before the answer: the card goes with them.
const ringCheck=()=>{if(ringing&&!state.voice.some(v=>v.room===ringing.id))ringEnd()};
// --- The page of the private messages: people on the left, one conversation on the right.
function messagesPage(id=0){
 if(!state.user){leaveExplore();return auth()}
 const again=exploring==='messages';openShelf('messages');dmWith=id;
 const page=$('explore'),mark='messages '+locale;
 if(page.dataset.drawn!==mark||!$('dmList')){
   page.dataset.drawn=mark;
   const side=el('aside','','dm-side'),list=el('div'),tabs=el('div','','choices'),add=el('form','','search'),name=el('input'),go=el('button',dw('add')),main=el('section','','dm-main');
   list.id='dmList';tabs.id='dmTabs';add.id='friendAdd';main.id='dmMain';name.maxLength=24;name.required=true;name.placeholder=dw('addPlace');name.setAttribute('aria-label',dw('addPlace'));go.type='submit';add.append(icon('people'),name,go);
   add.onsubmit=async e=>{e.preventDefault();go.disabled=true;try{if(await friend('add',0,name.value.trim())){name.value='';notify(dw('sent'))}}finally{go.disabled=false}};
   side.append(el('h2',dmTitle()),tabs,add,list);page.replaceChildren(side,main)
 }
 $('dmList').after($('self'));
 page.prepend(voiceBar);page.classList.toggle('dm-open',!!id);
 if(!again||!id)$('dmMain').replaceChildren();
 if(!id)$('dmMain').append(Object.assign(el('div','','dm-empty'),{innerHTML:''}));
 if(!id){const box=$('dmMain').firstChild;box.append(icon('chatOn'),el('p',dw('pick')))}
 rooms();drawInbox();
 return withKeys(()=>{if(exploring!=='messages')return;if($('modal').open)$('modal').close();dmRefresh();if(id&&dmWith===id)return conversation(id)})
}
function inbox(){dmView=asksWaiting()&&!dmList.some(r=>r.unread)?'friends':'talks';if(location.hash==='#messages')messagesPage();else location.hash='messages'}
$('inbox').onclick=inbox;$('inbox').dataset.tab='messages';
$('options').onclick=()=>state?.user?settingsPanel('voice'):auth();
function openDM(id,name){
 dmNames.set(id,name);dmView='talks';$('modal').close();
 if(location.hash==='#messages/'+id)return messagesPage(id);location.hash='messages/'+id
}
function conversation(id){
 seatScreens(true);
 let name=nameOf(id)||'…';
 const main=$('dmMain'),top=el('div','','dmTop'),box=el('div'),form=el('form'),input=el('textarea'),send=el('button',t('Envoyer'),'primary'),who=button('',()=>profile(name),'dm-who'),status=el('small'),tools=el('div','','dm-tools');
 box.id='dmThread';form.id='dmForm';input.maxLength=2000;input.rows=1;input.required=true;
 const back=button('←',()=>location.hash='messages','mobile');back.setAttribute('aria-label',dmTitle());
 const block=button('',async()=>{if(!own&&!confirm(words('Bloquer','Block','Blockieren','Bloquear','Blocca','Заблокировать')+' '+name+' ?'))return;await api('dm',{peer:id,op:'block',blocked:!own});await load()}),pal=button('',()=>friend('add',id).then(ok=>ok&&heading()));
 function heading(){
   const line=(state.friends||[]).find(f=>f.id===id);who.replaceChildren(presenceFace(name),Object.assign(el('span'),{}));who.lastChild.append(el('strong',name),status);status.textContent=playsNow(name)||hereWord(hereOf(name));
   pal.replaceChildren(icon(line?.ok?'check':'plus'),el('span',line?.ok?dw('isFriend'):line?.mine?dw('sent'):line?dw('accept'):dw('add')));pal.disabled=!!line&&(!!line.ok||!!line.mine);
   const c=callId(id),mine=joined===c,there=state.voice.some(v=>v.room===c&&v.name===name),say=mine?t('Quitter'):there?callw('join'):callw('call');phone.hidden=!line?.ok;phone.classList.toggle('danger',mine);phone.classList.toggle('primary',!mine&&there);phone.replaceChildren(icon(mine?'leave':'phone'),el('span',say));phone.title=say;if(mine)status.textContent=there?callw('on'):callw('rings')
 }
 const phone=button('',()=>{const c=callId(id);if(joined===c)return leave();if(!(state.friends||[]).some(f=>f.id===id&&f.ok))return notify(callw('friends'));return join(c).then(()=>{controls();if(!state.voice.some(v=>v.room===c&&v.id!==peer))notify(callw('rings'))})},'dm-call');
 heading();top.append(back,who,phone,pal,block);
 const add=text=>{const at=input.selectionStart;input.setRangeText(text,at,input.selectionEnd,'end');input.focus();input.oninput()};
 const smile=button('🙂',()=>emojiPicker('Emoji',(e,own)=>{if(own)smilePicked.set(own.name,own.key);add(own?':'+own.name+': ':e)})),stick=button('',()=>stickerPicker(text=>deliver(text))),gif=button('GIF',()=>allowMedia(()=>gifPicker(gifId=>deliver('[gif:'+gifId+']'))));smile.title='Emoji';gif.title='GIPHY';stick.title=smileWords.stickers();stick.setAttribute('aria-label',stick.title);stick.append(icon('sticker'));tools.append(gif,smile,...(mySmiles(true).length?[stick]:[]));
 // The same writing tools as in the channels.
 const around=(left,right='')=>{if(input.disabled)return;const from=input.selectionStart,to=input.selectionEnd;if(input.value.length+left.length+right.length>input.maxLength)return;input.setRangeText(left+input.value.slice(from,to)+right,from,to,'end');input.focus();input.setSelectionRange(from+left.length,to+left.length);input.oninput()};
 const marked=[];for(const [label,title,mark] of [['B',tr('Gras','Bold'),'**'],['I',tr('Italique','Italic'),'*'],['U',tr('Souligné','Underline'),'__'],['S',tr('Barré','Strikethrough'),'~~'],['</>','Code','`'],['{ }',tr('Bloc de code','Code block'),'```']]){const b=button(label,()=>around(mark,mark),'mark-tool');b.title=title;b.dataset.mark=label;b.setAttribute('aria-label',title);marked.push(b)}tools.append(...marked);
 const joinFile=button('',()=>{const i=el('input');i.type='file';i.onchange=()=>i.files[0]&&giveFile(i.files[0]);i.click()});joinFile.append(icon('plus'));joinFile.title=words('Joindre un fichier ou une image (50 Mo)','Attach a file or a picture (50 MB)','Datei oder Bild anhängen (50 MB)','Adjuntar un archivo o una imagen (50 MB)','Allega un file o un’immagine (50 MB)','Прикрепить файл или картинку (50 МБ)');joinFile.setAttribute('aria-label',joinFile.title);tools.prepend(joinFile);
 let giving=false;
 async function giveFile(file){
   if(blocked||giving)return;giving=true;const bar=el('p','','dm-sending');form.before(bar);const tell=n=>bar.textContent=(file.name||'image')+' · '+n+' %';tell(0);
   try{await deliver(await sendDmFile(id,file,tell))}catch(e){notify(e.status===413?words('50 Mo au maximum.','50 MB at most.','Höchstens 50 MB.','50 MB como máximo.','Massimo 50 MB.','Не больше 50 МБ.'):e.message)}finally{giving=false;bar.remove()}
 }
 input.onpaste=e=>{const f=e.clipboardData.files[0];if(f){e.preventDefault();giveFile(f)}};
 main.ondragover=e=>e.preventDefault();main.ondrop=e=>{const f=e.dataTransfer.files[0];if(f){e.preventDefault();giveFile(f)}};
 form.append(tools,input,send);box.append(waiting());main.replaceChildren(top,box,form);
 let seenTo=0,blocked=false,own=false,seq=0,peerKey=null,last=0,seen=0,lastDay='',lastSender=0;
 const other=uid=>uid===id?state.user.id:id,clear=rows=>Promise.all(rows.map(async row=>({...row,body:await openMessage(row.id,row.body,row.sender,other(row.sender)),marks:await Promise.all((row.marks||[]).map(async m=>{const text=await openMessage(0,m.body,m.uid,other(m.uid));return {uid:m.uid,list:/^🔒/.test(text)?[]:text.split(' ').filter(Boolean).slice(0,20)}}))})));
 const held=new Map(),signOf=row=>JSON.stringify([row.body,row.edited,row.marks,seesName()]),seesName=()=>name;
 const current=()=>box.isConnected&&dmWith===id;
 async function load(){
   const request=++seq,data=await api('dm?peer='+id);data.rows=await clear(data.rows);
   if(!current()||request!==seq)return;
   if(name!==data.name){name=data.name;dmNames.set(id,name);heading();drawInbox()}
   seenTo=data.seen||0;
   peerKey=data.key;blocked=data.blocked||data.closed||!peerKey;own=data.blocked;
   input.placeholder=data.blocked?words('Tu as bloqué cette personne.','You blocked this person.','Du hast diese Person blockiert.','Has bloqueado a esta persona.','Hai bloccato questa persona.','Ты заблокировал этого человека.'):data.closed?words('Ce membre n’accepte pas de nouveau message.','This member does not accept new messages.','Dieses Mitglied nimmt keine neuen Nachrichten an.','Este miembro no acepta mensajes nuevos.','Questo membro non accetta nuovi messaggi.','Этот участник не принимает новые сообщения.')
     :!peerKey?words(name+' doit se reconnecter une fois pour recevoir des messages chiffrés.',name+' must sign in once to receive encrypted messages.',name+' muss sich einmal anmelden, um verschlüsselte Nachrichten zu erhalten.',name+' debe iniciar sesión una vez para recibir mensajes cifrados.',name+' deve accedere una volta per ricevere messaggi cifrati.',name+' должен один раз войти, чтобы получать зашифрованные сообщения.'):dw('write',name);
   block.textContent=own?words('Débloquer','Unblock','Entsperren','Desbloquear','Sblocca','Разблокировать'):words('Bloquer','Block','Blockieren','Bloquear','Blocca','Заблокировать');
   for(const x of [input,send,smile,gif,stick,joinFile,...marked])x.disabled=blocked;
   const nearEnd=box.scrollHeight-box.scrollTop-box.clientHeight<60,fresh=data.rows.filter(row=>row.id>last);
   if(!last||fresh.length===50){held.clear();box.replaceChildren(el('p','🔒 '+dw('safe',name),'dm-safe'));lastDay='';lastSender=0;for(const node of draw(data.rows))box.append(node);if(data.rows.length===50)box.firstChild.after(older(data.rows[0].id))}
   else for(const node of draw(fresh))box.append(node);
   const first=!last;
   // Those already there: changed, reacted to or removed since.
   const there=new Set(data.rows.map(r=>r.id)),floor=data.rows.length===50?data.rows[0].id:0;
   for(const [mid,old] of held)if(mid>=floor&&!there.has(mid)){old.node.remove();held.delete(mid)}
   for(const row of data.rows){const old=held.get(row.id);if(old&&old.sign!==signOf(row)&&old.node.isConnected){const node=postOf(row);old.node.replaceWith(node)}}
   last=Math.max(last,data.rows.at(-1)?.id||0);
   marks();if(first||nearEnd||fresh.at(-1)?.sender===state.user.id)box.scrollTop=box.scrollHeight;
   read()
 }
 // "Read" stands under the last of my messages that the other person has read.
 function marks(){
   const at=[...box.querySelectorAll('.dmPost.mine')].filter(b=>Number(b.dataset.id)<=seenTo).at(-1)?.querySelector('.dm-body'),old=box.querySelector('.dm-seen');
   if(old&&old.parentNode===at)return;old?.remove();if(!at)return;
   const mark=el('span','','dm-seen');mark.append(icon('check'),words('Lu','Read','Gelesen','Leído','Letto','Прочитано'));at.append(mark)
 }
 function read(){
   if(current()&&!document.hidden&&last>seen&&box.scrollHeight-box.scrollTop-box.clientHeight<60){seen=last;api('dm',{op:'read',peer:id,id:last}).catch(()=>{seen=0})}
 }
 const lost=()=>words('Ce message est plus ancien : remonte la discussion.','This message is older: go up the conversation.','Diese Nachricht ist älter: scrolle nach oben.','Este mensaje es más antiguo: sube en la conversación.','Questo messaggio è più vecchio: scorri in alto.','Это сообщение старше: прокрути вверх.');
 // One message, drawn as in the channels: the face, the name, what is said, the reactions, and what can be done with it.
 function postOf(row){
   const mine=row.sender===state.user.id,by=mine?state.user.name:name,day=new Date(row.ts),b=el('article','','post dmPost'+(mine?' mine':'')),body=el('div','','dm-body'),text=el('p','','dm-text'),sign=signOf(row);
   const author=button('',()=>profile(by),'author');author.textContent=by;paint(author,by);if(mine)author.classList.add('me');
   const time=el('time',day.toLocaleTimeString(locale,{timeStyle:'short'}));time.title=day.toLocaleString(locale,{dateStyle:'long',timeStyle:'short'});body.append(author,nameBits(by),time);
   if(row.edited)body.append(el('small',words('modifié','edited','bearbeitet','editado','modificato','изменено'),'dm-edited'));
   // An answer carries what it quotes, encrypted with it.
   let said=row.body,head='';const re=dmQuote.exec(said);
   if(re){head=re[0];said=said.slice(head.length);body.append(quoteBox({name:Number(re[2])===state.user.id?state.user.name:name,text:re[3]},()=>{const old=box.querySelector('[data-id="'+re[1]+'"]');if(old){old.scrollIntoView({block:'center'});old.classList.add('found');setTimeout(()=>old.classList.remove('found'),2600)}else notify(lost())}))}
   body.append(text);const doc=dmFile.exec(said);
   if(doc){body.append(dmFileNode(doc,()=>{if(box.scrollHeight-box.scrollTop-box.clientHeight<420)box.scrollTop=box.scrollHeight}));if(said.length>doc[0].length)rich(text,said.slice(doc[0].length))}else rich(text,said);
   if(bigFaces(text,said))text.classList.add('faces');
   const marksRow=el('div','','reactions');drawMarks(marksRow,row);body.append(marksRow);
   b.dataset.id=row.id;b.append(avatar(by),body);b.reply=()=>quoteThis({...row,body:said});
   const act=(what,title,fn)=>{const x=ico(title,what,fn);x.dataset.act=what;b.append(x)};
   act('reply',mWords('reply'),()=>b.reply());
   if(mine&&!doc&&!/^\[(gif|s):/.test(said))act('edit','Modifier',()=>show('Modifier le message',window.form([['text','Message',said,'text',1800,1]],'Enregistrer',async data=>{await mark({op:'edit',id:row.id},head+sendSmiles(data.text.trim()));$('modal').close();await load()})));
   if(mine)act('remove','Supprimer',async()=>{if(confirm(t('Confirmer ?'))){await api('dm',{op:'remove',peer:id,id:row.id});await load()}});
   held.set(row.id,{node:b,sign});return b
 }
 // Sends something locked for the two of us; the other person may have changed their key meanwhile.
 async function mark(what,text){
   const go=async()=>api('dm',{...what,peer:id,text:await sealMessage(text,id,peerKey)});
   try{await go()}catch(e){if(e.status!==409)throw e;await keyState();await load();await go()}
 }
 function drawMarks(line,row){
   const own=row.marks.find(m=>m.uid===state.user.id)?.list||[],all=new Map(),title=words('Réagir','React','Reagieren','Reaccionar','Reagisci','Добавить реакцию');
   for(const m of row.marks)for(const e of m.list)all.set(e,[...(all.get(e)||[]),m.uid]);
   const turn=async e=>{if(blocked)return;const next=own.includes(e)?own.filter(x=>x!==e):[...own,e].slice(-20);if(next.length)await mark({op:'react',id:row.id},next.join(' '));else await api('dm',{op:'react',peer:id,id:row.id,text:null});await load()};
   const add=button('☺ +',()=>emojiPicker(title,turn,[...all].map(([emoji,who])=>({emoji,mine:who.includes(state.user.id)}))),'add-reaction');add.title=title;add.setAttribute('aria-label',title);line.replaceChildren(add);
   for(const [e,who] of all){const x=button('',()=>turn(e),'reaction');x.append(smileNode(e),' '+who.length);x.setAttribute('aria-pressed',String(who.includes(state.user.id)));x.title=who.map(uid=>uid===state.user.id?state.user.name:name).join(', ');line.append(x)}
 }
 // Days are separated.
 function draw(rows){
   const out=[];
   for(const row of rows){
     const day=new Date(row.ts),key=day.toDateString();
     if(key!==lastDay){lastDay=key;lastSender=0;const now=new Date(),before=new Date(now-86400000);out.push(el('p',key===now.toDateString()?dw('today'):key===before.toDateString()?dw('yesterday'):day.toLocaleDateString(locale,{weekday:'long',day:'numeric',month:'long',...(day.getFullYear()===now.getFullYear()?{}:{year:'numeric'})}),'dm-day'))}
     out.push(postOf(row));lastSender=row.sender
   }
   return out
 }
 function older(before){
   const b=button(words('Plus anciens','Older messages','Ältere Nachrichten','Anteriores','Precedenti','Ранее'),async()=>{
     b.disabled=true;
     try{
       const data=await api('dm?peer='+id+'&before='+before);data.rows=await clear(data.rows);if(!b.isConnected)return;
       const keepDay=lastDay,keepSender=lastSender,height=box.scrollHeight;lastDay='';lastSender=0;const nodes=draw(data.rows);lastDay=keepDay;lastSender=keepSender;
       b.replaceWith(...(data.rows.length===50?[older(data.rows[0].id)]:[]),...nodes);box.scrollTop+=box.scrollHeight-height
     }finally{b.disabled=false}
   },'dm-older');return b
 }
 box.onscroll=read;box.readDM=read;box.peerId=id;box.reloadDM=load;box.heading=heading;
 input.oninput=()=>{input.style.height='0px';input.style.height=Math.min(150,input.scrollHeight+2)+'px'};
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit()}};
 let quoting='';
 function quoteThis(row){
   form.querySelector('.answer-bar')?.remove();quoting='';if(!row||blocked)return;
   const text=quoteText({text:row.body}).replace(/[\[\]]/g,'').slice(0,150);quoting='[re:'+row.id+':'+row.sender+':'+text+']';
   const bar=el('div','','answer-bar');bar.append(quoteBox({name:row.sender===state.user.id?state.user.name:name,text},()=>{}),ico(words('Ne plus répondre','Cancel the reply','Antwort abbrechen','Cancelar la respuesta','Annulla la risposta','Отменить ответ'),'cross',()=>quoteThis(null)));input.before(bar);input.focus()
 }
 async function deliver(text){
   if(blocked)return;text=quoting+text;quoteThis(null);
   const send=async()=>api('dm',{op:'send',peer:id,text:await sealMessage(text,id,peerKey)});
   // The other person changed their key meanwhile: read it again, once.
   try{await send()}catch(e){if(e.status!==409)throw e;await keyState();await load();await send()}
   await load()
 }
 form.onsubmit=async e=>{
   e.preventDefault();const text=input.value.trim();if(!text||input.readOnly||blocked)return;
   if(/vi_[\w-]{43}/.test(text))return notify(words('Ce message contient une clé de serveur. Ne la donne à personne.','This message contains a server key. Never give it to anyone.','Diese Nachricht enthält einen Serverschlüssel. Gib ihn niemandem.','Este mensaje contiene una clave de servidor. No se la des a nadie.','Questo messaggio contiene una chiave del server. Non darla a nessuno.','В сообщении есть ключ сервера. Никому его не давай.'));
   input.readOnly=true;
   try{await deliver(sendSmiles(text));input.value='';input.oninput()}finally{input.readOnly=false;if(current())input.focus()}
 };
 drawScreens();load();if(!matchMedia('(hover:none)').matches)input.focus()
}
document.addEventListener('visibilitychange',()=>$('dmThread')?.readDM());
// A chosen colour is made lighter on the dark looks, or darker on the light one, so that a name stays readable.
function readable(hex){
 if(!/^#[0-9a-f]{6}$/.test(hex||''))return '';
 let rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
 const light=c=>{const [r,g,b]=c.map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
 if(document.documentElement.dataset.ui==='social')for(let i=0;i<30&&light(rgb)>.17;i++)rgb=rgb.map(v=>Math.round(v*.92));
 else for(let i=0;i<20&&light(rgb)<.3;i++)rgb=rgb.map(v=>Math.round(v+(255-v)*.12));
 return 'rgb('+rgb.join(',')+')'
}
const paint=(node,name)=>{node.style.color=readable(state.looks?.[name]?.accent)};
const mood=look=>[look?.emoji,look?.status].filter(Boolean).join(' ');
const coverPictures=['avenue','marina','flamingo','drive','storm','swamp','deep','lighthouse'];
function drawCover(cover,theme,custom){
 const view=new Image();view.alt='';view.src=picFile(coverPictures[theme]||coverPictures[0]);cover.replaceChildren(custom||view);cover.dataset.theme=custom?0:theme;if(custom?.play)calmPlay(custom)
}
const calmPlay=v=>{if(effects&&!matchMedia('(prefers-reduced-motion:reduce)').matches)v.play().catch(()=>{})};
const coverNode=(src,film)=>{if(film)return filmNode(src);const img=new Image();img.alt='';img.src=src;return img};
const bannerImage=(name,film)=>coverNode(mediaBase+'banner?name='+encodeURIComponent(name)+'&v='+(avatarVersion.get(name)||0),film);
// A link of a profile: a box with a sign, the name of the site and the address. The signs are our own, not the sites' logos.
const linkSites=[[/(^|\.)(youtube\.com|youtu\.be)$/,'YouTube','film','#ff5a5f'],[/(^|\.)(discord\.gg|discord\.com)$/,'Discord','chatOn','#8b95ff'],[/^(x|twitter)\.com$/,'X','at','#e8ecf3'],[/(^|\.)twitch\.tv$/,'Twitch','screen','#b388ff'],
 [/(^|\.)tiktok\.com$/,'TikTok','film','#5ff4ee'],[/(^|\.)instagram\.com$/,'Instagram','camera','#ff7ab8'],[/(^|\.)kick\.com$/,'Kick','screen','#6cf05a'],[/(^|\.)(steamcommunity|steampowered)\.com$/,'Steam','pad','#7cc7ff'],[/(^|\.)github\.com$/,'GitHub','code','#d5dae6'],[/(^|\.)vimp\.fr$/,'VIceLink','palm','#ff9ccb']];
Object.assign(paths,{phone:'M5 3H9L11 8L8.500 10Q10 14 14 15.500L16 13L21 15V19Q21 21 19 21Q11 20.500 7 16.500Q3 12.500 3 5Q3 3 5 3',film:'M3 5H21V19H3ZM10 9L15 12L10 15Z',at:'M16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0M16 8V13Q16 16 18.5 16Q21 16 21 12A9 9 0 1 0 17 19.5',camera:'M3 7H8L10 4H14L16 7H21V20H3ZM16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0',code:'M8 6L2 12L8 18M16 6L22 12L16 18M14 4L10 20',palm:'M12 9Q9 15 10 22M12 9Q7 5 3 9M12 9Q17 5 21 9M12 9Q9 3 5 4M12 9Q15 3 19 4M12 9Q8 10 6 14M12 9Q16 10 18 14'});
function linkList(urls){
 const box=el('div','','profile-links');
 for(const raw of urls){
   let u,host='',path='';try{u=new URL(raw);if(u.protocol!=='https:')continue;host=u.hostname.replace(/^www\./,'');path=decodeURIComponent(u.pathname+u.search).replace(/\/$/,'')}catch{continue}
   const [,name,sign,tint]=linkSites.find(x=>x[0].test(host))||[0,host,'globe','#7be9ff'],a=el('a','','site-link'),text=el('span');a.href=u.href;a.target='_blank';a.rel='noopener noreferrer nofollow';a.style.setProperty('--site',tint);a.title=u.href;
   text.append(el('b',name),el('small',(path&&path!=='/'?path.replace(/^\//,''):host).slice(0,60)));a.replaceChildren(icon(sign),text);box.append(a)
 }
 return box
}
const badges={first:['🚩',['Premiers pas','First steps','Erste Schritte','Primeros pasos','Primi passi','Первые шаги'],['Rejoindre un serveur','Join a server','Einem Server beitreten','Unirse a un servidor','Entrare in un server','Зайти на сервер']],
 explorer:['🧭',['Explorateur','Explorer','Entdecker','Explorador','Esploratore','Исследователь'],['Rejoindre 10 serveurs différents','Join 10 different servers','10 verschiedenen Servern beitreten','Unirse a 10 servidores distintos','Entrare in 10 server diversi','Зайти на 10 разных серверов']],
 globetrotter:['🌍',['Globe-trotteur','Globetrotter','Weltenbummler','Trotamundos','Giramondo','Путешественник'],['Rejoindre 25 serveurs différents','Join 25 different servers','25 verschiedenen Servern beitreten','Unirse a 25 servidores distintos','Entrare in 25 server diversi','Зайти на 25 разных серверов']],
 regular:['🎟️',['Habitué','Regular','Stammgast','Habitual','Abituale','Завсегдатай'],['Rejoindre des serveurs 50 fois','Join servers 50 times','50-mal einem Server beitreten','Unirse a servidores 50 veces','Entrare nei server 50 volte','Зайти на серверы 50 раз']],
 started:['⏱️',['Mise en route','Getting started','Warm gelaufen','En marcha','Si parte','Начало положено'],['Jouer 1 heure','Play 1 hour','1 Stunde spielen','Jugar 1 hora','Giocare 1 ora','Играть 1 час']],
 veteran:['🎖️',['Vétéran','Veteran','Veteran','Veterano','Veterano','Ветеран'],['Jouer 10 heures','Play 10 hours','10 Stunden spielen','Jugar 10 horas','Giocare 10 ore','Играть 10 часов']],
 legend:['👑',['Légende','Legend','Legende','Leyenda','Leggenda','Легенда'],['Jouer 100 heures','Play 100 hours','100 Stunden spielen','Jugar 100 horas','Giocare 100 ore','Играть 100 часов']],
 linked:['🔗',['Connecté','Linked up','Verbunden','Conectado','Connesso','На связи'],['Avoir un compte VIceLink','Have a VIceLink account','Ein VIceLink-Konto haben','Tener una cuenta de VIceLink','Avere un account VIceLink','Иметь аккаунт VIceLink']],
 bench:['🏁',['Banc d’essai','Test bench','Prüfstand','Banco de pruebas','Banco di prova','Испытательный стенд'],['Terminer le benchmark','Finish the benchmark','Den Benchmark abschließen','Terminar el benchmark','Completare il benchmark','Пройти бенчмарк']],
 rankd:['🥉',['Rang D','Rank D','Rang D','Rango D','Grado D','Ранг D'],['Atteindre le rang D au benchmark (10 FPS de moyenne)','Reach rank D in the benchmark (10 FPS average)','Rang D im Benchmark erreichen (Ø 10 FPS)','Alcanzar el rango D en el benchmark (10 FPS de media)','Raggiungere il grado D nel benchmark (10 FPS di media)','Получить ранг D в бенчмарке (в среднем 10 FPS)']],
 rankc:['🥈',['Rang C','Rank C','Rang C','Rango C','Grado C','Ранг C'],['Atteindre le rang C au benchmark (15 FPS de moyenne)','Reach rank C in the benchmark (15 FPS average)','Rang C im Benchmark erreichen (Ø 15 FPS)','Alcanzar el rango C en el benchmark (15 FPS de media)','Raggiungere il grado C nel benchmark (15 FPS di media)','Получить ранг C в бенчмарке (в среднем 15 FPS)']],
 rankb:['🥇',['Rang B','Rank B','Rang B','Rango B','Grado B','Ранг B'],['Atteindre le rang B au benchmark (20 FPS de moyenne)','Reach rank B in the benchmark (20 FPS average)','Rang B im Benchmark erreichen (Ø 20 FPS)','Alcanzar el rango B en el benchmark (20 FPS de media)','Raggiungere il grado B nel benchmark (20 FPS di media)','Получить ранг B в бенчмарке (в среднем 20 FPS)']],
 ranka:['💎',['Rang A','Rank A','Rang A','Rango A','Grado A','Ранг A'],['Atteindre le rang A au benchmark (25 FPS de moyenne)','Reach rank A in the benchmark (25 FPS average)','Rang A im Benchmark erreichen (Ø 25 FPS)','Alcanzar el rango A en el benchmark (25 FPS de media)','Raggiungere il grado A nel benchmark (25 FPS di media)','Получить ранг A в бенчмарке (в среднем 25 FPS)']],
 ranks:['🏆',['Rang S','Rank S','Rang S','Rango S','Grado S','Ранг S'],['Atteindre le rang S au benchmark (35 FPS de moyenne)','Reach rank S in the benchmark (35 FPS average)','Rang S im Benchmark erreichen (Ø 35 FPS)','Alcanzar el rango S en el benchmark (35 FPS de media)','Raggiungere il grado S nel benchmark (35 FPS di media)','Получить ранг S в бенчмарке (в среднем 35 FPS)']],
 ranksp:['👑',['Rang S+','Rank S+','Rang S+','Rango S+','Grado S+','Ранг S+'],['Atteindre le rang S+ au benchmark (60 FPS de moyenne)','Reach rank S+ in the benchmark (60 FPS average)','Rang S+ im Benchmark erreichen (Ø 60 FPS)','Alcanzar el rango S+ en el benchmark (60 FPS de media)','Raggiungere il grado S+ nel benchmark (60 FPS di media)','Получить ранг S+ в бенчмарке (в среднем 60 FPS)']],
 solo1:['⏱️',['Fraîchement arrivé','Just landed','Gerade gelandet','Recién llegado','Appena arrivato','Только приехал'],['Jouer 1 heure en mode Histoire','Play Story Mode for 1 hour','1 Stunde im Story-Modus spielen','Jugar 1 hora en el modo Historia','Giocare 1 ora nella modalità Storia','Играть 1 час в режиме истории']],
 solo10:['🏝️',['Bien installé','Settled in','Gut eingelebt','Bien instalado','Ben sistemato','Обжился'],['Jouer 10 heures en mode Histoire','Play Story Mode for 10 hours','10 Stunden im Story-Modus spielen','Jugar 10 horas en el modo Historia','Giocare 10 ore nella modalità Storia','Играть 10 часов в режиме истории']],
 solo50:['🌆',['Enfant du pays','True local','Einheimisch','De la zona','Uno del posto','Свой человек'],['Jouer 50 heures en mode Histoire','Play Story Mode for 50 hours','50 Stunden im Story-Modus spielen','Jugar 50 horas en el modo Historia','Giocare 50 ore nella modalità Storia','Играть 50 часов в режиме истории']],
 modder:['🔧',['Moddeur','Modder','Modder','Modder','Modder','Моддер'],['Jouer en mode Histoire avec un mod','Play Story Mode with a mod','Im Story-Modus mit einem Mod spielen','Jugar al modo Historia con un mod','Giocare nella modalità Storia con una mod','Играть в режиме истории с модом']],
 cheater:['🃏',['Tricheur !','Cheater!','Schummler!','¡Tramposo!','Imbroglione!','Читер!'],['Jouer en mode Histoire avec un trainer','Play Story Mode with a trainer','Im Story-Modus mit einem Trainer spielen','Jugar al modo Historia con un trainer','Giocare nella modalità Storia con un trainer','Играть в режиме истории с трейнером']],
 // VIceLink's own, counted by the server.
 hello:['',['Salut Vice City','Hello, Vice City','Hallo Vice City','Hola, Vice City','Ciao Vice City','Привет, Вайс-Сити'],['Envoyer ton premier message','Send your first message','Deine erste Nachricht senden','Enviar tu primer mensaje','Inviare il primo messaggio','Отправить первое сообщение']],
 chatty:['',['Langue déliée','Loosened up','Gesprächig','Con soltura','Lingua sciolta','Разговорился'],['Envoyer 10 messages','Send 10 messages','10 Nachrichten senden','Enviar 10 mensajes','Inviare 10 messaggi','Отправить 10 сообщений']],
 talker:['',['Grande bouche','Big mouth','Große Klappe','Bocazas','Chiacchierone','Болтун'],['Envoyer 100 messages','Send 100 messages','100 Nachrichten senden','Enviar 100 mensajes','Inviare 100 messaggi','Отправить 100 сообщений']],
 novelist:['',['Romancier','Novelist','Romanautor','Novelista','Romanziere','Романист'],['Envoyer 1000 messages','Send 1000 messages','1000 Nachrichten senden','Enviar 1000 mensajes','Inviare 1000 messaggi','Отправить 1000 сообщений']],
 parrot:['',['Perroquet légendaire','Legendary parrot','Legendärer Papagei','Loro legendario','Pappagallo leggendario','Легендарный попугай'],['Envoyer 10 000 messages','Send 10,000 messages','10.000 Nachrichten senden','Enviar 10 000 mensajes','Inviare 10.000 messaggi','Отправить 10 000 сообщений']],
 gif1:['',['Et… action !','And… action!','Und… Action!','¡Y… acción!','E… azione!','И… мотор!'],['Envoyer un GIF','Send a GIF','Ein GIF senden','Enviar un GIF','Inviare una GIF','Отправить GIF']],
 gif50:['',['Fou des GIF','GIF maniac','GIF-Verrückter','Loco por los GIF','Pazzo per le GIF','Гифоман'],['Envoyer 50 GIF','Send 50 GIFs','50 GIFs senden','Enviar 50 GIF','Inviare 50 GIF','Отправить 50 GIF']],
 gif500:['',['Ne parle plus qu’en GIF','Speaks only GIF','Spricht nur noch GIF','Solo habla en GIF','Parla solo in GIF','Говорит только гифками'],['Envoyer 500 GIF','Send 500 GIFs','500 GIFs senden','Enviar 500 GIF','Inviare 500 GIF','Отправить 500 GIF']],
 owl:['',['Oiseau de nuit','Night owl','Nachteule','Ave nocturna','Nottambulo','Ночная сова'],['Envoyer 25 messages entre minuit et 5 h (heure de Paris)','Send 25 messages between midnight and 5 am (Paris time)','25 Nachrichten zwischen 0 und 5 Uhr senden (Pariser Zeit)','Enviar 25 mensajes entre medianoche y las 5 (hora de París)','Inviare 25 messaggi tra mezzanotte e le 5 (ora di Parigi)','Отправить 25 сообщений с полуночи до 5 утра (время Парижа)']],
 sixsix:['',['VI heures VI','VI past VI','VI Uhr VI','Las VI y VI','Le VI e VI','VI часов VI минут'],['Envoyer un message à 6 h 06 pile (heure de Paris)','Send a message at 6:06 am sharp (Paris time)','Genau um 6:06 Uhr eine Nachricht senden (Pariser Zeit)','Enviar un mensaje a las 6:06 en punto (hora de París)','Inviare un messaggio alle 6:06 in punto (ora di Parigi)','Отправить сообщение ровно в 6:06 (время Парижа)']],
 giver:['',['Cœur sur la main','Big heart','Großes Herz','Gran corazón','Cuore d’oro','Большое сердце'],['Réagir 100 fois aux messages des autres','React to others’ messages 100 times','100-mal auf Nachrichten anderer reagieren','Reaccionar 100 veces a mensajes de otros','Reagire 100 volte ai messaggi degli altri','100 раз отреагировать на чужие сообщения']],
 star:['',['Star du salon','Talk of the town','Stadtgespräch','La estrella del canal','Sulla bocca di tutti','Звезда канала'],['Recevoir 100 réactions','Receive 100 reactions','100 Reaktionen erhalten','Recibir 100 reacciones','Ricevere 100 reazioni','Получить 100 реакций']],
 crew:['',['La bande','The crew','Die Crew','La banda','La banda','Своя банда'],['Avoir 5 amis','Have 5 friends','5 Freunde haben','Tener 5 amigos','Avere 5 amici','Иметь 5 друзей']],
 popular:['',['Carnet d’adresses','Connected','Gut vernetzt','Buenos contactos','Agenda piena','Нужные связи'],['Avoir 25 amis','Have 25 friends','25 Freunde haben','Tener 25 amigos','Avere 25 amici','Иметь 25 друзей']],
 photo:['',['Paparazzi','Paparazzi','Paparazzi','Paparazzi','Paparazzi','Папарацци'],['Partager 25 images','Share 25 pictures','25 Bilder teilen','Compartir 25 imágenes','Condividere 25 immagini','Поделиться 25 картинками']],
 week:['',['Déjà accro','Already hooked','Schon süchtig','Ya enganchado','Già dipendente','Уже затянуло'],['Parler 7 jours différents','Chat on 7 different days','An 7 verschiedenen Tagen schreiben','Hablar 7 días distintos','Scrivere in 7 giorni diversi','Писать в 7 разных дней']],
 pillar:['',['Le phare','The lighthouse','Der Leuchtturm','El faro','Il faro','Маяк'],['Parler 100 jours différents','Chat on 100 different days','An 100 verschiedenen Tagen schreiben','Hablar 100 días distintos','Scrivere in 100 giorni diversi','Писать в 100 разных дней']],
 founder:['',['Promoteur','Developer','Bauherr','Promotor','Costruttore','Застройщик'],['Créer une communauté','Create a community','Eine Community erstellen','Crear una comunidad','Creare una community','Создать сообщество']],
 neighbour:['',['Toutes les portes','Every door','Alle Türen','Todas las puertas','Tutte le porte','Все двери'],['Être dans 5 communautés','Be in 5 communities','In 5 Communitys sein','Estar en 5 comunidades','Essere in 5 community','Состоять в 5 сообществах']],
 maker:['',['Artisan','Craftsman','Handwerker','Artesano','Artigiano','Мастер'],['Publier un mod accepté par l’équipe','Publish a mod accepted by the staff','Einen vom Team angenommenen Mod veröffentlichen','Publicar un mod aceptado por el equipo','Pubblicare un mod accettato dallo staff','Опубликовать мод, принятый командой']]};
// The achievements' points have a name of their own (29/12/2026, the user), the same in every language.
const pointsWord=()=>'VIcePoints';
const storyTitle=()=>words('Mode Histoire','Story Mode','Story-Modus','Modo Historia','Modalità Storia','Режим истории');
// The points of an account's achievements, beside its name.
const scorePill=n=>{const pill=el('span','','score-pill');pill.title=pointsWord()+' · '+badgeTitle();pill.append(el('b',n.toLocaleString(locale)),el('small','VP'));return pill};
// The points beside a name: a pink disc. A click opens the achievements and badges of that person.
function pointsDot(name,n){const b=button('',e=>{e?.stopPropagation?.();trophies(name)},'vp-dot');b.append(el('span','VP'));b.title=n.toLocaleString(locale)+' '+pointsWord()+' · '+trophyTitle();b.setAttribute('aria-label',name+' · '+b.title);return b}
// A benchmark published by its player: rank, score, frame rate, PC and the frame rate second by second.
const dayWord=()=>words('Journée','Day','Tag','Día','Giorno','День'),stormWord=()=>words('Tempête','Storm','Sturm','Tormenta','Tempesta','Шторм');
// The picture is the same for everyone: made in 2K, shown in 4K.
function benchTags(b){const row=el('div','','bench-tags');for(const x of ['VI-Engine '+(b.build||b.engine),'2K → 4K',b.weather==='day'?'☀ '+dayWord():'⛈ '+stormWord()])row.append(el('span',x));return row}
function benchCard(b){
 const box=el('div','','bench-card'),ring=el('b',b.rank,'bench-rank'),main=el('div'),pc=el('div','','bench-pc');
 for(const [name,value] of [['GPU',[b.pc.gpu,b.pc.vram].filter(Boolean).join(' · ')],['CPU',b.pc.cpu],['RAM',b.pc.ram_gb?b.pc.ram_gb+(locale==='fr'?' Go':' GB'):''],['Windows',(b.pc.os||'').replace(/^(?:Microsoft )?Windows /,'')],[words('Pilote','Driver','Treiber','Controlador','Driver','Драйвер'),b.pc.driver]])if(value)pc.append(el('small',name),el('span',value));
 const n=v=>v.toLocaleString(locale,{maximumFractionDigits:1});
 main.append(el('strong',b.score.toLocaleString(locale)+' / '+(50000).toLocaleString(locale)),el('span',n(b.avg)+' FPS · 1 % low '+n(b.low1)+' · 0,1 % low '.replace(',',locale==='en'?'.':',')+n(b.low01)),pc,benchTags(b),el('small',new Date(b.ts).toLocaleDateString(locale)));
 box.append(ring,main);
 if(b.seconds?.length>10){
   const w=300,h=54,top=Math.max(...b.seconds)*1.08,ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),line=document.createElementNS(ns,'polyline');
   svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('class','bench-line');svg.setAttribute('role','img');
   svg.setAttribute('aria-label',words('Images par seconde pendant le test','Frames per second during the test','Bilder pro Sekunde im Test','Fotogramas por segundo durante la prueba','Fotogrammi al secondo durante il test','Кадры в секунду во время теста'));
   line.setAttribute('points',b.seconds.map((v,i)=>(i/(b.seconds.length-1)*w).toFixed(1)+','+(h-v/top*h).toFixed(1)).join(' '));svg.append(line);box.append(svg)
 }
 return box
}
async function benchOptions(page,data){
 page.append(el('p',words('Lance le benchmark dans le lanceur (Paramètres > Avancé), puis choisis ici le fichier VI-Engine-benchmark….json du dossier qu’il ouvre. Ta note, tes images par seconde et les pièces de ton PC (carte graphique, processeur, mémoire) seront visibles sur ton profil et dans le classement.','Run the benchmark in the launcher (Settings > Advanced), then choose here the VI-Engine-benchmark….json file of the folder it opens. Your rank, your frame rate and your PC’s parts (graphics card, processor, memory) will be visible on your profile and in the ranking.','Starte den Benchmark im Launcher (Einstellungen > Erweitert) und wähle hier die Datei VI-Engine-benchmark….json aus dem Ordner, den er öffnet. Rang, Bildrate und PC-Teile (Grafikkarte, Prozessor, Speicher) sind dann in deinem Profil und in der Rangliste sichtbar.','Ejecuta el benchmark en el launcher (Ajustes > Avanzado) y elige aquí el archivo VI-Engine-benchmark….json de la carpeta que abre. Tu rango, tus FPS y los componentes de tu PC (tarjeta gráfica, procesador, memoria) se verán en tu perfil y en la clasificación.','Avvia il benchmark nel launcher (Impostazioni > Avanzate), poi scegli qui il file VI-Engine-benchmark….json della cartella che apre. Grado, FPS e componenti del PC (scheda grafica, processore, memoria) saranno visibili sul tuo profilo e nella classifica.','Запусти бенчмарк в лаунчере (Настройки > Дополнительно), затем выбери здесь файл VI-Engine-benchmark….json из открывшейся папки. Ранг, FPS и комплектующие ПК (видеокарта, процессор, память) будут видны в профиле и в рейтинге.')));
 const mine=el('div'),table=el('div','','bench-top'),drawMine=(b,day)=>mine.replaceChildren(...(b||day?[...[b,day].filter(Boolean).map(benchCard),button(words('Retirer mon benchmark','Remove my benchmark','Meinen Benchmark entfernen','Quitar mi benchmark','Rimuovi il mio benchmark','Удалить мой бенчмарк'),async()=>{if(!confirm(t('Confirmer ?')))return;await api('bench',{remove:true});drawMine(null,null);ranking()})]:[]));
 // One ranking a weather: the storm asks more of a PC, the scores do not compare.
 let weather='storm';
 const tabs=el('div','','bench-skies'),skies=[['storm','⛈ '+stormWord()],['day','☀ '+dayWord()]].map(([id,name])=>{const b=button(name,()=>{weather=id;ranking()});b.dataset.sky=id;tabs.append(b);return b});
 const ranking=async()=>{
   const asked=weather;for(const b of skies)b.setAttribute('aria-pressed',String(b.dataset.sky===weather));
   table.replaceChildren(el('p',t('Chargement…')));
   const rows=await api('benches?weather='+asked);if(!table.isConnected||asked!==weather)return;
   // A ranking for each version of the engine, the newest on top.
   let version='',at=0;
   table.replaceChildren(...rows.flatMap(r=>{const fresh=r.engine!==version,i=at=fresh?0:at+1,head=fresh?[el('h3','VI-Engine '+r.engine,'bench-version')]:[];if(fresh&&!version)head[0].append(el('small',words('la plus récente','the newest','die neueste','la más reciente','la più recente','самая новая')));version=r.engine;const row=button('',()=>profile(r.name),'bench-row'),who=el('span');who.append(el('b',r.name),el('small',[r.gpu,r.cpu,r.ram?r.ram+(locale==='fr'?' Go':' GB'):''].filter(Boolean).join(' · ')),el('small','2K → 4K'));row.append(el('i',String(i+1)),el('em',r.rank),who,el('span',r.score.toLocaleString(locale)),el('small',r.avg.toLocaleString(locale)+' FPS'));return [...head,row]}));
   if(!rows.length)table.append(el('p',words('Personne n’a encore publié son benchmark.','Nobody has published a benchmark yet.','Noch niemand hat einen Benchmark veröffentlicht.','Nadie ha publicado aún su benchmark.','Nessuno ha ancora pubblicato il suo benchmark.','Пока никто не опубликовал бенчмарк.')))
 };
 const send=button(words('Publier un benchmark','Publish a benchmark','Benchmark veröffentlichen','Publicar un benchmark','Pubblica un benchmark','Опубликовать бенчмарк'),()=>{
   const file=el('input');file.type='file';file.accept='.json,application/json';
   file.onchange=async()=>{
     const wrong=()=>notify(words('Ce fichier n’est pas un benchmark VI-Engine complet.','This file is not a complete VI-Engine benchmark.','Diese Datei ist kein vollständiger VI-Engine-Benchmark.','Este archivo no es un benchmark completo de VI-Engine.','Questo file non è un benchmark VI-Engine completo.','Этот файл не является полным бенчмарком VI-Engine.'));
     const f=file.files[0];if(!f)return;if(f.size>20000)return wrong();
     let data;try{data=JSON.parse((await f.text()).replace(/^\uFEFF/,''))}catch{return wrong()}
     send.disabled=true;
     try{
       const res=await api('bench',{file:data});drawMine(res.bench,res.benchDay);weather=res.weather==='day'?'day':'storm';ranking();
       notify(res.kept?words('Benchmark publié','Benchmark published','Benchmark veröffentlicht','Benchmark publicado','Benchmark pubblicato','Бенчмарк опубликован')+' · '+(res.weather==='day'?res.benchDay:res.bench).rank+' · '+res.score.toLocaleString(locale):words('Ton meilleur score est gardé.','Your best score is kept.','Dein bester Wert bleibt.','Se conserva tu mejor puntuación.','Resta il tuo punteggio migliore.','Сохранён твой лучший результат.'))
     }catch(err){if(err.status===415)wrong();else throw err}finally{send.disabled=false}
   };file.click()
 },'primary');
 page.append(send,mine,profileSection(words('Classement','Ranking','Rangliste','Clasificación','Classifica','Рейтинг'),tabs,table));drawMine(data.bench,data.benchDay);setTimeout(()=>ranking().catch(()=>{}),0)
}
// Beside a name: its badge and the game it plays. The points are on the profile only (Ela, 29/12).
function fillBits(box){
 const name=box.dataset.who,nodes=isBot(name)?[el('span','BOT','bot-tag')]:[],worn=state.looks?.[name]?.pins?.[0],art=worn&&tagArt(worn,20);if(art)nodes.push(art);
 if(playsNow(name)&&isOnline(name))nodes.push(playTag(name));
 box.replaceChildren(...nodes)
}
function nameBits(name){
 const box=el('span','','name-bits');box.dataset.who=name;fillBits(box);
 return box
}
const badgeTitle=()=>words('Succès','Achievements','Erfolge','Logros','Obiettivi','Достижения');
// Every badge's place in /vl-badges.png, the same pictures as in the game (VIEngine-gpu, painted/badges.a8): the 14 of VIceLink, then the story's 55.
// Icons by Lorc, Delapouite and others, game-icons.net, CC BY 3.0.
const badgeOrder=['first','explorer','globetrotter','regular','started','veteran','legend','linked','bench','rankd','rankc','rankb','ranka','ranks'];
// Those without a drawing of their own borrow one, by its place on the sheet.
const badgeShared={ranksp:6,solo1:4,solo10:15,solo50:18,modder:33,cheater:28};
// The story's 55 by their English names: French name, points, 1 when the game keeps it secret, what to do (fr, en, de, es, it, ru).
// story: made by VIEngine/tools/story-achievements.py, change them there.
const storyBadges={
 "Just Like Paradise":[["Un goût de paradis", "Just Like Paradise", "Genau wie im Paradies", "Como en el paraíso", "Proprio come in paradiso", "Прямо как в раю"],5,1,["Terminez la mission « Partie de pêche ».", "Complete the mission \"Gone Fishing\".", "Schließe die Mission „Gone Fishing“ ab.", "Completa la misión «Gone Fishing».", "Completa la missione «Gone Fishing».", "Пройдите задание «Gone Fishing»."]],
 "Paradise Lost":[["Paradis perdu", "Paradise Lost", "Das verlorene Paradies", "El paraíso perdido", "Paradiso perduto", "Потерянный рай"],20,1,["Terminez le chapitre 1.", "Complete Chapter 1.", "Schließe Kapitel 1 ab.", "Completa el capítulo 1.", "Completa il capitolo 1.", "Пройдите главу 1."]],
 "T**s Ass Drug Money":[["N*****s, cul et argent sale", "T**s Ass Drug Money", "T****n, Ärsche, Drogengeld", "T***s, culos y dinero de la droga", "T***e, c**i e soldi della droga", "С***ки, ж**ы и наркоденьги"],20,1,["Terminez le chapitre 2.", "Complete Chapter 2.", "Schließe Kapitel 2 ab.", "Completa el capítulo 2.", "Completa il capitolo 2.", "Пройдите главу 2."]],
 "Vice City, Baby!":[["Vice City, baby !", "Vice City, Baby!", "Vice City, Baby!", "¡Vice City, nena!", "Vice City, baby!", "Вайс-Сити, детка!"],20,1,["Terminez le chapitre 3.", "Complete Chapter 3.", "Schließe Kapitel 3 ab.", "Completa el capítulo 3.", "Completa il capitolo 3.", "Пройдите главу 3."]],
 "Top Of The World, Ma":[["Le top du top, Ma", "Top Of The World, Ma", "Ganz oben auf der Welt, Ma", "En la cima del mundo, mamá", "In cima al mondo, mamma", "На вершине мира, ма"],20,1,["Terminez le chapitre 4.", "Complete Chapter 4.", "Schließe Kapitel 4 ab.", "Completa el capítulo 4.", "Completa il capitolo 4.", "Пройдите главу 4."]],
 "You Gotta Know When to Get Off":[["Faut que tu saches quand descendre", "You Gotta Know When to Get Off", "Man muss wissen, wann man aussteigt", "Hay que saber cuándo bajarse", "Bisogna sapere quando scendere", "Надо знать, когда сойти"],50,1,["Terminez la dernière mission de l'histoire.", "Complete the last mission of the story.", "Schließe die letzte Mission der Story ab.", "Completa la última misión de la historia.", "Completa l'ultima missione della storia.", "Пройдите последнее задание сюжета."]],
 "Trust":[["Tu me fais confiance ?", "Trust", "Vertrauen", "Confianza", "Fiducia", "Доверие"],10,1,["Terminez la mission « Course matinale ».", "Complete the mission \"Breakfast Run\".", "Schließe die Mission „Breakfast Run“ ab.", "Completa la misión «Breakfast Run».", "Completa la missione «Breakfast Run».", "Пройдите задание «Breakfast Run»."]],
 "Break the Bank":[["Faire sauter la banque", "Break the Bank", "Die Bank sprengen", "Hacer saltar la banca", "Far saltare il banco", "Сорвать банк"],25,1,["Terminez la mission « Le coup du cartel ».", "Complete the mission \"The Cartel Heist\".", "Schließe die Mission „The Cartel Heist“ ab.", "Completa la misión «The Cartel Heist».", "Completa la missione «The Cartel Heist».", "Пройдите задание «The Cartel Heist»."]],
 "Family Matters":[["La vie de famille", "Family Matters", "Familienangelegenheiten", "Asuntos de familia", "Questioni di famiglia", "Семейные дела"],15,1,["Terminez la mission « Jeu d'enfant ».", "Complete the mission \"Child's Play\".", "Schließe die Mission „Child's Play“ ab.", "Completa la misión «Child's Play».", "Completa la missione «Child's Play».", "Пройдите задание «Child's Play»."]],
 "DWNFALL":[["La chute de DWNPLY", "DWNFALL", "Der Fall von DWNPLY", "La caída de DWNPLY", "La caduta di DWNPLY", "Падение DWNPLY"],15,1,["Terminez la mission « Têtes d'affiche ».", "Complete the mission \"Headliners\".", "Schließe die Mission „Headliners“ ab.", "Completa la misión «Headliners».", "Completa la missione «Headliners».", "Пройдите задание «Headliners»."]],
 "Hi-Jacked":[["Détournement", "Hi-Jacked", "Entführt", "Secuestro aéreo", "Dirottamento", "Угон"],25,1,["Terminez la mission « Trafic aérien ».", "Complete the mission \"VCIA Takedown\".", "Schließe die Mission „VCIA Takedown“ ab.", "Completa la misión «VCIA Takedown».", "Completa la missione «VCIA Takedown».", "Пройдите задание «VCIA Takedown»."]],
 "Snow Storm":[["Tempête de neige", "Snow Storm", "Schneesturm", "Tormenta de nieve", "Tempesta di neve", "Снежная буря"],25,1,["Terminez la mission « Opération Savage Glory ».", "Complete the mission \"Operation Savage Glory\".", "Schließe die Mission „Operation Savage Glory“ ab.", "Completa la misión «Operation Savage Glory».", "Completa la missione «Operation Savage Glory».", "Пройдите задание «Operation Savage Glory»."]],
 "A Long Road":[["Une longue route", "A Long Road", "Ein langer Weg", "Un largo camino", "Una lunga strada", "Долгая дорога"],100,0,["Terminez le jeu à 100 %.", "Complete the game 100%.", "Schließe das Spiel zu 100 % ab.", "Completa el juego al 100 %.", "Completa il gioco al 100%.", "Пройдите игру на 100 %."]],
 "Cunning Stunts":[["Casse-cou jusqu'au bout", "Cunning Stunts", "Tollkühne Stunts", "Acrobacias de infarto", "Acrobazie spericolate", "Лихие трюки"],40,0,["Effectuez 250 cascades.", "Pull off 250 stunts.", "Schaffe 250 Stunts.", "Realiza 250 acrobacias.", "Esegui 250 acrobazie.", "Выполните 250 трюков."]],
 "Master of None":[["Touche-à-tout", "Master of None", "Hansdampf in allen Gassen", "Aprendiz de todo", "Tuttofare", "На все руки мастер"],20,0,["Essayez chaque type d'activité au moins une fois.", "Try every type of activity at least once.", "Probiere jede Art von Aktivität mindestens einmal aus.", "Prueba cada tipo de actividad al menos una vez.", "Prova ogni tipo di attività almeno una volta.", "Попробуйте каждый вид занятий хотя бы раз."]],
 "The Shootist":[["Le Flingueur", "The Shootist", "Der Scharfschütze", "El tirador", "Il pistolero", "Стрелок"],40,0,["Gagnez la médaille d'or dans tous les défis des stands de tir.", "Win gold in every shooting range challenge.", "Hol Gold in allen Schießstand-Herausforderungen.", "Gana el oro en todos los desafíos de la galería de tiro.", "Vinci l'oro in tutte le sfide del poligono.", "Получите золото во всех испытаниях тира."]],
 "Top Fun":[["Top Fun", "Top Fun", "Top Fun", "Top Fun", "Top Fun", "Top Fun"],15,0,["Gagnez une course de drones Top Fun dans chaque lieu.", "Win a Top Fun drone race at every location.", "Gewinne an jedem Ort ein Drohnenrennen von Top Fun.", "Gana una carrera de drones Top Fun en cada lugar.", "Vinci una gara di droni Top Fun in ogni luogo.", "Выиграйте гонку дронов Top Fun в каждом месте."]],
 "Earn Cash, Not Kudos":[["L'argent, pas la reconnaissance", "Earn Cash, Not Kudos", "Bares statt Lob", "Dinero, no elogios", "Soldi, non complimenti", "Деньги, а не похвала"],20,0,["Remportez 20 courses différentes.", "Win 20 different races.", "Gewinne 20 verschiedene Rennen.", "Gana 20 carreras distintas.", "Vinci 20 gare diverse.", "Выиграйте 20 разных гонок."]],
 "Baited My Tackle":[["Joli coup de canne", "Baited My Tackle", "Dicker Fang", "Picó el anzuelo", "Ha abboccato", "Клюнуло"],10,0,["Battez Cal dans un défi de pêche.", "Beat Cal in a fishing challenge.", "Besiege Cal bei einer Angel-Herausforderung.", "Vence a Cal en un desafío de pesca.", "Batti Cal in una sfida di pesca.", "Победите Кэла в состязании по рыбалке."]],
 "Stick Fiddler":[["As du manche", "Stick Fiddler", "Joystick-Virtuose", "Virtuoso de la palanca", "Virtuoso del joystick", "Виртуоз джойстика"],10,0,["Terminez une partie sur une borne d'arcade.", "Finish an arcade game.", "Beende ein Spiel am Arcade-Automaten.", "Termina una partida en una máquina recreativa.", "Finisci una partita a un cabinato arcade.", "Пройдите игру на аркадном автомате."]],
 "Road to Rehabilitation":[["La route vers le rétablissement", "Road to Rehabilitation", "Der Weg zur Reha", "Camino a la rehabilitación", "La via della riabilitazione", "Путь к реабилитации"],15,1,["Terminez la dernière mission pour Andy.", "Complete Andy's last mission.", "Schließe Andys letzte Mission ab.", "Completa la última misión de Andy.", "Completa l'ultima missione di Andy.", "Пройдите последнее задание Энди."]],
 "This Was No Boat Accident":[["C'était pas un accident de bateau", "This Was No Boat Accident", "Das war kein Bootsunfall", "No fue un accidente de barco", "Non è stato un incidente in barca", "Это был не несчастный случай на воде"],15,1,["Terminez la dernière mission pour Kenton.", "Complete Kenton's last mission.", "Schließe Kentons letzte Mission ab.", "Completa la última misión de Kenton.", "Completa l'ultima missione di Kenton.", "Пройдите последнее задание Кентона."]],
 "The Lone Rider":[["Cavalier seul", "The Lone Rider", "Der einsame Reiter", "El jinete solitario", "Il cavaliere solitario", "Одинокий ездок"],15,1,["Terminez la dernière mission pour Billy.", "Complete Billy's last mission.", "Schließe Billys letzte Mission ab.", "Completa la última misión de Billy.", "Completa l'ultima missione di Billy.", "Пройдите последнее задание Билли."]],
 "Strangers & Freaks":[["Inconnus et détraqués", "Strangers & Freaks", "Fremde und Freaks", "Extraños y locos", "Sconosciuti e svitati", "Незнакомцы и чудаки"],30,0,["Terminez 8 séries de missions pour des inconnus, partout dans l'État de Leonida.", "Complete 8 series of missions for strangers across Leonida.", "Schließe 8 Missionsreihen für Fremde in ganz Leonida ab.", "Completa 8 series de misiones para desconocidos por toda Leonida.", "Completa 8 serie di missioni per sconosciuti in tutta Leonida.", "Пройдите 8 серий заданий незнакомцев по всей Леониде."]],
 "Supply & Demand":[["L'offre et la demande", "Supply & Demand", "Angebot und Nachfrage", "Oferta y demanda", "Domanda e offerta", "Спрос и предложение"],20,1,["Terminez la dernière mission pour Randy.", "Complete Randy's last mission.", "Schließe Randys letzte Mission ab.", "Completa la última misión de Randy.", "Completa l'ultima missione di Randy.", "Пройдите последнее задание Рэнди."]],
 "Spin On This!":[["Spin On This !", "Spin On This!", "Dreh dich darauf!", "¡Dale vueltas a esto!", "Girati su questo!", "Покрутись-ка на этом!"],15,1,["Terminez la dernière mission pour Tyrone.", "Complete Tyrone's last mission.", "Schließe Tyrones letzte Mission ab.", "Completa la última misión de Tyrone.", "Completa l'ultima missione di Tyrone.", "Пройдите последнее задание Тайрона."]],
 "Positive Mental Attitude":[["Faut rester positifs", "Positive Mental Attitude", "Positiv denken", "Actitud mental positiva", "Atteggiamento positivo", "Позитивный настрой"],10,0,["Méditez à chaque lieu de méditation de la Leonida.", "Meditate at every spot in Leonida.", "Meditiere an jedem Meditationsort in Leonida.", "Medita en todos los puntos de Leonida.", "Medita in ogni punto di Leonida.", "Помедитируйте во всех местах Леониды."]],
 "Fair Game":[["Go élan", "Fair Game", "Freiwild", "Caza legal", "Selvaggina lecita", "Честная добыча"],15,1,["Chassez un animal unique pour Bret.", "Hunt a unique animal for Bret.", "Erlege ein einzigartiges Tier für Bret.", "Caza un animal único para Bret.", "Caccia un animale unico per Bret.", "Добудьте уникальное животное для Брета."]],
 "Don't Touch My Deck":[["Cartes sur table", "Don't Touch My Deck", "Finger weg von meinem Deck", "No toques mi baraja", "Giù le mani dal mio mazzo", "Не трогай мою колоду"],30,0,["Complétez 3 séries de cartes à collectionner.", "Complete 3 sets of collectible cards.", "Vervollständige 3 Sammelkarten-Sets.", "Completa 3 colecciones de cartas.", "Completa 3 serie di carte collezionabili.", "Соберите 3 набора коллекционных карточек."]],
 "You WAiNKer!":[["Coup de WAiNKeur", "You WAiNKer!", "Du WAiNKer!", "¡Menudo WAiNKer!", "Sei un WAiNKer!", "Ну ты и WAiNKer!"],30,0,["Utilisez l'application WAiNK It dans 100 lieux.", "Use WAiNK It at 100 places.", "Nutze WAiNK It an 100 Orten.", "Usa WAiNK It en 100 lugares.", "Usa WAiNK It in 100 luoghi.", "Используйте WAiNK It в 100 местах."]],
 "One Last Thing":[["Une dernière chose", "One Last Thing", "Eine letzte Sache", "Una última cosa", "Un'ultima cosa", "И последнее"],5,0,["Terminez 50 défis.", "Complete 50 challenges.", "Schließe 50 Herausforderungen ab.", "Completa 50 desafíos.", "Completa 50 sfide.", "Выполните 50 испытаний."]],
 "Hot Together":[["Des étoiles plein les yeux", "Hot Together", "Heiß zu zweit", "Calor en pareja", "Bollenti insieme", "Горячая парочка"],20,0,["Avec votre partenaire, semez la police avec 4 étoiles de recherche.", "With your partner, escape a 4-star wanted level.", "Entkomme mit deinem Partner einer Fahndung mit 4 Sternen.", "Con tu compañero, escapa de un nivel de búsqueda de 4 estrellas.", "Con il tuo partner, sfuggi a un livello di sospetto di 4 stelle.", "Вместе с напарником уйдите от розыска в 4 звезды."]],
 "Retail Therapy":[["Shopping thérapeutique", "Retail Therapy", "Shoppingtherapie", "Terapia de compras", "Shopping terapeutico", "Шопинг-терапия"],20,0,["Avec votre partenaire, braquez 3 magasins d'affilée sans perdre vos étoiles.", "With your partner, rob 3 stores in a row without losing your wanted level.", "Raube mit deinem Partner 3 Läden nacheinander aus, ohne die Fahndung loszuwerden.", "Con tu compañero, atraca 3 tiendas seguidas sin perder el nivel de búsqueda.", "Con il tuo partner, rapina 3 negozi di fila senza perdere il livello di sospetto.", "Вместе с напарником ограбьте 3 магазина подряд, не сбросив розыск."]],
 "Whip It Good":[["Ça roule", "Whip It Good", "Hübsch aufgemotzt", "A todo tren", "Mettila a nuovo", "Прокачай как следует"],20,0,["Découvrez 100 véhicules.", "Discover 100 vehicles.", "Entdecke 100 Fahrzeuge.", "Descubre 100 vehículos.", "Scopri 100 veicoli.", "Откройте 100 машин."]],
 "Gunslinger":[["Pro de la gâchette", "Gunslinger", "Revolverheld", "Pistolero", "Asso del grilletto", "Ганфайтер"],10,0,["Abattez 5 ennemis en une seule utilisation de la concentration en combat.", "Take down 5 enemies in a single use of combat focus.", "Schalte 5 Gegner mit einem einzigen Einsatz des Kampffokus aus.", "Abate a 5 enemigos con un solo uso de la concentración en combate.", "Abbatti 5 nemici con un solo uso della concentrazione in combattimento.", "Устраните 5 врагов за одно применение боевой концентрации."]],
 "Catch Me If You Can":[["Arrête-moi si tu peux", "Catch Me If You Can", "Fang mich, wenn du kannst", "Atrápame si puedes", "Prova a prendermi", "Поймай меня, если сможешь"],10,1,["Volez un avion de ligne à l'aéroport de Vice City et décollez.", "Steal an airliner at Vice City's airport and take off.", "Stiehl am Flughafen von Vice City ein Passagierflugzeug und heb ab.", "Roba un avión de pasajeros en el aeropuerto de Vice City y despega.", "Ruba un aereo di linea all'aeroporto di Vice City e decolla.", "Угоните лайнер в аэропорту Вайс-Сити и взлетите."]],
 "Challenging Tank":[["Arrête ton char", "Challenging Tank", "Panzer-Herausforderung", "Un tanque de cuidado", "Sfida al carro armato", "Танковый вызов"],10,1,["Volez un char Rhino à la base militaire et combattez avec.", "Steal a Rhino tank from the military base and fight with it.", "Stiehl einen Rhino-Panzer von der Militärbasis und kämpfe damit.", "Roba un tanque Rhino de la base militar y lucha con él.", "Ruba un carro armato Rhino dalla base militare e combatti con quello.", "Угоните танк Rhino с военной базы и повоюйте на нём."]],
 "Sneakthief":[["Vol furtif", "Sneakthief", "Leisetreter", "Ladrón sigiloso", "Ladro furtivo", "Тихий вор"],10,0,["Dévalisez une bijouterie sans vous faire repérer.", "Rob a jewelry store without being detected.", "Raube ein Juweliergeschäft unbemerkt aus.", "Roba una joyería sin que te detecten.", "Svaligia una gioielleria senza farti scoprire.", "Ограбьте ювелирный магазин незамеченным."]],
 "Maximum Withdrawal":[["Plafond de retrait", "Maximum Withdrawal", "Maximale Abhebung", "Retirada máxima", "Prelievo massimo", "Максимальное снятие"],40,0,["Dévalisez 5 chambres fortes de banque et échappez-vous.", "Rob 5 bank vaults and get away.", "Raube 5 Banktresore aus und entkomme.", "Vacía 5 cámaras acorazadas y escapa.", "Svaligia 5 caveau di banca e fuggi.", "Ограбьте 5 банковских хранилищ и скройтесь."]],
 "A Classic Blitz Play":[["Coup classique de l'attaque éclair", "A Classic Blitz Play", "Klassischer Blitzangriff", "Un clásico ataque relámpago", "Un classico attacco lampo", "Классический блиц"],10,0,["Dévalisez un fourgon blindé et échappez-vous.", "Rob an armored truck and get away.", "Raube einen Geldtransporter aus und entkomme.", "Atraca un furgón blindado y escapa.", "Rapina un furgone blindato e fuggi.", "Ограбьте инкассаторский фургон и скройтесь."]],
 "The Goodtime State":[["L'État du Bonheur", "The Goodtime State", "Der Staat der guten Laune", "El estado de la diversión", "Lo Stato del divertimento", "Штат веселья"],20,0,["Explorez toute la carte de la Leonida.", "Explore all of Leonida.", "Erkunde ganz Leonida.", "Explora toda Leonida.", "Esplora tutta Leonida.", "Исследуйте всю Леониду."]],
 "Pest Control":[["Lutte contre les nuisibles", "Pest Control", "Schädlingsbekämpfung", "Control de plagas", "Disinfestazione", "Борьба с вредителями"],20,0,["Braquez une opération illégale de chacun des gangs.", "Rob an illegal operation of each gang.", "Raube von jeder Gang ein illegales Geschäft aus.", "Atraca un negocio ilegal de cada banda.", "Rapina un'attività illegale di ogni gang.", "Ограбьте незаконный бизнес каждой банды."]],
 "In The Beginning...":[["Au début…", "In The Beginning...", "Am Anfang …", "Al principio…", "In principio…", "В начале…"],5,1,["Buvez un cocktail au bar sur le toit avec vue sur Ocean Beach.", "Have a cocktail at the rooftop bar overlooking Ocean Beach.", "Trink einen Cocktail in der Dachbar mit Blick auf Ocean Beach.", "Tómate un cóctel en el bar de la azotea con vistas a Ocean Beach.", "Bevi un cocktail nel bar sul tetto con vista su Ocean Beach.", "Выпейте коктейль в баре на крыше с видом на Оушен-Бич."]],
 "Capital Offense":[["Capital mal acquis", "Capital Offense", "Kapitalverbrechen", "Delito capital", "Reato capitale", "Капитальное преступление"],5,1,["Volez une voiture dans un showroom et sortez en passant par la vitrine.", "Steal a car from inside a showroom and drive out through the window.", "Stiehl ein Auto im Autohaus und fahr durchs Schaufenster hinaus.", "Roba un coche dentro de un concesionario y sal por el escaparate.", "Ruba un'auto in una concessionaria ed esci dalla vetrina.", "Угоните машину из автосалона и выезжайте через витрину."]],
 "Let's Go Bowling":[["On va au bowling", "Let's Go Bowling", "Gehen wir bowlen", "Vamos a los bolos", "Andiamo al bowling", "Пошли в боулинг"],5,1,["Allez au bowling de Kolt & Associates et faites un carton.", "Go bowling at Kolt & Associates and see it through.", "Geh bei Kolt & Associates bowlen und zieh es durch.", "Ve a la bolera de Kolt & Associates y llega hasta el final.", "Vai al bowling di Kolt & Associates e vai fino in fondo.", "Сыграйте в боулинг у Kolt & Associates и доведите дело до конца."]],
 "Personal Best":[["Record personnel", "Personal Best", "Persönliche Bestleistung", "Marca personal", "Record personale", "Личный рекорд"],5,1,["Montez la Force de Jason et de Lucia au maximum.", "Max out the Strength of both Jason and Lucia.", "Bringe die Stärke von Jason und Lucia aufs Maximum.", "Sube al máximo la Fuerza de Jason y Lucia.", "Porta al massimo la Forza di Jason e Lucia.", "Прокачайте силу Джейсона и Лусии до максимума."]],
 "Actions Speak Louder":[["Les actes sont plus forts", "Actions Speak Louder", "Taten sagen mehr", "Los hechos dicen más", "I fatti contano di più", "Дела говорят громче"],5,1,["Faites évoluer votre profil criminel par vos choix, bons ou mauvais.", "Change your criminal profile through your choices, good or bad.", "Verändere dein kriminelles Profil durch deine Entscheidungen, gut oder schlecht.", "Cambia tu perfil criminal con tus decisiones, buenas o malas.", "Cambia il tuo profilo criminale con le tue scelte, buone o cattive.", "Меняйте свой криминальный профиль поступками, хорошими или плохими."]],
 "Bad Luck, I Guess":[["Pas de bol, j'imagine", "Bad Luck, I Guess", "Pech gehabt, schätze ich", "Mala suerte, supongo", "Sfortuna, immagino", "Не повезло, видимо"],5,1,["Après le chapitre 3, braquez Little Cuba Payday Loans avec Lucia seule et échappez-vous.", "After Chapter 3, rob Little Cuba Payday Loans with Lucia alone and get away.", "Raube nach Kapitel 3 mit Lucia allein Little Cuba Payday Loans aus und entkomme.", "Tras el capítulo 3, atraca Little Cuba Payday Loans solo con Lucia y escapa.", "Dopo il capitolo 3, rapina Little Cuba Payday Loans con la sola Lucia e fuggi.", "После главы 3 ограбьте Little Cuba Payday Loans одной Лусией и скройтесь."]],
 "The Truth Is Out There":[["La vérité est ailleurs", "The Truth Is Out There", "Die Wahrheit ist irgendwo da draußen", "La verdad está ahí fuera", "La verità è là fuori", "Истина где-то рядом"],5,1,["Faites-vous enlever par un OVNI.", "Get abducted by a UFO.", "Lass dich von einem UFO entführen.", "Déjate abducir por un ovni.", "Fatti rapire da un UFO.", "Попадите на борт НЛО."]],
 "Ten Pin":[["Décatombe", "Ten Pin", "Alle Zehne", "Pleno de bolos", "Strike da dieci", "Страйк"],5,1,["À moto, renversez 10 personnes à coups de pied en une minute.", "From a motorcycle, kick 10 people over within a minute.", "Tritt vom Motorrad aus 10 Leute in einer Minute um.", "Desde una moto, derriba a 10 personas a patadas en un minuto.", "In moto, butta giù 10 persone a calci in un minuto.", "С мотоцикла сбейте ногой 10 человек за минуту."]],
 "Dime on the Dollar":[["Pas de petit profit", "Dime on the Dollar", "Kleinvieh macht auch Mist", "Peso a peso", "Pochi spicci alla volta", "Копейка рубль бережёт"],20,0,["Gagnez 250 000 $ en blanchissant des billets marqués avec vos contacts.", "Earn $250,000 by laundering marked bills through your contacts.", "Verdiene 250.000 $, indem du markierte Scheine über deine Kontakte wäschst.", "Gana 250 000 $ blanqueando billetes marcados con tus contactos.", "Guadagna 250.000 $ riciclando banconote segnate con i tuoi contatti.", "Заработайте 250 000 $, отмывая меченые купюры через своих людей."]],
 "Treat Yo Self":[["Faites-vous plaisir", "Treat Yo Self", "Gönn dir was", "Date un capricho", "Concediti uno sfizio", "Побалуй себя"],15,0,["Dépensez 100 000 $ dans les magasins.", "Spend $100,000 across all stores.", "Gib in den Läden insgesamt 100.000 $ aus.", "Gasta 100 000 $ en las tiendas.", "Spendi 100.000 $ nei negozi.", "Потратьте 100 000 $ в магазинах."]],
 "Little Boxes":[["Petits boxes", "Little Boxes", "Kleine Schachteln", "Cajitas", "Piccole scatole", "Маленькие коробочки"],15,0,["Achetez tous les garages.", "Buy every garage.", "Kaufe alle Garagen.", "Compra todos los garajes.", "Compra tutti i garage.", "Купите все гаражи."]],
 "On the Spot":[["De service", "On the Spot", "Zur Stelle", "En el sitio justo", "Sul posto", "На месте"],15,0,["Enregistrez 10 véhicules sur l'application Scooter Bros.", "Register 10 vehicles in the Scooter Bros app.", "Registriere 10 Fahrzeuge in der Scooter-Bros-App.", "Registra 10 vehículos en la app Scooter Bros.", "Registra 10 veicoli nell'app Scooter Bros.", "Зарегистрируйте 10 машин в приложении Scooter Bros."]],
 "Vice Got a Price!":[["C'est le prix de Vice City !", "Vice Got a Price!", "Vice hat seinen Preis!", "¡Vice tiene un precio!", "Vice ha un prezzo!", "У Вайса есть цена!"],0,0,["Débloquez tous les autres : vous êtes une légende de la Leonida.", "Unlock all the others: you are a legend of Leonida.", "Schalte alle anderen frei: Du bist eine Legende von Leonida.", "Desbloquea todos los demás: eres una leyenda de Leonida.", "Sblocca tutti gli altri: sei una leggenda di Leonida.", "Откройте все остальные: вы легенда Леониды."]]};
// story: end
badgeOrder.push(...Object.keys(storyBadges));
const storyName=name=>{const a=storyBadges[name];return a?words(...a[0]):name};
const storyAbout=name=>{const a=storyBadges[name];return a?words(...a[3]):storyTitle()};
// VIceLink's own have their pictures in /vl-badges-2.png, 10 a line.
const chatBadges=['hello','chatty','talker','novelist','parrot','gif1','gif50','gif500','owl','sixsix','giver','star','crew','popular','photo','week','pillar','founder','neighbour','maker'];
const badgeParts={engine:()=>'VI-Engine',vimp:()=>words('Multijoueur','Multiplayer','Mehrspieler','Multijugador','Multigiocatore','Сетевая игра'),solo:()=>words('Solo','Story Mode','Solo','Solo','Solo','Одиночная игра'),link:()=>'VIceLink'};
const badgePicture=id=>{const mine=chatBadges.indexOf(id);if(mine>=0){const box=el('span','','badge-icon chat'),i=el('i');i.style.setProperty('--at',mine%10*100/9+'% '+Math.floor(mine/10)*100+'%');box.append(i);return box}const at=badgeShared[id]??badgeOrder.indexOf(id),box=el('span','','badge-icon'),picture=el('i');if(at<0){box.textContent='🌴';return box}picture.style.setProperty('--at',at%10*100/9+'% '+Math.floor(at/10)*100/6+'%');box.append(picture);return box};
// Others see the unlocked badges only. The owner of the profile also sees what is left to do.
// The story's are badges among the others. Its owner sees those left to gain too, in grey: what a secret one asks for is
// only said after a click, it would tell of the story.
function badgeGrid(list,own,story=[]){
 // Four parts, each under its line: VI-Engine (the benchmark), Story Mode, VIceLink (multiplayer only) and VIceLink (29/12/2026, the user).
 const engine=['bench','rankd','rankc','rankb','ranka','ranks','ranksp','solo1','solo10','solo50','modder','cheater'],partOf=id=>engine.includes(id)?'engine':id==='linked'||chatBadges.includes(id)?'link':'vimp';
 const all=el('div','','badge-parts'),parts={};
 const part=key=>parts[key]??={grid:el('div','',own?'badges progress':'badges'),n:0,of:0};
 for(const key of ['engine','solo','vimp','link'])part(key);
 for(const a of list){
   if(!badges[a.id])continue;const mine=part(partOf(a.id)),grid=mine.grid;mine.of++;if(a.done)mine.n++;
   if(!own&&!a.done)continue;
   const [,name,about]=badges[a.id],item=el('div','',a.done?'badge':'badge todo'),text=el('div');
   item.title=words(...name)+' · '+words(...about);
   text.append(el('b',words(...name)),el('span','+'+a.points,'badge-points'));
   if(own){
     text.append(el('small',words(...about)));
     if(!a.done){
       const hours=a.need>=60&&['started','veteran','legend','solo1','solo10','solo50'].includes(a.id),unit=n=>hours?(n/60).toLocaleString(locale,{maximumFractionDigits:1}):n.toLocaleString(locale);
       const bar=el('progress');bar.max=a.need;bar.value=a.have;bar.setAttribute('aria-label',words(...name));
       text.append(bar,el('small',unit(a.have)+' / '+unit(a.need)+(hours?' h':a.id.startsWith('rank')?' points':'')))
     }
   }
   item.append(badgePicture(a.id),text);grid.append(item)
 }
 const won=new Set(story.map(a=>a.name)),left=own?Object.keys(storyBadges).filter(name=>!won.has(name)).map(name=>({name,points:storyBadges[name][1],todo:true})):[];
 const {grid}=parts.solo;parts.solo.n=story.length;parts.solo.of=Object.keys(storyBadges).length;
 for(const a of [...story,...left]){
   const item=el('div','','badge'+(a.todo?' todo':'')),text=el('div'),about=storyAbout(a.name),hidden=a.todo&&storyBadges[a.name][2];
   item.title=storyName(a.name)+' · '+(hidden?storyTitle():about);
   text.append(el('b',storyName(a.name)));if(a.points)text.append(el('span','+'+a.points,'badge-points'));
   if(own&&hidden){
     const show=button(words('Secret : voir ce qu’il faut faire','Secret: see what to do','Geheim: zeigen, was zu tun ist','Secreto: ver qué hay que hacer','Segreto: vedi cosa fare','Секрет: показать, что делать'),()=>show.replaceWith(el('small',about)),'badge-secret');text.append(show)
   }else if(own)text.append(el('small',about));
   item.append(badgePicture(a.name),text);grid.append(item)
 }
 // By game, under its jacket (31/12/2026, the user): the game's own, the engine's and those of multiplayer. Then VIceLink's.
 for(const [key,keys] of [['gta6',['solo','engine','vimp']],['link',['link']]]){
   const there=keys.filter(k=>parts[k].grid.firstChild);if(!there.length)continue;
   const sum=k=>keys.reduce((n,p)=>n+parts[p][k],0),box=el('section','','badge-game'),head=el('header'),said=el('div'),bar=el('progress');
   bar.max=sum('of');bar.value=sum('n');bar.setAttribute('aria-label',badgeTitle());
   said.append(el('h4',key==='link'?'VIceLink':directoryGames.gta6),el('small',sum('n')+' / '+sum('of')+' '+badgeTitle().toLowerCase()),bar);head.append(key==='link'?ownMark():jacketOf(directoryGames.gta6),said);box.append(head);
   for(const k of there){if(key!=='link'){const line=el('div','','badge-part');line.append(el('b',badgeParts[k]()),el('small',parts[k].n+' / '+parts[k].of));box.append(line)}box.append(parts[k].grid)}
   all.append(box)
 }
 return all
}
// Achievements just unlocked, shown as in the engine (overlay/painted/toast.rs): in the middle of the bottom, a round medal pops in, opens
// into a card with the name and the points, stays, closes and goes. One after the other; from three on, one card says them all.
const wonNext=[];let wonShown=false;
const wonPoints=id=>state.worth?.[id]??storyBadges[id]?.[1]??0;
async function celebrate(won){
 wonNext.push(...(won||[]).filter(id=>(badges[id]||badgeOrder.includes(id))&&!wonNext.includes(id)));
 if(wonShown||!wonNext.length)return;
 wonShown=true;
 const ids=wonNext.splice(0,wonNext.length>=3?wonNext.length:1),many=ids.length>1,nameOf=id=>badges[id]?words(...badges[id][1]):storyName(id),sum=ids.reduce((n,id)=>n+wonPoints(id),0);
 const box=button('',()=>{box.remove();settingsPanel('badges')},'won'),medal=el('span','','won-medal'),text=el('span','','won-text');box.setAttribute('role','status');
 medal.append(badgePicture(ids[0]));text.append(el('small',many?ids.length+' '+words('succès débloqués','achievements unlocked','Erfolge freigeschaltet','logros desbloqueados','obiettivi sbloccati','достижений получено'):words('Succès débloqué','Achievement unlocked','Erfolg freigeschaltet','Logro desbloqueado','Obiettivo sbloccato','Достижение получено')),el('b',ids.map(nameOf).join(', ')));
 const open=el('span','','won-open');open.append(text);if(sum){const n=el('span','','won-points');n.append(el('b','+'+sum),el('small','VP'));open.append(n)}
 if(!many)box.title=badges[ids[0]]?words(...badges[ids[0]][2]):storyAbout(ids[0]);
 box.append(medal,open);document.body.append(box);if(box.showPopover){box.popover='manual';box.showPopover()}
 // Another program is in front (a game): the app shows it over it. VI-Engine shows those of the game itself.
 if(desktopApp&&(document.hidden||!document.hasFocus()))desktopApp.postMessage(['TOAST','won',text.firstChild.textContent,ids.map(nameOf).join(', ').slice(0,150)+(sum?' · +'+sum+' VP':'')].join('\t'));
 const rest=ms=>new Promise(done=>setTimeout(done,ms)),wide=open.scrollWidth;
 await rest(420);open.style.width=wide+'px';box.classList.add('open');await rest(5300);open.style.width='0px';box.classList.remove('open');await rest(380);box.classList.add('gone');await rest(280);
 box.remove();wonShown=false;celebrate()
}
// Those gained elsewhere (the game, the benchmark, friends, reactions): asked now and then while the page is looked at.
const askWon=()=>{if(state?.user&&(!document.hidden||desktopApp))api('won',{}).then(r=>celebrate(r.won)).catch(()=>{})};
setTimeout(askWon,6000);setInterval(askWon,180000);
// --- Badges to wear, unlocked by the VIcePoints ---------------------------------------------------------------
// id, points needed (the same list as in visocial.mjs), metal, name, drawing in a 24 x 24 square. All drawn here.
const tagList=[
 ['tourist',25,'bronze',['Touriste','Tourist','Tourist','Turista','Turista','Турист'],'M4 8H20V19H4ZM9 8V5H15V8M4 12H20M12 11V14'],
 ['wave',75,'bronze',['Plagiste','Beachgoer','Strandgast','Playero','Bagnante','Пляжник'],'M2 9Q5 5 8 9T14 9T20 9M2 14Q5 10 8 14T14 14T20 14M2 19Q5 15 8 19T14 19T20 19'],
 ['sunset',150,'bronze',['Coucher de soleil','Sunset','Sonnenuntergang','Atardecer','Tramonto','Закат'],'M5 14A7 7 0 0 1 19 14ZM3 17H21M6 20H18M12 3V5M4.500 6.500L6 8M19.500 6.500L18 8'],
 ['palm',250,'bronze',['Sous les palmiers','Under the palms','Unter Palmen','Bajo las palmeras','Sotto le palme','Под пальмами'],'M12 21Q11 14 13 9M13 9Q9 5 4 8M13 9Q9 8 6 13M13 9Q14 4 19 4M13 9Q18 7 21 11M13 9Q17 10 18 15M8 21H17'],
 ['cocktail',400,'silver',['Happy hour','Happy hour','Happy Hour','Happy hour','Happy hour','Счастливый час'],'M4 5H20L12 13ZM12 13V20M8 20H16M16 5L19 2M8 8.500H16'],
 ['wheel',600,'silver',['Pilote','Driver','Fahrer','Piloto','Pilota','Гонщик'],'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M14.500 12a2.500 2.500 0 1 1-5 0a2.500 2.500 0 1 1 5 0M3 11H9.500M14.500 11H21M12 14.500V21'],
 ['bolt',800,'silver',['Néon','Neon','Neon','Neón','Neon','Неон'],'M13 2L5 13H11L10 22L19 10H13Z'],
 ['moon',1000,'silver',['Noctambule','Night owl','Nachteule','Noctámbulo','Nottambulo','Полуночник'],'M19 15A8 8 0 1 1 10 4A6.500 6.500 0 0 0 19 15ZM17 4V8M15 6H19'],
 ['skyline',1300,'gold',['Skyline','Skyline','Skyline','Skyline','Skyline','Силуэт города'],'M3 21V12H7V21M7 21V6H12V21M12 21V9H16V21M16 21V14H21V21M2 21H22M9.500 6V3M9 10H10M9 14H10M14 13V13.100'],
 ['anchor',1600,'gold',['Capitaine','Captain','Kapitän','Capitán','Capitano','Капитан'],'M14 5a2 2 0 1 1-4 0a2 2 0 1 1 4 0M12 7V21M7 11H17M4 14Q5 21 12 21Q19 21 20 14M4 14L2.500 16.500M4 14L7 15.500M20 14L21.500 16.500M20 14L17 15.500'],
 ['gem',1900,'gold',['Diamant','Diamond','Diamant','Diamante','Diamante','Бриллиант'],'M7 4H17L22 10L12 21L2 10ZM2 10H22M7 4L9 10L12 21L15 10L17 4M9 10L12 4L15 10'],
 ['shark',2200,'neon',['Requin','Shark','Hai','Tiburón','Squalo','Акула'],'M4 17Q8 5 17 3Q14 9 17 17M2 17Q5 14.500 8 17T14 17T20 17M4 21Q7 18.500 10 21T16 21T22 21'],
 ['crown',2500,'neon',['Couronne de Vice','Crown of Vice','Krone von Vice','Corona de Vice','Corona di Vice','Корона Вайса'],'M3 7L7.500 12L12 4L16.500 12L21 7L19 19H5ZM5 16H19'],
 ['legend',2800,'neon',['Légende','Legend','Legende','Leyenda','Leggenda','Легенда'],'M12 2L15 9L22 9.500L16.500 14L18.500 21L12 17L5.500 21L7.500 14L2 9.500L9 9Z']];
const metals={bronze:['#ffd0a3','#c06b34','#5b2a14'],silver:['#ffffff','#9fb4cf','#3b4a66'],gold:['#fff3b0','#f0a92b','#7a3f08'],neon:['#7be9ff','#ff5fae','#5b1b8f']};
const frames={bronze:'M32 3A29 29 0 1 1 31.900 3Z',silver:'M32 3L57 17.500V46.500L32 61L7 46.500V17.500Z',gold:'M32 3L58 12V32Q58 52 32 62Q6 52 6 32V12Z',neon:'M32 2L40 11L52 9L54 21L63 28L56 38L58 50L46 52L38 62L28 56L16 59L12 47L2 40L8 29L4 17L16 14L22 4Z'};
let tagSerial=0;
function tagArt(id,size=44){
 const tag=tagList.find(x=>x[0]===id);if(!tag)return null;const [,need,metal,names,path]=tag,ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),key='tag'+(++tagSerial),[light,mid,dark]=metals[metal];
 const add=(where,name,at)=>{const n=document.createElementNS(ns,name);for(const [k,v] of Object.entries(at))n.setAttribute(k,v);where.append(n);return n};
 svg.setAttribute('viewBox','0 0 64 64');svg.style.width=svg.style.height=size+'px';svg.setAttribute('class','tag-art '+metal);svg.setAttribute('role','img');svg.setAttribute('aria-label',words(...names));
 const defs=add(svg,'defs',{}),rim=add(defs,'linearGradient',{id:key+'r',x1:0,y1:0,x2:1,y2:1});for(const [at,c] of [[0,light],[.45,mid],[.55,light],[1,dark]])add(rim,'stop',{offset:at,'stop-color':c});
 const face=add(defs,'radialGradient',{id:key+'f',cx:.35,cy:.25,r:.95});for(const [at,c] of [[0,mid],[1,dark]])add(face,'stop',{offset:at,'stop-color':c});
 add(svg,'path',{d:frames[metal],fill:'url(#'+key+'f)',stroke:'url(#'+key+'r)','stroke-width':4,'stroke-linejoin':'round'});
 add(svg,'path',{d:path,transform:'translate(15.200 15.200) scale(1.400)',fill:'none',stroke:'#fff','stroke-width':1.9,'stroke-linecap':'round','stroke-linejoin':'round'});
 const title=add(svg,'title',{});title.textContent=words(...names)+' · '+need.toLocaleString(locale)+' VP';return svg
}
const tagWords=k=>({mine:words('Mes badges','My badges','Meine Abzeichen','Mis insignias','I miei distintivi','Мои значки'),text:words('Ils se débloquent avec tes VIcePoints. Choisis-en jusqu’à 5 pour ton profil : le premier s’affiche à côté de ton nom.','Your VIcePoints unlock them. Pick up to 5 for your profile: the first one shows next to your name.','Deine VIcePoints schalten sie frei. Wähle bis zu 5 für dein Profil: Das erste steht neben deinem Namen.','Se desbloquean con tus VIcePoints. Elige hasta 5 para tu perfil: el primero aparece junto a tu nombre.','Si sbloccano con i tuoi VIcePoints. Scegline fino a 5 per il profilo: il primo appare accanto al nome.','Открываются за VIcePoints. Выбери до 5 для профиля: первый виден рядом с именем.'),
 stats:words('Statistiques','Statistics','Statistik','Estadísticas','Statistiche','Статистика')})[k];
function tagRow(pins,size){const row=el('div','','tag-row');for(const id of pins||[]){const art=tagArt(id,size);if(art)row.append(art)}return row}
function tagChooser(data){
 const page=el('div','','tag-grid'),pins=[...data.look.pins||[]],mine=data.score||0;
 const draw=()=>page.replaceChildren(...tagList.map(([id,need,,names])=>{
   const open=mine>=need,at=pins.indexOf(id),b=button('',async()=>{
     if(at>=0)pins.splice(at,1);else if(pins.length>=5)return notify(words('5 badges au plus. Retires-en un.','5 badges at most. Take one off.','Höchstens 5 Abzeichen. Nimm eins ab.','5 insignias como máximo. Quita una.','5 distintivi al massimo. Togline uno.','Не больше 5 значков. Убери один.'));else pins.push(id);
     await api('look',{pins});draw()
   },'tag-pick');b.disabled=!open;b.setAttribute('aria-pressed',String(at>=0));b.append(tagArt(id,58),el('b',words(...names)),el('small',need.toLocaleString(locale)+' VP'));if(at>=0)b.append(el('i',String(at+1)));
   if(!open){const bar=el('progress');bar.max=need;bar.value=mine;b.append(bar)}return b
 }));draw();return page
}
// The games of a profile, a card each with its jacket: the time, the achievements and the benchmark of that game (31/12/2026, the user).
const timeText=min=>min<60?min+' min':(min/60).toLocaleString(locale,{maximumFractionDigits:1})+' h';
function jacketOf(name){
 const box=el('span','','game-jacket'),img=new Image(),key=gameKeys.get(titleKey(name));img.alt='';box.append(gameArt(key==='gta6'?'solo':name),img);setArtwork(img,{name,key,id:key?'catalog-'+key:'name-'+titleKey(name)});return box
}
const ownMark=()=>{const box=el('span','','game-jacket own'),img=new Image();img.alt='';img.src='/vl-vicelink.png';box.append(img);return box};
function benchLine(b){
 const box=el('details','','bench-line-card'),head=el('summary'),said=el('div');
 said.append(el('b',b.score.toLocaleString(locale)+' / '+(50000).toLocaleString(locale)),el('small',b.avg.toLocaleString(locale,{maximumFractionDigits:1})+' FPS · '+(b.weather==='day'?'☀ '+dayWord():'⛈ '+stormWord())+' · '+b.pc.gpu));
 head.append(el('i',b.rank),said,icon('down'));box.append(head,benchCard(b));return box
}
function gameCards(data,name){
 const s=data.stats||{},box=el('div','','game-cards'),benches=[data.bench,data.benchDay].filter(Boolean),times=new Map();let solo=0;
 for(const [game,min] of s.games||[]){if(game==='solo'||gameKeys.get(titleKey(game))==='gta6')solo+=min;else if(game!=='vimp'&&gameName(game))times.set(game,(times.get(game)||0)+min)}
 const multi=(s.minutes||0)+((s.games||[]).find(g=>g[0]==='vimp')?.[1]||0),all=Object.keys(storyBadges).length;
 if(solo||multi||benches.length||data.story.length){
   const card=el('article','','game-card big'),body=el('div','','game-said'),line=el('div','','game-hours');
   for(const [mode,min] of [['solo',solo],['vimp',multi]])if(min){const one=el('span');one.append(gameArt(mode),el('b',timeText(min)),el('small',mode==='solo'?badgeParts.solo():badgeParts.vimp()));line.append(one)}
   body.append(el('h4',directoryGames.gta6));if(line.firstChild)body.append(line);
   const won=button('',()=>trophies(name),'game-won'),bar=el('progress'),top=el('div'),last=el('div','','game-won-last');bar.max=all;bar.value=data.story.length;bar.setAttribute('aria-label',badgeTitle());
   top.append(el('span',badgeTitle()),el('b',data.story.length+' / '+all));for(const a of data.story.slice(-7))last.append(badgePicture(a.name));won.append(top,bar);if(last.firstChild)won.append(last);body.append(won);
   card.append(jacketOf(directoryGames.gta6),body);
   if(benches.length){const part=el('div','','game-bench');part.append(el('h5','Benchmark'),...benches.map(benchLine));card.append(part)}
   box.append(card)
 }
 const rest=el('div','','game-more');
 for(const [game,min] of [...times].sort((a,b)=>b[1]-a[1]).slice(0,12)){const card=el('article','','game-card'),body=el('div','','game-said');body.append(el('h4',gameName(game)),el('small',timeText(min)));card.append(jacketOf(game),body);rest.append(card)}
 if(rest.firstChild)box.append(rest);
 const own=data.achievements.filter(a=>chatBadges.includes(a.id)||a.id==='linked'),done=own.filter(a=>a.done).length;
 if(done){const card=button('',()=>trophies(name),'game-card link'),body=el('div','','game-said'),bar=el('progress'),top=el('div','','game-link-top');bar.max=own.length;bar.value=done;bar.setAttribute('aria-label',badgeTitle());top.append(el('span',badgeTitle()),el('b',done+' / '+own.length));body.append(el('h4','VIceLink'),top,bar);card.append(ownMark(),body);box.append(card)}
 return box
}
const gamesTitle=()=>words('Jeux','Games','Spiele','Juegos','Giochi','Игры');
function statTiles(s){
 const grid=el('div','','stat-tiles'),n=v=>v.toLocaleString(locale);
 for(const [shape,value,name] of [['chatOn',n(s.messages),words('Messages envoyés','Messages sent','Nachrichten','Mensajes enviados','Messaggi inviati','Сообщений')],['smile',n(s.received),words('Réactions reçues','Reactions received','Reaktionen erhalten','Reacciones recibidas','Reazioni ricevute','Реакций получено')],['pin',n(s.given),words('Réactions données','Reactions given','Reaktionen gegeben','Reacciones dadas','Reazioni date','Реакций поставлено')],['reply',n(s.replies),words('Réponses','Replies','Antworten','Respuestas','Risposte','Ответов')],
   ['image',n(s.pictures),words('Images partagées','Pictures shared','Bilder geteilt','Imágenes compartidas','Immagini condivise','Картинок')],['film',n(s.gifs),words('GIF envoyés','GIFs sent','GIFs gesendet','GIF enviados','GIF inviate','GIF')],['date',n(s.days),words('Jours actifs','Active days','Aktive Tage','Días activos','Giorni attivi','Активных дней')],['people',n(s.friends),words('Amis','Friends','Freunde','Amigos','Amici','Друзей')],
   ['compass',n(s.clubs),words('Communautés','Communities','Communitys','Comunidades','Community','Сообществ')],['server',n(s.servers),words('Serveurs rejoints','Servers joined','Beigetretene Server','Servidores visitados','Server visitati','Серверов')],['pad',((s.minutes+(s.games||[]).reduce((n,g)=>n+g[1],0))/60).toLocaleString(locale,{maximumFractionDigits:1})+' h',words('Temps de jeu','Play time','Spielzeit','Tiempo de juego','Tempo di gioco','Время в игре')]]){
   const box=el('div','','stat-tile');box.append(icon(shape),el('b',value),el('small',name));grid.append(box)
 }
 return grid
}
function profileSection(title,...nodes){const s=el('div','','profile-section');s.append(el('h3',title),...nodes);return s}
function playCard(mode){const box=el('div','','play-card'),said=el('span'),draw=()=>{said.replaceChildren(el('small',words('Joue en ce moment','Playing now','Spielt gerade','Jugando ahora','Sta giocando','Сейчас играет')),el('b',gameName(mode)||'…'));box.replaceChildren(gameArt(mode),said)};draw();return box}
function profileHead(data){
 const cover=el('div','','cover'),top=el('div','','profile-top'),pic=avatar(data.name,false),identity=el('div','','identity'),line=el('div','','identity-line');
 const nick=el('strong',data.name),pill=el('span',t(state.titles[data.role]||data.role),'role-pill'),feeling=el('p','','mood'),actions=el('div','','profile-actions');
 pill.dataset.role=data.role;if(data.online)pic.classList.add('present');
 line.append(nick,pill);if(Number.isFinite(data.score)){const chip=el('span','','vp-line');chip.append(pointsDot(data.name,data.score),el('b',data.score.toLocaleString(locale)));line.append(chip)}identity.append(line,...data.look?.pins?.length?[tagRow(data.look.pins,46)]:[],el('small','vi:'+publicAccount(data.id),'account-id'),...data.playing?[playCard(data.playing)]:[],feeling);{const face=el('span','','face profile-face');face.dataset.here=data.here||'';face.title=hereWord(data.here);face.append(pic);top.append(face,actions)}
 return {cover,top,pic,identity,nick,feeling,actions}
}
const trophyTitle=()=>words('Succès et badges','Achievements and badges','Erfolge und Abzeichen','Logros e insignias','Obiettivi e distintivi','Достижения и значки');
// The achievements and the badges of somebody, on a page of their own.
async function trophies(name){
 const data=await api('profile?name='+encodeURIComponent(name)),me=state.user?.name===name,score=data.score||0,page=el('div','','profile-page trophies'),top=el('div','','trophy-top'),who=el('div'),done=data.achievements.filter(a=>a.done).length;
 who.append(el('strong',name),el('span',score.toLocaleString(locale)+' '+pointsWord()));top.append(avatar(name,false),who);
 const back=button(words('Voir le profil','See the profile','Profil ansehen','Ver el perfil','Vedi il profilo','Открыть профиль'),()=>profile(name));top.append(back);
 let shelf;if(me){shelf=[el('p',tagWords('text')),tagChooser(data)]}else{
   const grid=el('div','','tag-grid');grid.append(...tagList.map(([id,need,,names])=>{const box=el('div','','tag-pick');box.toggleAttribute('data-shut',score<need);box.append(tagArt(id,58),el('b',words(...names)),el('small',need.toLocaleString(locale)+' VP'));return box}));shelf=[grid]}
 page.append(top,profileSection(me?tagWords('mine'):'Badges · '+tagList.filter(x=>score>=x[1]).length+' / '+tagList.length,...shelf),profileSection(badgeTitle()+' · '+(done+data.story.length)+' / '+(data.achievements.length+55),badgeGrid(data.achievements,me,data.story)));
 show(trophyTitle(),page)
}
async function profile(name){
 if(state.user?.name===name)return settingsPanel();
 const data=await api('profile?name='+encodeURIComponent(name));
 const {cover,top,identity,nick,feeling,actions:buttons}=profileHead(data);
 drawCover(cover,data.theme||0,data.look.banner?bannerImage(name,data.look.banner==='video'):null);
 nick.style.color=readable(data.look.accent);feeling.textContent=mood(data.look);
 if(state.user){
   const line=state.friends.find(f=>f.id===data.id),b=button('',async()=>{if(await friend('add',data.id)){b.disabled=true;b.replaceChildren(icon('check'),el('span',line?dw('isFriend'):dw('sent')))}});
   b.append(icon(line?.ok?'check':'plus'),el('span',line?.ok?dw('isFriend'):line?.mine?dw('sent'):line?dw('accept'):dw('add')));b.disabled=!!line&&(!!line.ok||!!line.mine);buttons.append(b)
 }
 if(state.user)buttons.append(button(words('Message privé','Direct message','Nachricht','Mensaje','Messaggio','Сообщение'),()=>openDM(data.id,data.name),'primary dmStart'));
 const page=el('div','','profile-page'),done=data.achievements.filter(a=>a.done).length;
 if(data.bio)page.append(profileSection(words('À propos','About','Über mich','Acerca de','Informazioni','О себе'),el('p',data.bio,'bio')));
 {const games=gameCards(data,name);if(games.firstChild)page.append(profileSection(gamesTitle(),games))}
 {const all=button('',()=>trophies(name),'trophy-open');all.append(icon('crown'),el('span',trophyTitle()),el('b',(done+data.story.length)+' / '+(data.achievements.length+55)));page.append(all)}
 if(data.linked?.length)page.append(profileSection(lkw('title'),linkedList(data.linked)));
 if(data.look.links.length)page.append(profileSection(words('Liens','Links','Links','Enlaces','Link','Ссылки'),linkList(data.look.links)));
 if(data.stats)page.append(profileSection(tagWords('stats'),statTiles(data.stats)));
 show('VIceLink',cover,top,identity,page);
 if(data.restrictions&&!['admin','banned'].includes(data.role)){
   const actions=el('div','','staff-actions');page.append(profileSection(words('Modération','Moderation','Moderation','Moderación','Moderazione','Модерация'),actions));
   function action(title,key,op,muted){
     const control=ico(title,key,async()=>{
       if(!confirm(title+' · '+data.name+' ?'))return;
       await api('moderate',{id:data.id,op,muted});
       if(muted===undefined)$('modal').close();else await profile(name)
     });
     control.setAttribute('aria-label',title);control.dataset.op=op;
     if(muted===false)control.classList.add('restore');actions.append(control)
   }
   for(const [op,title] of [['chat',tr('écrit','chat')],['voice',tr('vocal','voice')]]){
     const muted=!!data.restrictions[op];
     action((muted?tr('Réactiver','Unmute'):tr('Couper','Mute'))+' · '+title,op==='chat'?(muted?'chatOn':'chatOff'):(muted?'mic':'off'),op,!muted)
   }
   action(tr('Expulser','Kick'),'kick','kick');action(tr('Bannir','Ban'),'ban','ban');action(words('Bannir avec son appareil et son adresse','Ban with their device and address','Mit Gerät und Adresse bannen','Banear con su dispositivo y dirección','Banna con dispositivo e indirizzo','Забанить с устройством и адресом'),'ban','barAll')
 }
}
const accents=['','#62eaff','#7cb8ff','#b49bff','#ff72ba','#ff7d7d','#ffa45c','#ffd166','#a8e05f','#5ff0ac','#d8dcef'];
// "Social" (light) and "Dark" are plain: no neon, no light under the mouse, no pictures behind the lists.
const plainLooks=['social','dark'];
// A theme of one's own ('own'): Dusk's shapes with the colours and the picture somebody chose. Whatever they are, white text stays
// readable on the ground (kept dark enough) and dark text on the buttons (kept light enough).
const ownFirst={base:'#3a2550',accent:'#ff9ccb',light:'#7be9ff',dim:45},ownNames=['--ground','--deep','--soft','--panel-1','--panel-2','--field','--accent','--light','--base-colour','--trees','--bar-on'];
const rgbOf=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)),hexOf=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mixed=(a,b,part)=>hexOf(rgbOf(a).map((v,i)=>v+(rgbOf(b)[i]-v)*part));
const lightOf=hex=>{const [r,g,b]=rgbOf(hex).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
function ownColours(own,ground){
 let {base,accent,light,dim}={...ownFirst,...own};
 for(let i=0;i<40&&lightOf(base)>.11;i++)base=mixed(base,'#000000',.07);
 for(let i=0;i<40&&lightOf(accent)<.36;i++)accent=mixed(accent,'#ffffff',.08);
 for(let i=0;i<40&&lightOf(light)<.4;i++)light=mixed(light,'#ffffff',.08);
 const deep=mixed(base,'#000000',.5),veil=deep+Math.round(dim*2.55).toString(16).padStart(2,'0');
 return {'--ground':ground?`linear-gradient(${veil},${veil}),url("${ground}") center/cover no-repeat`:`radial-gradient(120% 130% at 92% 0,${mixed(base,accent,.42)} 0,${mixed(base,accent,.2)} 34%,${base} 72%,${mixed(base,'#000000',.2)} 100%)`,
  '--deep':deep,'--soft':mixed('#ffffff',accent,.16),'--panel-1':mixed(base,'#000000',.45)+(ground?'a6':'59'),'--panel-2':mixed(base,'#000000',.3),'--field':mixed(base,'#000000',.62)+'b3','--accent':accent,'--light':light,'--base-colour':base,'--trees':ground?'none':'','--bar-on':`linear-gradient(90deg,#fff 0,#fff 55%,${mixed('#ffffff',accent,.45)} 100%)`}
}
// The colours, the picture and how dark it is: for one's own theme and for a community's.
function themeEditor(box,values,ground,set,picture,note){
 const draw=()=>{
     const line=el('div','','own-colours'),now={...ownFirst,...values},pics=el('div','','photo-actions'),soon=key=>v=>{values={...ownFirst,...values,[key]:v};set(values)};
     for(const [key,name] of [['base',words('Fond','Background','Hintergrund','Fondo','Sfondo','Фон')],['accent',words('Boutons','Buttons','Knöpfe','Botones','Pulsanti','Кнопки')],['light',words('Détails','Details','Details','Detalles','Dettagli','Детали')]]){const l=el('label'),i=el('input');i.type='color';i.value=now[key];i.oninput=()=>soon(key)(i.value);l.append(i,el('span',name));line.append(l)}
     const choose=button('',()=>picker(async file=>{let pic;try{pic=await shrink(file,1920,1080)}catch{return badPic(2)}ground=await picture(pic.data);draw()}),'primary');choose.append(icon('image'),el('span',words('Choisir une image de fond','Choose a background picture','Hintergrundbild wählen','Elegir una imagen de fondo','Scegli uno sfondo','Выбрать фон')));pics.append(choose);
     if(ground){const drop=button('',async()=>{ground=await picture(null);draw()});drop.textContent=words('Retirer l’image','Remove the picture','Bild entfernen','Quitar la imagen','Rimuovi l’immagine','Убрать картинку');pics.append(drop)}
     box.replaceChildren(line,pics);
     if(ground){const l=el('label','','own-dim'),i=el('input');i.type='range';i.min=0;i.max=90;i.step=5;i.value=now.dim;i.oninput=()=>soon('dim')(Number(i.value));l.append(el('span',words('Assombrir l’image','Darken the picture','Bild abdunkeln','Oscurecer la imagen','Scurisci l’immagine','Затемнить картинку')),i);box.append(l)}
     box.append(el('p',note))
 };draw();return box
}
const groundPicture=()=>state?.user?.ground?mediaBase+'ground?v='+state.user.ground:'';
function applyLook(){
 const first={theme:'vice',density:'normal',size:'normal'},ui=state?state.user?.ui||first:saved('vi-ui',first),root=document.documentElement;
 if(state)keep('vi-ui',JSON.stringify(ui));   // the next opening starts with the right colours
 // In a community that has a theme: its own when its owner asks for it, or when this person chose to wear it; otherwise theirs.
 const club=!state?null:place?myClub(place):room&&!exploring?{id:0,theme:state.homeCard?.theme}:null,theirs=club?.theme&&(club.theme.force||saved('vl-worn',[]).includes(club.id))?club.theme:null,plain=!theirs&&plainLooks.includes(ui.theme);
 root.toggleAttribute('data-plain',plain);root.classList.toggle('effects',effects&&!plain);
 // Dusk ('vice') and Ocean are the two looks of the whole site (theme.js): the one of this browser counts, the account's is the first.
 const mine=!!theirs||ui.theme==='own',scene=!theirs&&['city','coast'].includes(ui.theme),site=mine||scene||['vice','ocean'].includes(ui.theme),colours=theirs?ownColours(theirs,theirs.ground?mediaBase+(club.id?'club-ground?id='+club.id+'&v=':'home-ground?v=')+theirs.ground:''):mine?ownColours(ui.own,groundPicture()):{};
 for(const name of ownNames)colours[name]?root.style.setProperty(name,colours[name]):root.style.removeProperty(name);
 if(mine||scene)root.dataset.theme='crepuscule';else if(site)viTheme.wear(viTheme.chosen()||(ui.theme==='ocean'?'ocean':'crepuscule'),!!viTheme.chosen()||!!state);else viTheme.off();
 root.dataset.ui=scene?ui.theme:site?'vice':ui.theme;root.dataset.density=ui.density;root.dataset.size=ui.size
}
// The themes as small posters: each with its own scene, the chosen one lit, the others dimmed.
function themeTiles(list,now,change){
 const box=el('div','','theme-tiles');
 for(const [key,name] of list){
   const b=button('',async()=>{await change(key);for(const o of box.children)o.setAttribute('aria-pressed',String(o===b))},'theme-tile');b.dataset.look=key;
   b.append(el('i'),el('b',name));b.setAttribute('aria-pressed',String(key===now));box.append(b)
 }
 return box
}
// The options window: the account first, then what belongs to this device.
// Accounts of other sites shown on the profile (links.mjs): checked by the site, so the name is really theirs.
const lkw=k=>({title:words('Comptes liés','Linked accounts','Verknüpfte Konten','Cuentas vinculadas','Account collegati','Связанные аккаунты'),
 text:words('Montre tes autres comptes sur ton profil. Ils sont vérifiés : personne ne peut mettre le tien. Le site garde seulement ton pseudo et ton numéro là-bas.','Show your other accounts on your profile. They are checked: nobody can use yours. The site only keeps your name and number there.','Zeige deine anderen Konten im Profil. Sie werden geprüft: Niemand kann deins verwenden. Gespeichert werden nur Name und Nummer.','Muestra tus otras cuentas en tu perfil. Están verificadas: nadie puede usar la tuya. Solo se guardan tu nombre y tu número.','Mostra gli altri account sul profilo. Sono verificati: nessuno può usare il tuo. Il sito salva solo nome e numero.','Покажи другие аккаунты в профиле. Они проверяются: никто не сможет указать твой. Сохраняются только имя и номер.'),
 link:words('Lier','Link','Verknüpfen','Vincular','Collega','Связать'),drop:words('Retirer','Remove','Entfernen','Quitar','Rimuovi','Убрать'),name:words('Ton pseudo GitHub','Your GitHub name','Dein GitHub-Name','Tu nombre en GitHub','Il tuo nome GitHub','Твоё имя на GitHub'),
 code:words('Copie ce code dans la bio de ton profil GitHub, enregistre là-bas, puis vérifie. Tu pourras l’enlever après.','Copy this code into the bio of your GitHub profile, save there, then check. You can remove it afterwards.','Kopiere diesen Code in die Bio deines GitHub-Profils, speichere dort und prüfe dann. Danach kannst du ihn entfernen.','Copia este código en la bio de tu perfil de GitHub, guarda allí y luego verifica. Después puedes quitarlo.','Copia questo codice nella bio del tuo profilo GitHub, salva lì, poi verifica. Dopo puoi toglierlo.','Скопируй этот код в био профиля GitHub, сохрани там и проверь. Потом его можно убрать.'),
 open:words('Ouvrir GitHub','Open GitHub','GitHub öffnen','Abrir GitHub','Apri GitHub','Открыть GitHub'),check:words('Vérifier','Check','Prüfen','Verificar','Verifica','Проверить'),
 notYet:words('Le code n’est pas encore dans ta bio GitHub.','The code is not in your GitHub bio yet.','Der Code steht noch nicht in deiner GitHub-Bio.','El código aún no está en tu bio de GitHub.','Il codice non è ancora nella tua bio GitHub.','Кода пока нет в био GitHub.'),
 none:words('Ce compte GitHub n’existe pas.','This GitHub account does not exist.','Dieses GitHub-Konto gibt es nicht.','Esta cuenta de GitHub no existe.','Questo account GitHub non esiste.','Такого аккаунта GitHub нет.'),
 taken:words('Ce compte est déjà sur un autre profil.','This account is already on another profile.','Dieses Konto ist schon in einem anderen Profil.','Esta cuenta ya está en otro perfil.','Questo account è già su un altro profilo.','Этот аккаунт уже в другом профиле.'),
 there:words('Continue dans la page qui vient de s’ouvrir.','Continue in the page that just opened.','Mach auf der geöffneten Seite weiter.','Continúa en la página que se ha abierto.','Continua nella pagina appena aperta.','Продолжи на открывшейся странице.'),ok:words('Compte vérifié','Checked account','Geprüftes Konto','Cuenta verificada','Account verificato','Проверенный аккаунт')}[k]);
const linkNames={github:['GitHub','code','#d5dae6'],steam:['Steam','pad','#7cc7ff'],discord:['Discord','chatOn','#8b95ff']};
function linkedList(rows){
 const box=el('div','','profile-links');
 for(const r of rows){const [name,sign,tint]=linkNames[r.service]||[r.service,'globe','#7be9ff'],a=el('a','','site-link checked'),text=el('span'),ok=icon('check');a.href=r.url;a.target='_blank';a.rel='noopener noreferrer nofollow';a.style.setProperty('--site',tint);a.title=lkw('ok');ok.classList.add('site-ok');text.append(el('b',name),el('small',r.name));a.append(icon(sign),text,ok);box.append(a)}
 return box
}
function linkedBox(){
 const box=el('div','','linked-box'),draw=d=>{
   box.replaceChildren(el('p',lkw('text'),'hint'));
   for(const id of ['discord','github','steam']){
     if(id==='discord'&&!d.discord&&!d.accounts.some(a=>a.service===id))continue;
     const [name,sign,tint]=linkNames[id],has=d.accounts.find(a=>a.service===id),row=el('div','','linked-row'),text=el('span');row.style.setProperty('--site',tint);text.append(el('b',name),el('small',has?.name||''));row.append(icon(sign),text);
     const act=async body=>{try{draw(await api('link',body))}catch(e){notify(e.status===412?lkw('notYet'):e.status===404?lkw('none'):e.status===409?lkw('taken'):e.message)}};
     if(has)row.append(button(lkw('drop'),()=>act({op:'drop',service:id})));
     else if(id==='github'){
       if(d.code){
         const code=el('code',d.code.code),tools=el('div','','linked-tools'),go=link(lkw('open'),'https://github.com/settings/profile');go.target='_blank';go.rel='noopener noreferrer';
         tools.append(code,ico('Copier','copy',async()=>{await navigator.clipboard.writeText(d.code.code);notify(words('Copié','Copied','Kopiert','Copiado','Copiato','Скопировано'))}),go,button(lkw('check'),()=>act({op:'check'}),'primary'));text.lastChild.textContent=d.code.name;row.append(tools,el('p',lkw('code')))
       }else{const f=el('form','','linked-tools'),i=el('input'),go=el('button',lkw('link'),'primary');i.maxLength=39;i.required=true;i.placeholder=lkw('name');i.setAttribute('aria-label',lkw('name'));i.autocomplete='off';go.type='submit';f.append(i,go);f.onsubmit=e=>{e.preventDefault();act({op:'code',name:i.value.trim().replace(/^@/,'')})};row.append(f)}
     }else row.append(button(lkw('link'),async()=>{const {url}=await api('link',{op:'start',service:id});window.open(url,'_blank','noopener');notify(lkw('there'))},'primary'));
     box.append(row)
   }
 };
 box.dataset.linked='1';box.again=()=>api('link').then(draw);box.again();return box
}
// --- The portal of the developers: the bots of an account (bots.mjs) ---
const bw=k=>({group:words('Développeurs','Developers','Entwickler','Desarrolladores','Sviluppatori','Разработчикам'),title:words('Portail des développeurs','Developer portal','Entwicklerportal','Portal de desarrolladores','Portale sviluppatori','Портал разработчика'),
 text:words('Crée tes propres bots : ils lisent les salons où on les ajoute, répondent, réagissent et modèrent selon leur rôle. Gratuit, dans le langage que tu veux.','Create your own bots: they read the channels they are added to, answer, react and moderate as their role allows. Free, in the language you want.','Erstelle deine eigenen Bots: Sie lesen die Kanäle, in denen sie sind, antworten, reagieren und moderieren je nach Rolle. Kostenlos, in der Sprache deiner Wahl.','Crea tus propios bots: leen los canales donde están, responden, reaccionan y moderan según su rol. Gratis, en el lenguaje que quieras.','Crea i tuoi bot: leggono i canali in cui sono, rispondono, reagiscono e moderano secondo il loro ruolo. Gratis, nel linguaggio che vuoi.','Создавай своих ботов: они читают каналы, куда их добавили, отвечают, ставят реакции и модерируют согласно роли. Бесплатно, на любом языке программирования.'),
 make:words('Créer un bot','Create a bot','Bot erstellen','Crear un bot','Crea un bot','Создать бота'),name:words('Nom du bot','Bot name','Name des Bots','Nombre del bot','Nome del bot','Имя бота'),about:words('À quoi il sert','What it does','Was er macht','Para qué sirve','A cosa serve','Что он делает'),
 none:words('Aucun bot pour l’instant.','No bots yet.','Noch keine Bots.','Aún no hay bots.','Ancora nessun bot.','Ботов пока нет.'),
 key:words('Clé secrète de ','Secret key of ','Geheimer Schlüssel von ','Clave secreta de ','Chiave segreta di ','Секретный ключ: '),once:words('Copie-la maintenant : elle ne sera plus jamais affichée. Ne la donne à personne et ne la mets pas dans un code public.','Copy it now: it will never be shown again. Give it to nobody and keep it out of public code.','Kopiere ihn jetzt: Er wird nie wieder angezeigt. Gib ihn niemandem und stelle ihn nicht in öffentlichen Code.','Cópiala ahora: no volverá a mostrarse. No se la des a nadie ni la pongas en código público.','Copiala ora: non verrà più mostrata. Non darla a nessuno e non metterla in codice pubblico.','Скопируй его сейчас: больше он не появится. Никому не давай и не публикуй в открытом коде.'),
 copy:words('Copier la clé','Copy the key','Schlüssel kopieren','Copiar la clave','Copia la chiave','Скопировать ключ'),reset:words('Nouvelle clé','New key','Neuer Schlüssel','Nueva clave','Nuova chiave','Новый ключ'),resetAsk:words('L’ancienne clé ne marchera plus. Continuer ?','The old key will stop working. Continue?','Der alte Schlüssel gilt dann nicht mehr. Fortfahren?','La clave anterior dejará de funcionar. ¿Continuar?','La vecchia chiave non funzionerà più. Continuare?','Старый ключ перестанет работать. Продолжить?'),
 drop:words('Supprimer ce bot','Delete this bot','Bot löschen','Eliminar este bot','Elimina questo bot','Удалить бота'),dropAsk:words('Supprimer ce bot et ses messages ? C’est définitif.','Delete this bot and its messages? This cannot be undone.','Diesen Bot und seine Nachrichten löschen? Das ist endgültig.','¿Eliminar este bot y sus mensajes? Es definitivo.','Eliminare questo bot e i suoi messaggi? È definitivo.','Удалить бота и его сообщения? Это навсегда.'),
 open:words('Les autres peuvent l’ajouter à leur communauté','Others may add it to their community','Andere dürfen ihn zu ihrer Community hinzufügen','Otros pueden añadirlo a su comunidad','Gli altri possono aggiungerlo alla loro community','Другие могут добавлять его в свои сообщества'),
 where:words('Ses communautés','Its communities','Seine Communitys','Sus comunidades','Le sue community','Его сообщества'),add:words('Ajouter à une communauté','Add to a community','Zu einer Community hinzufügen','Añadir a una comunidad','Aggiungi a una community','Добавить в сообщество'),noClub:words('Tu ne gères aucune communauté : crée la tienne pour essayer ton bot.','You run no community: create yours to try your bot.','Du verwaltest keine Community: Erstelle eine, um deinen Bot zu testen.','No gestionas ninguna comunidad: crea la tuya para probar tu bot.','Non gestisci nessuna community: creane una per provare il bot.','Ты не управляешь ни одним сообществом: создай своё, чтобы проверить бота.'),
 out:words('Retirer','Remove','Entfernen','Quitar','Rimuovi','Убрать'),put:words('Ajouter','Add','Hinzufügen','Añadir','Aggiungi','Добавить'),tab:words('Bots','Bots','Bots','Bots','Bot','Боты'),tabText:words('Un bot ajouté est un membre : donne-lui un rôle dans Membres pour qu’il puisse modérer.','An added bot is a member: give it a role in Members to let it moderate.','Ein hinzugefügter Bot ist ein Mitglied: Gib ihm unter Mitglieder eine Rolle, damit er moderieren kann.','Un bot añadido es un miembro: dale un rol en Miembros para que pueda moderar.','Un bot aggiunto è un membro: dagli un ruolo in Membri perché possa moderare.','Добавленный бот — участник: дай ему роль в разделе «Участники», чтобы он мог модерировать.'),
 find:words('Chercher un bot public','Search public bots','Öffentliche Bots suchen','Buscar un bot público','Cerca un bot pubblico','Найти публичного бота'),mine:words('à toi','yours','deiner','tuyo','tuo','твой'),by:words('par ','by ','von ','de ','di ','автор: '),seen:words('Vu ','Seen ','Gesehen ','Visto ','Visto ','Был '),never:words('Jamais connecté','Never connected','Noch nie verbunden','Nunca conectado','Mai connesso','Ещё не подключался'),
 docs:words('Documentation','Documentation','Dokumentation','Documentación','Documentazione','Документация'),start:words('Un premier bot, sans rien installer d’autre que Node.js 22 :','A first bot, with nothing but Node.js 22:','Ein erster Bot, nur mit Node.js 22:','Un primer bot, solo con Node.js 22:','Un primo bot, solo con Node.js 22:','Первый бот, нужен только Node.js 22:'),
 taken:words('Ce nom est déjà pris, ou tu as déjà 10 bots.','This name is taken, or you already have 10 bots.','Der Name ist vergeben, oder du hast schon 10 Bots.','El nombre ya existe o ya tienes 10 bots.','Il nome è già usato o hai già 10 bot.','Имя занято, или у тебя уже 10 ботов.'),nameRule:words('3 à 24 lettres, chiffres, points ou tirets','3 to 24 letters, digits, dots or dashes','3 bis 24 Buchstaben, Ziffern, Punkte oder Striche','De 3 a 24 letras, cifras, puntos o guiones','Da 3 a 24 lettere, cifre, punti o trattini','3–24 латинские буквы, цифры, точки или дефисы'),
 picture:words('Changer la photo','Change the picture','Bild ändern','Cambiar la foto','Cambia la foto','Сменить фото')})[k];
const isBot=name=>(state?.bots||[]).some(b=>b.name===name);
// The manual, in the page: the addresses of bots.mjs and one small bot that works as it is.
function botManual(){
 const box=el('div','','bot-docs'),line=(what,text)=>{const row=el('div','','bot-doc');row.append(el('code',what),el('span',text));return row},home=location.origin+'/api/visocial/';
 const code=`const KEY = process.env.BOT_KEY;            // never write the key in the code
const API = '${home}';
const ask = async (path, body) => {
  const res = await fetch(API + path, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: 'Bot ' + KEY, ...(body && { 'Content-Type': 'application/json' }) },
    body: body && JSON.stringify(body)
  });
  if (!res.ok) throw Error(path + ' ' + res.status);
  return res.json();
};

const me = await ask('me');
console.log('Signed in as', me.name);
await ask('commands', { commands: [{ name: 'hello', about: 'Says hello' }] });

// Everything new comes here as it happens. A lost connection is opened again.
for (;;) try {
  const live = await fetch(API + 'live', { headers: { Authorization: 'Bot ' + KEY } });
  let text = '';
  for await (const part of live.body.pipeThrough(new TextDecoderStream())) {
    text += part;
    const events = text.split('\\n\\n');
    text = events.pop();
    for (const event of events) {
      const [, type] = /^event: (.*)$/m.exec(event) || [], [, data] = /^data: (.*)$/m.exec(event) || [];
      if (type !== 'change' || !data) continue;
      const { room, action, post } = JSON.parse(data);
      if (action !== 'post' || !post || post.uid === me.id) continue;
      if (post.body === '/hello') await ask('post', { room, text: 'Hello ' + post.name + ' 👋', reply: post.id });
    }
  }
} catch (e) { console.error(e.message); await new Promise(r => setTimeout(r, 5000)); }`;
 const pre=el('pre',code),take=button('',()=>copy(code));take.append(icon('copy'),words('Copier','Copy','Kopieren','Copiar','Copia','Копировать'));const area=el('div','','bot-code');area.append(take,pre);
 box.append(el('p',bw('start')),area,el('pre','BOT_KEY=vb_… node bot.mjs','bot-run'),
   line('Authorization: Bot vb_…',words('En-tête de chaque demande. Les POST envoient du JSON.','Header of every request. POST requests send JSON.','Kopfzeile jeder Anfrage. POST-Anfragen senden JSON.','Cabecera de cada petición. Los POST envían JSON.','Intestazione di ogni richiesta. I POST inviano JSON.','Заголовок каждого запроса. POST отправляет JSON.')),
   line('GET me',words('Le bot, ses communautés et leurs salons.','The bot, its communities and their channels.','Der Bot, seine Communitys und deren Kanäle.','El bot, sus comunidades y sus canales.','Il bot, le sue community e i canali.','Бот, его сообщества и каналы.')),
   line('GET live',words('Les nouveautés en direct (Server-Sent Events) : change, reactions, club, hello.','What happens, live (Server-Sent Events): change, reactions, club, hello.','Neuigkeiten live (Server-Sent Events): change, reactions, club, hello.','Las novedades en directo (Server-Sent Events): change, reactions, club, hello.','Le novità in diretta (Server-Sent Events): change, reactions, club, hello.','События вживую (Server-Sent Events): change, reactions, club, hello.')),
   line('GET messages?room=…&before=…',words('60 messages d’un salon.','60 messages of a channel.','60 Nachrichten eines Kanals.','60 mensajes de un canal.','60 messaggi di un canale.','60 сообщений канала.')),line('GET members?club=…',words('Les membres d’une communauté.','The members of a community.','Die Mitglieder einer Community.','Los miembros de una comunidad.','I membri di una community.','Участники сообщества.')),
   line('POST post { room, text, reply?, image? }',words('Écrit un message (1800 caractères, image en base64 de 5 Mo).','Writes a message (1800 characters, picture in base64 of 5 MB).','Schreibt eine Nachricht (1800 Zeichen, Bild als Base64 bis 5 MB).','Escribe un mensaje (1800 caracteres, imagen en base64 de 5 MB).','Scrive un messaggio (1800 caratteri, immagine base64 da 5 MB).','Пишет сообщение (1800 знаков, картинка base64 до 5 МБ).')),
   line('POST edit { room, id, text }',words('Change un de ses messages.','Changes one of its messages.','Ändert eine eigene Nachricht.','Cambia uno de sus mensajes.','Modifica un suo messaggio.','Меняет своё сообщение.')),line('POST remove { room, id }',words('Supprime un message : les siens, ou ceux des autres avec le droit de modérer.','Deletes a message: its own, or others’ with the right to moderate.','Löscht eine Nachricht: eigene, oder andere mit Moderationsrecht.','Elimina un mensaje: suyo, o de otros si puede moderar.','Elimina un messaggio: suo, o di altri se può moderare.','Удаляет сообщение: своё или чужое при праве модерации.')),
   line('POST react { room, id, emoji, add }',words('Ajoute ou retire une réaction.','Adds or removes a reaction.','Fügt eine Reaktion hinzu oder entfernt sie.','Añade o quita una reacción.','Aggiunge o toglie una reazione.','Ставит или убирает реакцию.')),line('POST commands { commands: [{ name, about }] }',words('Ses commandes, proposées quand on tape / dans un salon.','Its commands, offered when somebody types / in a channel.','Seine Befehle, angeboten beim Tippen von / im Kanal.','Sus comandos, propuestos al escribir / en un canal.','I suoi comandi, proposti scrivendo / in un canale.','Его команды: появляются, когда в канале набирают /.')),
   el('p',words('Limites : 12 messages en 10 secondes, 300 demandes par minute. 429 : attends un peu. 403 : pas le droit. Un bot ne lit jamais les messages privés.','Limits: 12 messages in 10 seconds, 300 requests a minute. 429: wait a little. 403: not allowed. A bot never reads private messages.','Grenzen: 12 Nachrichten in 10 Sekunden, 300 Anfragen pro Minute. 429: kurz warten. 403: nicht erlaubt. Ein Bot liest nie private Nachrichten.','Límites: 12 mensajes en 10 segundos, 300 peticiones por minuto. 429: espera un poco. 403: sin permiso. Un bot nunca lee mensajes privados.','Limiti: 12 messaggi in 10 secondi, 300 richieste al minuto. 429: aspetta un po’. 403: non consentito. Un bot non legge mai i messaggi privati.','Ограничения: 12 сообщений за 10 секунд, 300 запросов в минуту. 429: подожди. 403: нет прав. Бот никогда не читает личные сообщения.'),'club-note'));
 return box
}
function botKey(name,key){
 const box=el('div','','bot-key'),code=el('code',key),take=button('',()=>copy(key),'primary');take.append(icon('copy'),el('span',bw('copy')));
 box.append(el('b',bw('key')+name),el('p',bw('once')),code,take);return box
}
async function botPortal(page,again,fresh){
 const {bots,most}=await api('bots'),run=(state.clubs||[]).filter(c=>!c.brief&&c.can?.includes('rooms')),admin=state.user.role==='admin';
 page.replaceChildren(el('p',bw('text'),'club-note'));if(fresh)page.append(botKey(fresh.name,fresh.key));
 const make=el('form','','bot-new'),name=el('input'),about=el('input'),go=el('button',bw('make'),'primary');name.maxLength=24;name.minLength=3;name.pattern='[a-zA-Z0-9_.\\-]{3,24}';name.title=bw('nameRule');name.required=true;name.placeholder=bw('name');name.setAttribute('aria-label',bw('name'));about.maxLength=300;about.placeholder=bw('about');about.setAttribute('aria-label',bw('about'));go.type='submit';make.append(name,about,go);
 make.onsubmit=async e=>{e.preventDefault();go.disabled=true;try{const made=await api('bots',{op:'create',name:name.value.trim(),about:about.value.trim()});await botPortal(page,again,{name:name.value.trim(),key:made.key})}catch(err){notify(err.status===409?bw('taken'):err.status===400?bw('nameRule'):err.message)}finally{go.disabled=false}};
 if(bots.length<most)page.append(make);
 const list=el('div','','bot-list');if(!bots.length)list.append(el('p',bw('none'),'club-note'));
 for(const b of bots){
   const card=el('details','','bot-card'),head=el('summary'),said=el('span','','bot-said'),body=el('div','','bot-body'),act=async(op,more={})=>{const got=await api('bots',{op,id:b.id,...more});state=await api('state');return got},reload=async(key)=>{await botPortal(page,again,key);const same=page.querySelector('[data-bot="'+b.id+'"]');if(same)same.open=true};
   card.dataset.bot=b.id;said.append(el('b',b.name),el('small',b.about||(b.used?bw('seen')+new Date(b.used).toLocaleString(locale,{dateStyle:'short',timeStyle:'short'}):bw('never'))));head.append(avatar(b.name,false),said,el('span','BOT','bot-tag'));
   const nick=el('input'),what=el('textarea'),open=el('label','','toggle'),mark=el('input'),keep=button('Enregistrer',async()=>{try{await act('save',{name:nick.value.trim(),about:what.value.trim(),public:mark.checked});avatarVersion.set(nick.value.trim(),Date.now());await reload()}catch(err){notify(err.status===409?bw('taken'):err.status===400?bw('nameRule'):err.message)}},'primary');
   nick.value=b.name;nick.maxLength=24;nick.setAttribute('aria-label',bw('name'));what.value=b.about;what.maxLength=300;what.rows=2;what.setAttribute('aria-label',bw('about'));mark.type='checkbox';mark.checked=b.public;open.append(mark,bw('open'));
   const pic=button('',()=>picker(async file=>{let p;try{p=await shrink(file,256,256)}catch{return badPic(2)}await act('save',{image:p.data});avatarVersion.set(b.name,Date.now());await reload()}));pic.append(icon('image'),bw('picture'));
   const reset=button('',async()=>{if(confirm(bw('resetAsk')))await reload({name:b.name,key:(await act('reset')).key})}),drop=button('',async()=>{if(confirm(bw('dropAsk'))){await act('delete');await botPortal(page,again)}},'danger');reset.append(icon('lock'),bw('reset'));drop.append(icon('remove'),bw('drop'));
   const where=el('div','','club-rows');for(const c of b.clubs){const row=el('div','','club-row');row.append(el('b',c.id?c.name:homeName()),button(bw('out'),async()=>{await act('out',{club:c.id});await reload()}));where.append(row)}
   const free=[...(admin&&!b.clubs.some(c=>c.id===0)?[{id:0,name:homeName()}]:[]),...run.filter(c=>!b.clubs.some(x=>x.id===c.id))],to=el('select');to.setAttribute('aria-label',bw('add'));to.append(new Option(bw('add')+'…',''),...free.map(c=>new Option(c.name,c.id)));to.onchange=async()=>{if(to.value!==''){await act('add',{club:Number(to.value)});await reload()}};
   const tools=el('div','','photo-actions');tools.append(keep,pic,reset,drop);body.append(nick,what,open,tools,el('h3',bw('where')),where,free.length?to:run.length||admin?'':el('p',bw('noClub'),'club-note'));card.append(head,body);list.append(card)
 }
 const docs=el('details','','bot-card'),title=el('summary');title.append(icon('code'),el('b',bw('docs')));docs.append(title,botManual());docs.open=!bots.length;page.append(list,docs)
}
// In the settings of a community: its bots, and those that may come.
async function clubBots(page,club){
 const list=el('div','','club-rows'),find=el('input'),label=el('label','','search');find.type='search';find.placeholder=bw('find');find.setAttribute('aria-label',bw('find'));label.append(icon('search'),find);page.append(el('p',bw('tabText'),'club-note'),label,list);
 const draw=async()=>{const rows=await api('bots?club='+club+'&q='+encodeURIComponent(find.value.trim()));list.replaceChildren(...rows.sort((a,b)=>b.there-a.there).map(b=>{const row=el('div','','club-row'),said=el('span','','bot-said');said.append(el('b',b.name),el('small',[b.about,b.mine?bw('mine'):bw('by')+b.owner].filter(Boolean).join(' · ')));row.append(avatar(b.name),said,button(bw(b.there?'out':'put'),async()=>{await api('bots',{op:b.there?'out':'add',id:b.id,club});clubData.clear();state=await api('state');await draw()},b.there?'':'primary'));return row}));if(!rows.length)list.append(el('p',bw('none'),'club-note'))};
 let timer;find.oninput=()=>{clearTimeout(timer);timer=setTimeout(draw,250)};await draw();
 const portal=button('',()=>settingsPanel('bots'));portal.append(icon('code'),bw('title'));page.append(portal)
}
const optionTabs=()=>[
 [words('Mon profil','My profile','Mein Profil','Mi perfil','Il mio profilo','Мой профиль'),[
   ['profile','people',words('Nom et infos','Name and info','Name und Infos','Nombre e información','Nome e informazioni','Имя и сведения')],
   ['photo','camera',words('Photo et couleur','Picture and color','Foto und Farbe','Foto y color','Foto e colore','Фото и цвет')],
   ['linked','link',lkw('title')],
   ['banners','image',words('Bannières','Banners','Banner','Banners','Banner','Баннеры')],
   ['badges','crown',badgeTitle()],
   ['bench','gauge','Benchmark']]],
 ['VIceLink',[
   ['display','screen',words('Thème et langue','Theme and language','Design und Sprache','Tema e idioma','Tema e lingua','Тема и язык')],
   ['voice','mic',words('Micro et son','Mic and sound','Mikro und Ton','Micro y sonido','Microfono e audio','Микрофон и звук')],
   ['notices','volume',words('Notifications','Notifications','Benachrichtigungen','Notificaciones','Notifiche','Уведомления')],
   ['keys','keyboard',words('Raccourcis clavier','Keyboard shortcuts','Tastenkürzel','Atajos de teclado','Scorciatoie','Сочетания клавиш')],
   ...(directoryGame==='gta6'?[['runner','pad',rw('title')]]:[]),
   ['app','gear',words('Application Windows','Windows app','Windows-App','Aplicación de Windows','App Windows','Приложение Windows')]]],
 [bw('group'),[['bots','code',bw('title')]]],
 [words('Compte et sécurité','Account and security','Konto und Sicherheit','Cuenta y seguridad','Account e sicurezza','Аккаунт и безопасность'),[
   ['privacy','eye',words('Confidentialité','Privacy','Privatsphäre','Privacidad','Privacy','Приватность')],
   ['security','lock',words('Mot de passe et appareils','Password and devices','Passwort und Geräte','Contraseña y dispositivos','Password e dispositivi','Пароль и устройства')]]]];
async function settingsPanel(tab='profile'){
 if(!state.user)return auth();
 if(tab!=='voice')stopTest();
 const me=state.user,data=await api('profile?name='+encodeURIComponent(me.name)),look=data.look;
 const page=el('div','','account-page'),nav=el('nav','','options-nav'),body=el('div','','options-body');let heading='';
 for(const [group,tabs] of optionTabs()){
   nav.append(el('small',group));
   for(const [id,shape,title] of tabs){const b=button('',()=>settingsPanel(id));b.append(icon(shape),el('span',title));b.setAttribute('aria-pressed',String(id===tab));if(id===tab)heading=title;nav.append(b)}
 }
 const more=button('',addAccount);more.append(icon('plus'),el('span',addAccountText()));nav.append(more);
 const out=button('Déconnexion',async()=>{await leave();await forgetKeys();await api('logout',{});location.reload()},'danger');out.prepend(icon('leave'));nav.append(out);
 const {cover,top,pic,identity,nick,feeling}=profileHead(data);nick.classList.add('me');
 let theme=data.theme||0,custom=look.banner?bannerImage(me.name,look.banner==='video'):null;
 const card=()=>{
   drawCover(cover,theme,custom);nick.style.color=readable(look.accent);feeling.textContent=mood(look);
   if(look.frame)pic.dataset.frame=look.frame;else delete pic.dataset.frame;
   if(look.shape)pic.dataset.shape=look.shape;else delete pic.dataset.shape
 };
 card();
 const save=(fn,done=true)=>{
   const b=button('Enregistrer',async()=>{b.disabled=true;try{await fn();if(done)$('modal').close()}finally{b.disabled=false}},'primary');return b
 };
 const field=(title,...nodes)=>{const box=el('div','','account-field');box.append(el('b',title),...nodes);return box};
 const pick=(options,value,fn,cls='')=>{
   const box=el('div','','choices '+cls);
   for(const [v,title,style] of options){
     const b=button(cls?'':title,()=>{
       fn(v);for(const o of box.children)o.setAttribute('aria-pressed',String(o===b))
     });
     b.title=title;b.setAttribute('aria-label',title);b.setAttribute('aria-pressed',String(v===value));style?.(b);box.append(b)
   }
   return box
 };
 if(tab==='profile'){
   const user=el('input');user.name='nickname';user.value=me.name;user.maxLength=24;user.autocomplete='username';
   const nameLabel=el('label',t('Pseudo'));nameLabel.append(user);
   const status=el('input');status.name='status';status.maxLength=60;status.value=look.status;
   status.placeholder=words('En train de créer un serveur…','Building a server…','Baut gerade einen Server…','Creando un servidor…','Sto creando un server…','Создаю сервер…');
   status.oninput=()=>{look.status=status.value;card()};
   // The emoji grid lives in the page: opening the shared picker would replace this form.
   const emoji=el('select');emoji.name='mood';emoji.setAttribute('aria-label','Emoji');emoji.add(new Option('—',''));
   for(const e of new Set([...state.reactions,...(look.emoji?[look.emoji]:[])]))emoji.add(new Option(e,e));
   emoji.value=look.emoji;emoji.onchange=()=>{look.emoji=emoji.value;card()};
   const line=el('div','','mood-line');line.append(emoji,status);
   const bio=el('textarea');bio.name='bio';bio.maxLength=300;bio.rows=3;bio.placeholder=t('Bio');bio.value=data.bio||'';
   const links=el('div','','link-fields');
   for(let i=0;i<4;i++){
     const x=el('input');x.type='url';x.maxLength=200;x.pattern='https://.*';x.value=look.links[i]||'';x.placeholder='https://';
     x.setAttribute('aria-label',words('Lien','Link','Link','Enlace','Link','Ссылка')+' '+(i+1));links.append(x)
   }
   const button1=save(async()=>{
     const urls=[...links.children].map(x=>x.value.trim()).filter(Boolean);
     if(urls.some(x=>!/^https:\/\/[^\s]+\.[^\s]+$/.test(x)))return notify(words('Les liens doivent commencer par https://','Links must start with https://','Links müssen mit https:// beginnen','Los enlaces deben empezar por https://','I link devono iniziare con https://','Ссылки должны начинаться с https://'));
     await api('look',{status:status.value.trim(),emoji:emoji.value,links:urls});
     const result=await api('profile',{bio:bio.value,name:user.value.trim()});
     me.name=result.name;window.chrome?.webview?.postMessage(['ACCOUNT',publicAccount(me.id),result.name].join('\t'));$('account').textContent=result.name;drawSelf();$('modal').close()
   },false);
   page.append(nameLabel,field(words('Humeur','Status','Status','Estado','Stato','Статус'),line),field(t('Bio'),bio),
     field(words('Liens','Links','Links','Enlaces','Link','Ссылки'),links),button1)
 }else if(tab==='linked')page.append(linkedBox());
 else if(tab==='bots'){const box=el('div','','bot-page');page.append(box);await botPortal(box)}
 else if(tab==='photo'){
   let picture,serial=0;
   const colour=el('input');colour.type='color';colour.value=look.accent||'#62eaff';
   const free=words('Autre couleur','Custom color','Eigene Farbe','Otro color','Altro colore','Другой цвет');colour.title=free;colour.setAttribute('aria-label',free);
   const swatches=pick(accents.map(c=>[c,c||words('Par défaut','Default','Standard','Predeterminado','Predefinito','По умолчанию'),b=>{if(c)b.style.background=c}]),look.accent,c=>{look.accent=c;card()},'swatches');
   colour.oninput=()=>{look.accent=colour.value;for(const o of swatches.children)o.setAttribute('aria-pressed','false');card()};
   const colours=el('div','','colour-line');colours.append(swatches,colour);
   const sample=(key,v)=>b=>{const a=el('span',me.name.slice(0,2).toUpperCase(),'avatar');if(v)a.dataset[key]=v;b.append(a)};
   const n=words('Cadre','Frame','Rahmen','Marco','Cornice','Рамка'),s=words('Forme','Shape','Form','Forma','Forma','Форма');
   const frames=pick([0,1,2,3,4,5,6].map(v=>[v,n+' '+(v+1),sample('frame',v)]),look.frame,v=>{look.frame=v;card()},'samples');
   // Round or square, never a third one that follows the theme and looks like neither.
   const shapes=pick([1,2].map(v=>[v,s+' '+v,sample('shape',v)]),look.shape||(parseFloat(getComputedStyle($('self')?.querySelector('.avatar')||document.body).borderRadius)>5?1:2),v=>{look.shape=v;card()},'samples');
   const send=save(async()=>{
     await api('look',{accent:look.accent,frame:look.frame,shape:look.shape});
     if(picture!==undefined)await api('profile',{bio:data.bio||'',image:picture})
   });
   const photo=el('div','','photo-actions');
   photo.append(button(tr('Changer la photo','Change picture')+' · 2 MB',()=>picker(async file=>{
     const seq=++serial;send.disabled=true;
     try{
       const bytes=await readPicture(file,2);if(seq!==serial)return;
       picture=bytes;const img=new Image();img.src=URL.createObjectURL(file);img.onload=()=>URL.revokeObjectURL(img.src);pic.replaceChildren(img)
     }catch{badPic(2)}finally{if(seq===serial)send.disabled=false}
   })),ico(tr('Retirer la photo','Remove picture'),'remove',()=>{serial++;send.disabled=false;picture=null;pic.textContent=me.name.slice(0,2).toUpperCase()}));
   page.append(field('Photo',photo),
     field(words('Cadre de la photo','Picture frame','Bildrahmen','Marco de la foto','Cornice della foto','Рамка фото'),frames),
     field(words('Forme de la photo','Picture shape','Bildform','Forma de la foto','Forma della foto','Форма фото'),shapes),
     field(words('Couleur du pseudo','Name color','Namensfarbe','Color del nombre','Colore del nome','Цвет имени'),colours),send)
 }else if(tab==='banners'){
   let banner,serial=0,bar=look.bar||0;
   const covers=el('div','','cover-picker');
   const title=words('Bannière','Cover','Banner','Portada','Copertina','Обложка');
   for(let i=0;i<8;i++){
     const choice=button('',()=>{
       theme=i;serial++;custom=null;if(look.banner||banner)banner=null;send.disabled=false;card();small();
       for(const o of covers.children)o.setAttribute('aria-pressed',String(o===choice))
     });
     choice.dataset.theme=i;choice.title=title+' '+(i+1);choice.setAttribute('aria-label',choice.title);
     choice.setAttribute('aria-pressed',String(!custom&&i===theme));covers.append(choice)
   }
   const own=button(words('Importer une bannière','Upload a cover','Eigenes Banner hochladen','Subir una portada','Carica una copertina','Загрузить обложку')+' · '+(bigOk()?heavyNote():'2 MB'),()=>bigPicker(async file=>{
     const seq=++serial;send.disabled=true;
     try{
       const made=await shrink(file,1400,500,()=>seq===serial&&own.isConnected);if(seq!==serial)return;
       banner=made.data;custom=coverNode(made.url,filmUrl(made.url));card();small();
       for(const o of covers.children)o.setAttribute('aria-pressed','false')
     }catch(e){badBig(e)}finally{if(seq===serial)send.disabled=false}
   }));
   // The small one, in the list of the members: as it will be seen, then the choice.
   const line=el('div','','people bar-sample'),row=person(me.name),n=el('span',(data.score||0).toLocaleString(locale)+' VP','row-points');row.inert=true;row.append(n);line.append(row);
   const small=()=>{const own=custom?.cloneNode?.(true);if(own?.play)own.muted=true;rowBar(row,me.name,bar===9?0:bar||(custom?0:theme+1),bar===0&&custom?own:null)};
   const bars=pick([[0,words('Comme mon profil','Same as my profile','Wie mein Profil','Como mi perfil','Come il mio profilo','Как в профиле')],[9,words('Aucune','None','Keins','Ninguno','Nessuno','Нет')]],bar,v=>{bar=v;for(const o of pics.children)o.setAttribute('aria-pressed','false');small()});
   const pics=el('div','','cover-picker');
   coverPictures.forEach((_,i)=>{const b=button('',()=>{bar=i+1;for(const o of [...bars.children,...pics.children])o.setAttribute('aria-pressed',String(o===b));small()});b.dataset.theme=i;b.title=words('Image','Picture','Bild','Imagen','Immagine','Картинка')+' '+(i+1);b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(bar===i+1));pics.append(b)});
   const send=save(async()=>{
     await api('look',{bar,...(banner!==undefined?{banner}:{})});banner=undefined;
     await api('profile',{bio:data.bio||'',theme})
   });
   small();
   page.append(field(words('Grande bannière : en haut de ton profil','Large banner: at the top of your profile','Großes Banner: oben in deinem Profil','Banner grande: arriba en tu perfil','Banner grande: in cima al tuo profilo','Большой баннер: вверху профиля'),covers,own),
     field(words('Petite bannière : derrière ton nom, dans la liste des membres','Small banner: behind your name, in the member list','Kleines Banner: hinter deinem Namen in der Mitgliederliste','Banner pequeño: detrás de tu nombre, en la lista de miembros','Banner piccolo: dietro il tuo nome, nella lista membri','Маленький баннер: за именем в списке участников'),line,bars,pics),send)
 }else if(tab==='display'){
   const ui={...me.ui};savedUi??={...me.ui};   // colours tried and not saved are undone on closing
   const change=key=>v=>{ui[key]=v;me.ui={...ui};applyLook();directory();rooms();postNodes.clear();if(room&&!state.caps[room])refresh()};
   // One's own: three colours, a picture, how dark it is behind the text.
   const ownBox=el('div','','own-theme');ownBox.hidden=ui.theme!=='own';
   themeEditor(ownBox,ui.own,me.ground,v=>{ui.own=v;me.ui={...ui};applyLook()},async data=>{await api('look',{ground:data});me.ground=data?Date.now():0;applyLook();return me.ground},words('Toi seul vois ce thème. Une couleur trop claire ou trop sombre est ajustée pour que le texte reste lisible.','Only you see this theme. A colour too light or too dark is adjusted so that the text stays readable.','Nur du siehst dieses Design. Zu helle oder dunkle Farben werden angepasst, damit der Text lesbar bleibt.','Solo tú ves este tema. Un color demasiado claro u oscuro se ajusta para que el texto se lea bien.','Solo tu vedi questo tema. Un colore troppo chiaro o scuro viene corretto per mantenere leggibile il testo.','Эту тему видишь только ты. Слишком светлый или тёмный цвет подстраивается, чтобы текст читался.'));
   page.append(toggleLine(words('Effets néon et lumière sous la souris','Neon effects and light under the mouse','Neon-Effekte und Licht unter der Maus','Efectos neón y luz bajo el ratón','Effetti neon e luce sotto il mouse','Неоновые эффекты и свет под мышью'),effects,on=>{effects=on;keep('vi-effects',on);applyLook()},words('À couper si le PC est lent. Ce choix reste sur cet appareil.','Turn off on a slow PC. This choice stays on this device.','Auf langsamen PCs ausschalten. Gilt nur für dieses Gerät.','Desactívalos si el PC es lento. Solo en este dispositivo.','Disattivali se il PC è lento. Solo su questo dispositivo.','Отключи на медленном ПК. Действует только на этом устройстве.')),
    field(words('Langue','Language','Sprache','Idioma','Lingua','Язык'),(()=>{const list=el('select');list.setAttribute('aria-label',t('Langue'));for(const [code,name] of Object.entries(locales))list.append(new Option(name,code));list.value=locale;list.onchange=()=>{setLocale(list.value);settingsPanel('display')};return list})()),
    field(words('Thème','Theme','Design','Tema','Tema','Тема'),
     themeTiles([['vice',viTheme.words()[1]],['ocean',viTheme.words()[2]],['city',words('Grande ville','Big city','Großstadt','Gran ciudad','Metropoli','Мегаполис')],['coast',words('Côte Ouest','West Coast','Westküste','Costa Oeste','Costa Ovest','Западный берег')],['sunset',words('Couchant','Sunset','Sonnenuntergang','Atardecer','Tramonto','Закат')],['forest',words('Forêt','Forest','Wald','Bosque','Foresta','Лес')],['social','Social'],['dark',words('Sombre','Dark','Dunkel','Oscuro','Scuro','Тёмная')],['mono','Mono'],['own',words('Perso','My own','Eigenes','Propio','Personale','Свой')]],['vice','ocean'].includes(ui.theme)&&viTheme.chosen()?(viTheme.chosen()==='ocean'?'ocean':'vice'):ui.theme,v=>{if(v==='vice'||v==='ocean')viTheme.wear(v==='ocean'?v:'crepuscule');if(v==='own')ui.own??={...ownFirst};change('theme')(v);ownBox.hidden=v!=='own'}),ownBox),
    field(words('Taille des messages','Message size','Textgröße','Tamaño de los mensajes','Dimensione dei messaggi','Размер сообщений'),
     pick([['small',words('Petite','Small','Klein','Pequeño','Piccola','Мелкий')],['normal',words('Normale','Normal','Normal','Normal','Normale','Обычный')],['large',words('Grande','Large','Groß','Grande','Grande','Крупный')]],ui.size,change('size'))),
    field(words('Espacement','Spacing','Abstand','Espaciado','Spaziatura','Интервал'),
     pick([['normal',words('Aéré','Comfortable','Normal','Amplio','Comodo','Свободный')],['compact',words('Compact','Compact','Kompakt','Compacto','Compatto','Компактный')]],ui.density,change('density'))),
    el('p',words('Ces choix te suivent sur chaque appareil, lanceur compris.','These choices follow you on every device, launcher included.','Diese Auswahl gilt auf allen Geräten, auch im Launcher.','Estas opciones se aplican en todos tus dispositivos, también en el launcher.','Queste scelte valgono su ogni dispositivo, launcher incluso.','Эти настройки действуют на всех устройствах, включая лаунчер.')),
    save(async()=>{await api('look',{ui});savedUi={...ui}}))
 }else if(tab==='voice')await voiceOptions(page,field);
 else if(tab==='notices')noticeOptions(page,field);
 else if(tab==='keys')keyOptions(page);
 else if(tab==='app')appOptions(page);
 else if(tab==='runner')runnerOptions(page);
 else if(tab==='bench')await benchOptions(page,data);
 else if(tab==='badges'){
   page.append(profileSection(tagWords('mine')+' · '+(data.score||0).toLocaleString(locale)+' VP',el('p',tagWords('text')),tagChooser(data)),profileSection(gamesTitle(),gameCards(data,me.name)));
   page.append(el('p',words('Le lanceur compte tes serveurs, ton temps de jeu, ton meilleur benchmark et tes succès du mode Histoire. VIceLink compte ce que tu y fais. Les autres voient seulement les badges débloqués.','The launcher counts your servers, play time, best benchmark and Story Mode achievements. VIceLink counts what you do here. Others only see unlocked badges.','Der Launcher zählt Server, Spielzeit, deinen besten Benchmark und deine Erfolge im Story-Modus. VIceLink zählt, was du hier machst. Andere sehen nur freigeschaltete Abzeichen.','El launcher cuenta tus servidores, tiempo de juego, mejor benchmark y logros del modo Historia. VIceLink cuenta lo que haces aquí. Los demás solo ven los logros desbloqueados.','Il launcher conta server, tempo di gioco, miglior benchmark e obiettivi della modalità Storia. VIceLink conta ciò che fai qui. Gli altri vedono solo i badge sbloccati.','Лаунчер считает серверы, время игры, лучший бенчмарк и достижения режима истории. VIceLink считает то, что ты делаешь здесь. Другие видят только открытые значки.')),badgeGrid(data.achievements,true,data.story),...data.stats?[profileSection(tagWords('stats'),statTiles(data.stats))]:[])
 }else if(tab==='privacy'){
   let dm=me.dm;
   const hide=el('label','','toggle'),box=el('input');box.type='checkbox';box.checked=me.invisible;
   hide.append(box,words('Apparaître hors ligne','Appear offline','Offline erscheinen','Aparecer sin conexión','Apparire offline','Показывать «не в сети»'));
   const plays=el('label','','toggle'),playBox=el('input');playBox.type='checkbox';playBox.checked=me.play!==false;
   plays.append(playBox,words('Montrer à quel jeu je joue','Show which game I play','Zeigen, was ich spiele','Mostrar a qué juego','Mostrare a cosa gioco','Показывать, во что я играю'));
   const vp=el('label','','toggle'),vpBox=el('input');vpBox.type='checkbox';vpBox.checked=me.points!==false;
   vp.append(vpBox,words('Afficher mes VIcePoints à côté de mon nom et sur mon profil','Show my VIcePoints next to my name and on my profile','Meine VIcePoints neben dem Namen und im Profil zeigen','Mostrar mis VIcePoints junto a mi nombre y en mi perfil','Mostra i miei VIcePoints accanto al nome e sul profilo','Показывать мои VIcePoints рядом с именем и в профиле'));
   const nums=el('label','','toggle'),numsBox=el('input');numsBox.type='checkbox';numsBox.checked=me.stats!==false;
   nums.append(numsBox,words('Afficher mes statistiques sur mon profil','Show my statistics on my profile','Meine Statistik im Profil zeigen','Mostrar mis estadísticas en mi perfil','Mostra le mie statistiche sul profilo','Показывать мою статистику в профиле'));
   const seen=el('label','','toggle'),seenBox=el('input');seenBox.type='checkbox';seenBox.checked=me.receipts!==false;
   seen.append(seenBox,words('Montrer « Lu » sous les messages privés lus','Show “Read” under private messages','„Gelesen“ unter privaten Nachrichten zeigen','Mostrar «Leído» en los mensajes privados','Mostra «Letto» sotto i messaggi privati','Показывать «Прочитано» в личных сообщениях'));
   page.append(field(words('Qui peut m’écrire en privé ?','Who can message me?','Wer darf mir schreiben?','¿Quién puede escribirme?','Chi può scrivermi?','Кто может писать мне?'),
     pick([['all',words('Tout le monde','Everyone','Alle','Todos','Tutti','Все')],['friends',words('Mes amis','My friends','Meine Freunde','Mis amigos','I miei amici','Мои друзья')],['staff',words('L’équipe seulement','Staff only','Nur das Team','Solo el equipo','Solo lo staff','Только команда')]],dm==='none'?'staff':dm,v=>dm=v),
     el('p',words('Une personne à qui tu as déjà écrit peut toujours te répondre.','People you have already messaged can always reply.','Wem du bereits geschrieben hast, der kann immer antworten.','Las personas a las que ya escribiste siempre pueden responder.','Chi ha già ricevuto un tuo messaggio può sempre rispondere.','Те, кому вы уже писали, всегда могут ответить.')),
     seen,el('p',words('Sans cette option, tu ne vois pas non plus si les autres ont lu les tiens.','Without it, you do not see whether others read yours either.','Ohne diese Option siehst du auch nicht, ob andere deine gelesen haben.','Sin esta opción, tampoco ves si los demás leyeron los tuyos.','Senza questa opzione non vedi nemmeno se gli altri hanno letto i tuoi.','Без этого и ты не увидишь, прочитали ли твои сообщения.'))),
    field(pointsWord(),vp,nums),
    field(words('Présence','Presence','Status','Presencia','Presenza','Присутствие'),hide,plays,el('p',words('En salon vocal, ton pseudo reste visible.','Your name stays visible in voice rooms.','In Sprachkanälen bleibt dein Name sichtbar.','En los canales de voz tu nombre sigue visible.','Nei canali vocali il tuo nome resta visibile.','В голосовых каналах ваше имя видно.'))),
    save(async()=>{await api('look',{dm,invisible:box.checked,play:playBox.checked,receipts:seenBox.checked,points:vpBox.checked,stats:numsBox.checked});me.stats=numsBox.checked;me.points=vpBox.checked;listScores.clear();me.receipts=seenBox.checked;me.dm=dm;me.invisible=box.checked;me.play=playBox.checked}))
 }else{
   page.append(field(t('Changer de mot de passe'),el('p',t('12 à 128 caractères. Tu devras te reconnecter sur tous tes appareils.')),
     form([['old','Mot de passe actuel','','password',128,12],['next','Nouveau mot de passe','','password',128,12]],'Changer de mot de passe',async values=>{await changePassword(values);location.reload()})),
    field(words('Mes appareils','My devices','Meine Geräte','Mis dispositivos','I miei dispositivi','Мои устройства'),
     el('p',words('Ferme les sessions ouvertes sur tes autres appareils, lanceur compris.','Closes sessions on your other devices, launcher included.','Beendet Sitzungen auf deinen anderen Geräten, auch im Launcher.','Cierra las sesiones en tus otros dispositivos, incluido el launcher.','Chiude le sessioni sugli altri dispositivi, launcher incluso.','Завершает сеансы на других устройствах, включая лаунчер.')),
     button(words('Déconnecter les autres appareils','Sign out other devices','Andere Geräte abmelden','Cerrar otras sesiones','Disconnetti gli altri dispositivi','Выйти на других устройствах'),async()=>{await api('devices',{});notify(words('Les autres appareils sont déconnectés.','Other devices are signed out.','Andere Geräte sind abgemeldet.','Las otras sesiones están cerradas.','Gli altri dispositivi sono disconnessi.','На других устройствах выполнен выход.'))},'danger')))
   if(me.role!=='admin')page.append(field(words('Supprimer mon compte','Delete my account','Mein Konto löschen','Eliminar mi cuenta','Elimina il mio account','Удалить мой аккаунт'),
     el('p',words('Efface ton profil, tes messages, tes messages privés, tes succès et tes serveurs. C’est définitif.','Erases your profile, messages, private messages, achievements and servers. This is final.','Löscht Profil, Nachrichten, private Nachrichten, Erfolge und Server. Das ist endgültig.','Borra tu perfil, mensajes, mensajes privados, logros y servidores. Es definitivo.','Cancella profilo, messaggi, messaggi privati, obiettivi e server. È definitivo.','Удаляет профиль, сообщения, личные сообщения, достижения и серверы. Навсегда.')),
     form([['password','Mot de passe actuel','','password',128,1]],words('Supprimer mon compte','Delete my account','Mein Konto löschen','Eliminar mi cuenta','Elimina il mio account','Удалить мой аккаунт'),async values=>{if(!confirm(t('Confirmer ?')))return;await api('erase',values);await forgetKeys();window.chrome?.webview?.postMessage('SIGNEDOUT');location.href='/visocial'})))
 }
 const card2=['profile','photo','banners'].includes(tab);body.append(...(card2?[cover,top,identity]:[el('h2',heading)]),page);
 const wrap=el('div','','options');wrap.append(nav,body);show(words('Options','Settings','Einstellungen','Opciones','Opzioni','Настройки'),wrap);
 nav.querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'})
}
/* node-emoji 1.11.0 data
The MIT License (MIT)

Copyright (c) 2014 Daniel Bugl

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const aliases={"100":"💯","1234":"🔢","umbrella_with_rain_drops":"☔","coffee":"☕","aries":"♈","taurus":"♉","sagittarius":"♐","capricorn":"♑","aquarius":"♒","pisces":"♓","anchor":"⚓","white_check_mark":"✅","sparkles":"✨","question":"❓","grey_question":"❔","grey_exclamation":"❕","exclamation":"❗","heavy_exclamation_mark":"❗","heavy_plus_sign":"➕","heavy_minus_sign":"➖","heavy_division_sign":"➗","hash":"#️⃣","keycap_star":"*️⃣","zero":"0️⃣","one":"1️⃣","two":"2️⃣","three":"3️⃣","four":"4️⃣","five":"5️⃣","six":"6️⃣","seven":"7️⃣","eight":"8️⃣","nine":"9️⃣","copyright":"©️","registered":"®️","mahjong":"🀄","black_joker":"🃏","a":"🅰️","b":"🅱️","o2":"🅾️","parking":"🅿️","ab":"🆎","cl":"🆑","cool":"🆒","free":"🆓","id":"🆔","new":"🆕","ng":"🆖","ok":"🆗","sos":"🆘","up":"🆙","vs":"🆚","flag-ac":"🇦🇨","flag-ad":"🇦🇩","flag-ae":"🇦🇪","flag-af":"🇦🇫","flag-ag":"🇦🇬","flag-ai":"🇦🇮","flag-al":"🇦🇱","flag-am":"🇦🇲","flag-ao":"🇦🇴","flag-aq":"🇦🇶","flag-ar":"🇦🇷","flag-as":"🇦🇸","flag-at":"🇦🇹","flag-au":"🇦🇺","flag-aw":"🇦🇼","flag-ax":"🇦🇽","flag-az":"🇦🇿","flag-ba":"🇧🇦","flag-bb":"🇧🇧","flag-bd":"🇧🇩","flag-be":"🇧🇪","flag-bf":"🇧🇫","flag-bg":"🇧🇬","flag-bh":"🇧🇭","flag-bi":"🇧🇮","flag-bj":"🇧🇯","flag-bl":"🇧🇱","flag-bm":"🇧🇲","flag-bn":"🇧🇳","flag-bo":"🇧🇴","flag-bq":"🇧🇶","flag-br":"🇧🇷","flag-bs":"🇧🇸","flag-bt":"🇧🇹","flag-bv":"🇧🇻","flag-bw":"🇧🇼","flag-by":"🇧🇾","flag-bz":"🇧🇿","flag-ca":"🇨🇦","flag-cc":"🇨🇨","flag-cd":"🇨🇩","flag-cf":"🇨🇫","flag-cg":"🇨🇬","flag-ch":"🇨🇭","flag-ci":"🇨🇮","flag-ck":"🇨🇰","flag-cl":"🇨🇱","flag-cm":"🇨🇲","cn":"🇨🇳","flag-cn":"🇨🇳","flag-co":"🇨🇴","flag-cp":"🇨🇵","flag-cr":"🇨🇷","flag-cu":"🇨🇺","flag-cv":"🇨🇻","flag-cw":"🇨🇼","flag-cx":"🇨🇽","flag-cy":"🇨🇾","flag-cz":"🇨🇿","de":"🇩🇪","flag-de":"🇩🇪","flag-dg":"🇩🇬","flag-dj":"🇩🇯","flag-dk":"🇩🇰","flag-dm":"🇩🇲","flag-do":"🇩🇴","flag-dz":"🇩🇿","flag-ea":"🇪🇦","flag-ec":"🇪🇨","flag-ee":"🇪🇪","flag-eg":"🇪🇬","flag-eh":"🇪🇭","flag-er":"🇪🇷","es":"🇪🇸","flag-es":"🇪🇸","flag-et":"🇪🇹","flag-eu":"🇪🇺","flag-fi":"🇫🇮","flag-fj":"🇫🇯","flag-fk":"🇫🇰","flag-fm":"🇫🇲","flag-fo":"🇫🇴","fr":"🇫🇷","flag-fr":"🇫🇷","flag-ga":"🇬🇦","gb":"🇬🇧","uk":"🇬🇧","flag-gb":"🇬🇧","flag-gd":"🇬🇩","flag-ge":"🇬🇪","flag-gf":"🇬🇫","flag-gg":"🇬🇬","flag-gh":"🇬🇭","flag-gi":"🇬🇮","flag-gl":"🇬🇱","flag-gm":"🇬🇲","flag-gn":"🇬🇳","flag-gp":"🇬🇵","flag-gq":"🇬🇶","flag-gr":"🇬🇷","flag-gs":"🇬🇸","flag-gt":"🇬🇹","flag-gu":"🇬🇺","flag-gw":"🇬🇼","flag-gy":"🇬🇾","flag-hk":"🇭🇰","flag-hm":"🇭🇲","flag-hn":"🇭🇳","flag-hr":"🇭🇷","flag-ht":"🇭🇹","flag-hu":"🇭🇺","flag-ic":"🇮🇨","flag-id":"🇮🇩","flag-ie":"🇮🇪","flag-il":"🇮🇱","flag-im":"🇮🇲","flag-in":"🇮🇳","flag-io":"🇮🇴","flag-iq":"🇮🇶","flag-ir":"🇮🇷","flag-is":"🇮🇸","it":"🇮🇹","flag-it":"🇮🇹","flag-je":"🇯🇪","flag-jm":"🇯🇲","flag-jo":"🇯🇴","jp":"🇯🇵","flag-jp":"🇯🇵","flag-ke":"🇰🇪","flag-kg":"🇰🇬","flag-kh":"🇰🇭","flag-ki":"🇰🇮","flag-km":"🇰🇲","flag-kn":"🇰🇳","flag-kp":"🇰🇵","kr":"🇰🇷","flag-kr":"🇰🇷","flag-kw":"🇰🇼","flag-ky":"🇰🇾","flag-kz":"🇰🇿","flag-la":"🇱🇦","flag-lb":"🇱🇧","flag-lc":"🇱🇨","flag-li":"🇱🇮","flag-lk":"🇱🇰","flag-lr":"🇱🇷","flag-ls":"🇱🇸","flag-lt":"🇱🇹","flag-lu":"🇱🇺","flag-lv":"🇱🇻","flag-ly":"🇱🇾","flag-ma":"🇲🇦","flag-mc":"🇲🇨","flag-md":"🇲🇩","flag-me":"🇲🇪","flag-mf":"🇲🇫","flag-mg":"🇲🇬","flag-mh":"🇲🇭","flag-mk":"🇲🇰","flag-ml":"🇲🇱","flag-mm":"🇲🇲","flag-mn":"🇲🇳","flag-mo":"🇲🇴","flag-mp":"🇲🇵","flag-mq":"🇲🇶","flag-mr":"🇲🇷","flag-ms":"🇲🇸","flag-mt":"🇲🇹","flag-mu":"🇲🇺","flag-mv":"🇲🇻","flag-mw":"🇲🇼","flag-mx":"🇲🇽","flag-my":"🇲🇾","flag-mz":"🇲🇿","flag-na":"🇳🇦","flag-nc":"🇳🇨","flag-ne":"🇳🇪","flag-nf":"🇳🇫","flag-ng":"🇳🇬","flag-ni":"🇳🇮","flag-nl":"🇳🇱","flag-no":"🇳🇴","flag-np":"🇳🇵","flag-nr":"🇳🇷","flag-nu":"🇳🇺","flag-nz":"🇳🇿","flag-om":"🇴🇲","flag-pa":"🇵🇦","flag-pe":"🇵🇪","flag-pf":"🇵🇫","flag-pg":"🇵🇬","flag-ph":"🇵🇭","flag-pk":"🇵🇰","flag-pl":"🇵🇱","flag-pm":"🇵🇲","flag-pn":"🇵🇳","flag-pr":"🇵🇷","flag-ps":"🇵🇸","flag-pt":"🇵🇹","flag-pw":"🇵🇼","flag-py":"🇵🇾","flag-qa":"🇶🇦","flag-re":"🇷🇪","flag-ro":"🇷🇴","flag-rs":"🇷🇸","ru":"🇷🇺","flag-ru":"🇷🇺","flag-rw":"🇷🇼","flag-sa":"🇸🇦","flag-sb":"🇸🇧","flag-sc":"🇸🇨","flag-sd":"🇸🇩","flag-se":"🇸🇪","flag-sg":"🇸🇬","flag-sh":"🇸🇭","flag-si":"🇸🇮","flag-sj":"🇸🇯","flag-sk":"🇸🇰","flag-sl":"🇸🇱","flag-sm":"🇸🇲","flag-sn":"🇸🇳","flag-so":"🇸🇴","flag-sr":"🇸🇷","flag-ss":"🇸🇸","flag-st":"🇸🇹","flag-sv":"🇸🇻","flag-sx":"🇸🇽","flag-sy":"🇸🇾","flag-sz":"🇸🇿","flag-ta":"🇹🇦","flag-tc":"🇹🇨","flag-td":"🇹🇩","flag-tf":"🇹🇫","flag-tg":"🇹🇬","flag-th":"🇹🇭","flag-tj":"🇹🇯","flag-tk":"🇹🇰","flag-tl":"🇹🇱","flag-tm":"🇹🇲","flag-tn":"🇹🇳","flag-to":"🇹🇴","flag-tr":"🇹🇷","flag-tt":"🇹🇹","flag-tv":"🇹🇻","flag-tw":"🇹🇼","flag-tz":"🇹🇿","flag-ua":"🇺🇦","flag-ug":"🇺🇬","flag-um":"🇺🇲","flag-un":"🇺🇳","us":"🇺🇸","flag-us":"🇺🇸","flag-uy":"🇺🇾","flag-uz":"🇺🇿","flag-va":"🇻🇦","flag-vc":"🇻🇨","flag-ve":"🇻🇪","flag-vg":"🇻🇬","flag-vi":"🇻🇮","flag-vn":"🇻🇳","flag-vu":"🇻🇺","flag-wf":"🇼🇫","flag-ws":"🇼🇸","flag-xk":"🇽🇰","flag-ye":"🇾🇪","flag-yt":"🇾🇹","flag-za":"🇿🇦","flag-zm":"🇿🇲","flag-zw":"🇿🇼","koko":"🈁","sa":"🈂️","u7121":"🈚","u6307":"🈯","u7981":"🈲","u7a7a":"🈳","u5408":"🈴","u6e80":"🈵","u6709":"🈶","u6708":"🈷️","u7533":"🈸","u5272":"🈹","u55b6":"🈺","ideograph_advantage":"🉐","accept":"🉑","cyclone":"🌀","foggy":"🌁","closed_umbrella":"🌂","night_with_stars":"🌃","sunrise_over_mountains":"🌄","sunrise":"🌅","city_sunset":"🌆","city_sunrise":"🌇","rainbow":"🌈","bridge_at_night":"🌉","ocean":"🌊","volcano":"🌋","milky_way":"🌌","earth_africa":"🌍","earth_americas":"🌎","earth_asia":"🌏","globe_with_meridians":"🌐","new_moon":"🌑","waxing_crescent_moon":"🌒","first_quarter_moon":"🌓","moon":"🌔","waxing_gibbous_moon":"🌔","full_moon":"🌕","waning_gibbous_moon":"🌖","last_quarter_moon":"🌗","waning_crescent_moon":"🌘","crescent_moon":"🌙","new_moon_with_face":"🌚","first_quarter_moon_with_face":"🌛","last_quarter_moon_with_face":"🌜","full_moon_with_face":"🌝","sun_with_face":"🌞","star2":"🌟","stars":"🌠","thermometer":"🌡️","mostly_sunny":"🌤️","sun_small_cloud":"🌤️","barely_sunny":"🌥️","sun_behind_cloud":"🌥️","partly_sunny_rain":"🌦️","sun_behind_rain_cloud":"🌦️","rain_cloud":"🌧️","snow_cloud":"🌨️","lightning":"🌩️","lightning_cloud":"🌩️","tornado":"🌪️","tornado_cloud":"🌪️","fog":"🌫️","wind_blowing_face":"🌬️","hotdog":"🌭","taco":"🌮","burrito":"🌯","chestnut":"🌰","seedling":"🌱","evergreen_tree":"🌲","deciduous_tree":"🌳","palm_tree":"🌴","cactus":"🌵","hot_pepper":"🌶️","tulip":"🌷","cherry_blossom":"🌸","rose":"🌹","hibiscus":"🌺","sunflower":"🌻","blossom":"🌼","corn":"🌽","ear_of_rice":"🌾","herb":"🌿","four_leaf_clover":"🍀","maple_leaf":"🍁","fallen_leaf":"🍂","leaves":"🍃","mushroom":"🍄","tomato":"🍅","eggplant":"🍆","grapes":"🍇","melon":"🍈","watermelon":"🍉","tangerine":"🍊","lemon":"🍋","banana":"🍌","pineapple":"🍍","apple":"🍎","green_apple":"🍏","pear":"🍐","peach":"🍑","cherries":"🍒","strawberry":"🍓","hamburger":"🍔","pizza":"🍕","meat_on_bone":"🍖","poultry_leg":"🍗","rice_cracker":"🍘","rice_ball":"🍙","rice":"🍚","curry":"🍛","ramen":"🍜","spaghetti":"🍝","bread":"🍞","fries":"🍟","sweet_potato":"🍠","dango":"🍡","oden":"🍢","sushi":"🍣","fried_shrimp":"🍤","fish_cake":"🍥","icecream":"🍦","shaved_ice":"🍧","ice_cream":"🍨","doughnut":"🍩","cookie":"🍪","chocolate_bar":"🍫","candy":"🍬","lollipop":"🍭","custard":"🍮","honey_pot":"🍯","cake":"🍰","bento":"🍱","stew":"🍲","fried_egg":"🍳","cooking":"🍳","fork_and_knife":"🍴","tea":"🍵","sake":"🍶","wine_glass":"🍷","cocktail":"🍸","tropical_drink":"🍹","beer":"🍺","beers":"🍻","baby_bottle":"🍼","knife_fork_plate":"🍽️","champagne":"🍾","popcorn":"🍿","ribbon":"🎀","gift":"🎁","birthday":"🎂","jack_o_lantern":"🎃","christmas_tree":"🎄","santa":"🎅","fireworks":"🎆","sparkler":"🎇","balloon":"🎈","tada":"🎉","confetti_ball":"🎊","tanabata_tree":"🎋","crossed_flags":"🎌","bamboo":"🎍","dolls":"🎎","flags":"🎏","wind_chime":"🎐","rice_scene":"🎑","school_satchel":"🎒","mortar_board":"🎓","medal":"🎖️","reminder_ribbon":"🎗️","studio_microphone":"🎙️","level_slider":"🎚️","control_knobs":"🎛️","film_frames":"🎞️","admission_tickets":"🎟️","carousel_horse":"🎠","ferris_wheel":"🎡","roller_coaster":"🎢","fishing_pole_and_fish":"🎣","microphone":"🎤","movie_camera":"🎥","cinema":"🎦","headphones":"🎧","art":"🎨","tophat":"🎩","circus_tent":"🎪","ticket":"🎫","clapper":"🎬","performing_arts":"🎭","video_game":"🎮","dart":"🎯","slot_machine":"🎰","8ball":"🎱","game_die":"🎲","bowling":"🎳","flower_playing_cards":"🎴","musical_note":"🎵","notes":"🎶","saxophone":"🎷","guitar":"🎸","musical_keyboard":"🎹","trumpet":"🎺","violin":"🎻","musical_score":"🎼","running_shirt_with_sash":"🎽","tennis":"🎾","ski":"🎿","basketball":"🏀","checkered_flag":"🏁","snowboarder":"🏂","woman-running":"🏃‍♀️","man-running":"🏃‍♂️","runner":"🏃‍♂️","running":"🏃‍♂️","woman-surfing":"🏄‍♀️","man-surfing":"🏄‍♂️","surfer":"🏄‍♂️","sports_medal":"🏅","trophy":"🏆","horse_racing":"🏇","football":"🏈","rugby_football":"🏉","woman-swimming":"🏊‍♀️","man-swimming":"🏊‍♂️","swimmer":"🏊‍♂️","woman-lifting-weights":"🏋️‍♀️","man-lifting-weights":"🏋️‍♂️","weight_lifter":"🏋️‍♂️","woman-golfing":"🏌️‍♀️","man-golfing":"🏌️‍♂️","golfer":"🏌️‍♂️","racing_motorcycle":"🏍️","racing_car":"🏎️","cricket_bat_and_ball":"🏏","volleyball":"🏐","field_hockey_stick_and_ball":"🏑","ice_hockey_stick_and_puck":"🏒","table_tennis_paddle_and_ball":"🏓","snow_capped_mountain":"🏔️","camping":"🏕️","beach_with_umbrella":"🏖️","building_construction":"🏗️","house_buildings":"🏘️","cityscape":"🏙️","derelict_house_building":"🏚️","classical_building":"🏛️","desert":"🏜️","desert_island":"🏝️","national_park":"🏞️","stadium":"🏟️","house":"🏠","house_with_garden":"🏡","office":"🏢","post_office":"🏣","european_post_office":"🏤","hospital":"🏥","bank":"🏦","atm":"🏧","hotel":"🏨","love_hotel":"🏩","convenience_store":"🏪","school":"🏫","department_store":"🏬","factory":"🏭","izakaya_lantern":"🏮","lantern":"🏮","japanese_castle":"🏯","european_castle":"🏰","rainbow-flag":"🏳️‍🌈","transgender_flag":"🏳️‍⚧️","waving_white_flag":"🏳️","pirate_flag":"🏴‍☠️","flag-england":"🏴󠁧󠁢󠁥󠁮󠁧󠁿","flag-scotland":"🏴󠁧󠁢󠁳󠁣󠁴󠁿","flag-wales":"🏴󠁧󠁢󠁷󠁬󠁳󠁿","waving_black_flag":"🏴","rosette":"🏵️","label":"🏷️","badminton_racquet_and_shuttlecock":"🏸","bow_and_arrow":"🏹","amphora":"🏺","skin-tone-2":"🏻","skin-tone-3":"🏼","skin-tone-4":"🏽","skin-tone-5":"🏾","skin-tone-6":"🏿","rat":"🐀","mouse2":"🐁","ox":"🐂","water_buffalo":"🐃","cow2":"🐄","tiger2":"🐅","leopard":"🐆","rabbit2":"🐇","black_cat":"🐈‍⬛","cat2":"🐈","dragon":"🐉","crocodile":"🐊","whale2":"🐋","snail":"🐌","snake":"🐍","racehorse":"🐎","ram":"🐏","goat":"🐐","sheep":"🐑","monkey":"🐒","rooster":"🐓","chicken":"🐔","service_dog":"🐕‍🦺","dog2":"🐕","pig2":"🐖","boar":"🐗","elephant":"🐘","octopus":"🐙","shell":"🐚","bug":"🐛","ant":"🐜","bee":"🐝","honeybee":"🐝","ladybug":"🐞","lady_beetle":"🐞","fish":"🐟","tropical_fish":"🐠","blowfish":"🐡","turtle":"🐢","hatching_chick":"🐣","baby_chick":"🐤","hatched_chick":"🐥","bird":"🐦","penguin":"🐧","koala":"🐨","poodle":"🐩","dromedary_camel":"🐪","camel":"🐫","dolphin":"🐬","flipper":"🐬","mouse":"🐭","cow":"🐮","tiger":"🐯","rabbit":"🐰","cat":"🐱","dragon_face":"🐲","whale":"🐳","horse":"🐴","monkey_face":"🐵","dog":"🐶","pig":"🐷","frog":"🐸","hamster":"🐹","wolf":"🐺","polar_bear":"🐻‍❄️","bear":"🐻","panda_face":"🐼","pig_nose":"🐽","feet":"🐾","paw_prints":"🐾","chipmunk":"🐿️","eyes":"👀","eye-in-speech-bubble":"👁️‍🗨️","eye":"👁️","ear":"👂","nose":"👃","lips":"👄","tongue":"👅","point_up_2":"👆","point_down":"👇","point_left":"👈","point_right":"👉","facepunch":"👊","punch":"👊","wave":"👋","ok_hand":"👌","+1":"👍","thumbsup":"👍","-1":"👎","thumbsdown":"👎","clap":"👏","open_hands":"👐","crown":"👑","womans_hat":"👒","eyeglasses":"👓","necktie":"👔","shirt":"👕","tshirt":"👕","jeans":"👖","dress":"👗","kimono":"👘","bikini":"👙","womans_clothes":"👚","purse":"👛","handbag":"👜","pouch":"👝","mans_shoe":"👞","shoe":"👞","athletic_shoe":"👟","high_heel":"👠","sandal":"👡","boot":"👢","footprints":"👣","bust_in_silhouette":"👤","busts_in_silhouette":"👥","boy":"👦","girl":"👧","male-farmer":"👨‍🌾","male-cook":"👨‍🍳","man_feeding_baby":"👨‍🍼","male-student":"👨‍🎓","male-singer":"👨‍🎤","male-artist":"👨‍🎨","male-teacher":"👨‍🏫","male-factory-worker":"👨‍🏭","man-boy-boy":"👨‍👦‍👦","man-boy":"👨‍👦","man-girl-boy":"👨‍👧‍👦","man-girl-girl":"👨‍👧‍👧","man-girl":"👨‍👧","man-man-boy":"👨‍👨‍👦","man-man-boy-boy":"👨‍👨‍👦‍👦","man-man-girl":"👨‍👨‍👧","man-man-girl-boy":"👨‍👨‍👧‍👦","man-man-girl-girl":"👨‍👨‍👧‍👧","man-woman-boy":"👨‍👩‍👦","family":"👨‍👩‍👦","man-woman-boy-boy":"👨‍👩‍👦‍👦","man-woman-girl":"👨‍👩‍👧","man-woman-girl-boy":"👨‍👩‍👧‍👦","man-woman-girl-girl":"👨‍👩‍👧‍👧","male-technologist":"👨‍💻","male-office-worker":"👨‍💼","male-mechanic":"👨‍🔧","male-scientist":"👨‍🔬","male-astronaut":"👨‍🚀","male-firefighter":"👨‍🚒","man_with_probing_cane":"👨‍🦯","red_haired_man":"👨‍🦰","curly_haired_man":"👨‍🦱","bald_man":"👨‍🦲","white_haired_man":"👨‍🦳","man_in_motorized_wheelchair":"👨‍🦼","man_in_manual_wheelchair":"👨‍🦽","male-doctor":"👨‍⚕️","male-judge":"👨‍⚖️","male-pilot":"👨‍✈️","man-heart-man":"👨‍❤️‍👨","man-kiss-man":"👨‍❤️‍💋‍👨","man":"👨","female-farmer":"👩‍🌾","female-cook":"👩‍🍳","woman_feeding_baby":"👩‍🍼","female-student":"👩‍🎓","female-singer":"👩‍🎤","female-artist":"👩‍🎨","female-teacher":"👩‍🏫","female-factory-worker":"👩‍🏭","woman-boy-boy":"👩‍👦‍👦","woman-boy":"👩‍👦","woman-girl-boy":"👩‍👧‍👦","woman-girl-girl":"👩‍👧‍👧","woman-girl":"👩‍👧","woman-woman-boy":"👩‍👩‍👦","woman-woman-boy-boy":"👩‍👩‍👦‍👦","woman-woman-girl":"👩‍👩‍👧","woman-woman-girl-boy":"👩‍👩‍👧‍👦","woman-woman-girl-girl":"👩‍👩‍👧‍👧","female-technologist":"👩‍💻","female-office-worker":"👩‍💼","female-mechanic":"👩‍🔧","female-scientist":"👩‍🔬","female-astronaut":"👩‍🚀","female-firefighter":"👩‍🚒","woman_with_probing_cane":"👩‍🦯","red_haired_woman":"👩‍🦰","curly_haired_woman":"👩‍🦱","bald_woman":"👩‍🦲","white_haired_woman":"👩‍🦳","woman_in_motorized_wheelchair":"👩‍🦼","woman_in_manual_wheelchair":"👩‍🦽","female-doctor":"👩‍⚕️","female-judge":"👩‍⚖️","female-pilot":"👩‍✈️","woman-heart-man":"👩‍❤️‍👨","woman-heart-woman":"👩‍❤️‍👩","woman-kiss-man":"👩‍❤️‍💋‍👨","woman-kiss-woman":"👩‍❤️‍💋‍👩","woman":"👩","man_and_woman_holding_hands":"👫","woman_and_man_holding_hands":"👫","couple":"👫","two_men_holding_hands":"👬","men_holding_hands":"👬","two_women_holding_hands":"👭","women_holding_hands":"👭","female-police-officer":"👮‍♀️","male-police-officer":"👮‍♂️","cop":"👮‍♂️","women-with-bunny-ears-partying":"👯‍♀️","woman-with-bunny-ears-partying":"👯‍♀️","dancers":"👯‍♀️","men-with-bunny-ears-partying":"👯‍♂️","man-with-bunny-ears-partying":"👯‍♂️","woman_with_veil":"👰‍♀️","man_with_veil":"👰‍♂️","bride_with_veil":"👰","blond-haired-woman":"👱‍♀️","blond-haired-man":"👱‍♂️","person_with_blond_hair":"👱‍♂️","man_with_gua_pi_mao":"👲","woman-wearing-turban":"👳‍♀️","man-wearing-turban":"👳‍♂️","man_with_turban":"👳‍♂️","older_man":"👴","older_woman":"👵","baby":"👶","female-construction-worker":"👷‍♀️","male-construction-worker":"👷‍♂️","construction_worker":"👷‍♂️","princess":"👸","japanese_ogre":"👹","japanese_goblin":"👺","ghost":"👻","angel":"👼","alien":"👽","space_invader":"👾","imp":"👿","skull":"💀","woman-tipping-hand":"💁‍♀️","information_desk_person":"💁‍♀️","man-tipping-hand":"💁‍♂️","female-guard":"💂‍♀️","male-guard":"💂‍♂️","guardsman":"💂‍♂️","dancer":"💃","lipstick":"💄","nail_care":"💅","woman-getting-massage":"💆‍♀️","massage":"💆‍♀️","man-getting-massage":"💆‍♂️","woman-getting-haircut":"💇‍♀️","haircut":"💇‍♀️","man-getting-haircut":"💇‍♂️","barber":"💈","syringe":"💉","pill":"💊","kiss":"💋","love_letter":"💌","ring":"💍","gem":"💎","couplekiss":"💏","bouquet":"💐","couple_with_heart":"💑","wedding":"💒","heartbeat":"💓","broken_heart":"💔","two_hearts":"💕","sparkling_heart":"💖","heartpulse":"💗","cupid":"💘","blue_heart":"💙","green_heart":"💚","yellow_heart":"💛","purple_heart":"💜","gift_heart":"💝","revolving_hearts":"💞","heart_decoration":"💟","diamond_shape_with_a_dot_inside":"💠","bulb":"💡","anger":"💢","bomb":"💣","zzz":"💤","boom":"💥","collision":"💥","sweat_drops":"💦","droplet":"💧","dash":"💨","hankey":"💩","poop":"💩","shit":"💩","muscle":"💪","dizzy":"💫","speech_balloon":"💬","thought_balloon":"💭","white_flower":"💮","moneybag":"💰","currency_exchange":"💱","heavy_dollar_sign":"💲","credit_card":"💳","yen":"💴","dollar":"💵","euro":"💶","pound":"💷","money_with_wings":"💸","chart":"💹","seat":"💺","computer":"💻","briefcase":"💼","minidisc":"💽","floppy_disk":"💾","cd":"💿","dvd":"📀","file_folder":"📁","open_file_folder":"📂","page_with_curl":"📃","page_facing_up":"📄","date":"📅","calendar":"📆","card_index":"📇","chart_with_upwards_trend":"📈","chart_with_downwards_trend":"📉","bar_chart":"📊","clipboard":"📋","pushpin":"📌","round_pushpin":"📍","paperclip":"📎","straight_ruler":"📏","triangular_ruler":"📐","bookmark_tabs":"📑","ledger":"📒","notebook":"📓","notebook_with_decorative_cover":"📔","closed_book":"📕","book":"📖","open_book":"📖","green_book":"📗","blue_book":"📘","orange_book":"📙","books":"📚","name_badge":"📛","scroll":"📜","memo":"📝","pencil":"📝","telephone_receiver":"📞","pager":"📟","fax":"📠","satellite_antenna":"📡","loudspeaker":"📢","mega":"📣","outbox_tray":"📤","inbox_tray":"📥","package":"📦","e-mail":"📧","incoming_envelope":"📨","envelope_with_arrow":"📩","mailbox_closed":"📪","mailbox":"📫","mailbox_with_mail":"📬","mailbox_with_no_mail":"📭","postbox":"📮","postal_horn":"📯","newspaper":"📰","iphone":"📱","calling":"📲","vibration_mode":"📳","mobile_phone_off":"📴","no_mobile_phones":"📵","signal_strength":"📶","camera":"📷","camera_with_flash":"📸","video_camera":"📹","tv":"📺","radio":"📻","vhs":"📼","film_projector":"📽️","prayer_beads":"📿","twisted_rightwards_arrows":"🔀","repeat":"🔁","repeat_one":"🔂","arrows_clockwise":"🔃","arrows_counterclockwise":"🔄","low_brightness":"🔅","high_brightness":"🔆","mute":"🔇","speaker":"🔈","sound":"🔉","loud_sound":"🔊","battery":"🔋","electric_plug":"🔌","mag":"🔍","mag_right":"🔎","lock_with_ink_pen":"🔏","closed_lock_with_key":"🔐","key":"🔑","lock":"🔒","unlock":"🔓","bell":"🔔","no_bell":"🔕","bookmark":"🔖","link":"🔗","radio_button":"🔘","back":"🔙","end":"🔚","on":"🔛","soon":"🔜","top":"🔝","underage":"🔞","keycap_ten":"🔟","capital_abcd":"🔠","abcd":"🔡","symbols":"🔣","abc":"🔤","fire":"🔥","flashlight":"🔦","wrench":"🔧","hammer":"🔨","nut_and_bolt":"🔩","hocho":"🔪","knife":"🔪","gun":"🔫","microscope":"🔬","telescope":"🔭","crystal_ball":"🔮","six_pointed_star":"🔯","beginner":"🔰","trident":"🔱","black_square_button":"🔲","white_square_button":"🔳","red_circle":"🔴","large_blue_circle":"🔵","large_orange_diamond":"🔶","large_blue_diamond":"🔷","small_orange_diamond":"🔸","small_blue_diamond":"🔹","small_red_triangle":"🔺","small_red_triangle_down":"🔻","arrow_up_small":"🔼","arrow_down_small":"🔽","om_symbol":"🕉️","dove_of_peace":"🕊️","kaaba":"🕋","mosque":"🕌","synagogue":"🕍","menorah_with_nine_branches":"🕎","clock1":"🕐","clock2":"🕑","clock3":"🕒","clock4":"🕓","clock5":"🕔","clock6":"🕕","clock7":"🕖","clock8":"🕗","clock9":"🕘","clock10":"🕙","clock11":"🕚","clock12":"🕛","clock130":"🕜","clock230":"🕝","clock330":"🕞","clock430":"🕟","clock530":"🕠","clock630":"🕡","clock730":"🕢","clock830":"🕣","clock930":"🕤","clock1030":"🕥","clock1130":"🕦","clock1230":"🕧","candle":"🕯️","mantelpiece_clock":"🕰️","hole":"🕳️","man_in_business_suit_levitating":"🕴️","female-detective":"🕵️‍♀️","male-detective":"🕵️‍♂️","sleuth_or_spy":"🕵️‍♂️","dark_sunglasses":"🕶️","spider":"🕷️","spider_web":"🕸️","joystick":"🕹️","man_dancing":"🕺","linked_paperclips":"🖇️","lower_left_ballpoint_pen":"🖊️","lower_left_fountain_pen":"🖋️","lower_left_paintbrush":"🖌️","lower_left_crayon":"🖍️","raised_hand_with_fingers_splayed":"🖐️","middle_finger":"🖕","reversed_hand_with_middle_finger_extended":"🖕","spock-hand":"🖖","black_heart":"🖤","desktop_computer":"🖥️","printer":"🖨️","three_button_mouse":"🖱️","trackball":"🖲️","frame_with_picture":"🖼️","card_index_dividers":"🗂️","card_file_box":"🗃️","file_cabinet":"🗄️","wastebasket":"🗑️","spiral_note_pad":"🗒️","spiral_calendar_pad":"🗓️","compression":"🗜️","old_key":"🗝️","rolled_up_newspaper":"🗞️","dagger_knife":"🗡️","speaking_head_in_silhouette":"🗣️","left_speech_bubble":"🗨️","right_anger_bubble":"🗯️","ballot_box_with_ballot":"🗳️","world_map":"🗺️","mount_fuji":"🗻","tokyo_tower":"🗼","statue_of_liberty":"🗽","japan":"🗾","moyai":"🗿","grinning":"😀","grin":"😁","joy":"😂","smiley":"😃","smile":"😄","sweat_smile":"😅","laughing":"😆","satisfied":"😆","innocent":"😇","smiling_imp":"😈","wink":"😉","blush":"😊","yum":"😋","relieved":"😌","heart_eyes":"😍","sunglasses":"😎","smirk":"😏","neutral_face":"😐","expressionless":"😑","unamused":"😒","sweat":"😓","pensive":"😔","confused":"😕","confounded":"😖","kissing":"😗","kissing_heart":"😘","kissing_smiling_eyes":"😙","kissing_closed_eyes":"😚","stuck_out_tongue":"😛","stuck_out_tongue_winking_eye":"😜","stuck_out_tongue_closed_eyes":"😝","disappointed":"😞","worried":"😟","angry":"😠","rage":"😡","cry":"😢","persevere":"😣","triumph":"😤","disappointed_relieved":"😥","frowning":"😦","anguished":"😧","fearful":"😨","weary":"😩","sleepy":"😪","tired_face":"😫","grimacing":"😬","sob":"😭","face_exhaling":"😮‍💨","open_mouth":"😮","hushed":"😯","cold_sweat":"😰","scream":"😱","astonished":"😲","flushed":"😳","sleeping":"😴","face_with_spiral_eyes":"😵‍💫","dizzy_face":"😵","face_in_clouds":"😶‍🌫️","no_mouth":"😶","mask":"😷","smile_cat":"😸","joy_cat":"😹","smiley_cat":"😺","heart_eyes_cat":"😻","smirk_cat":"😼","kissing_cat":"😽","pouting_cat":"😾","crying_cat_face":"😿","scream_cat":"🙀","slightly_frowning_face":"🙁","slightly_smiling_face":"🙂","upside_down_face":"🙃","face_with_rolling_eyes":"🙄","woman-gesturing-no":"🙅‍♀️","no_good":"🙅‍♀️","man-gesturing-no":"🙅‍♂️","woman-gesturing-ok":"🙆‍♀️","ok_woman":"🙆‍♀️","man-gesturing-ok":"🙆‍♂️","woman-bowing":"🙇‍♀️","man-bowing":"🙇‍♂️","bow":"🙇‍♂️","see_no_evil":"🙈","hear_no_evil":"🙉","speak_no_evil":"🙊","woman-raising-hand":"🙋‍♀️","raising_hand":"🙋‍♀️","man-raising-hand":"🙋‍♂️","raised_hands":"🙌","woman-frowning":"🙍‍♀️","person_frowning":"🙍‍♀️","man-frowning":"🙍‍♂️","woman-pouting":"🙎‍♀️","person_with_pouting_face":"🙎‍♀️","man-pouting":"🙎‍♂️","pray":"🙏","rocket":"🚀","helicopter":"🚁","steam_locomotive":"🚂","railway_car":"🚃","bullettrain_side":"🚄","bullettrain_front":"🚅","train2":"🚆","metro":"🚇","light_rail":"🚈","station":"🚉","tram":"🚊","train":"🚋","bus":"🚌","oncoming_bus":"🚍","trolleybus":"🚎","busstop":"🚏","minibus":"🚐","ambulance":"🚑","fire_engine":"🚒","police_car":"🚓","oncoming_police_car":"🚔","taxi":"🚕","oncoming_taxi":"🚖","car":"🚗","red_car":"🚗","oncoming_automobile":"🚘","blue_car":"🚙","truck":"🚚","articulated_lorry":"🚛","tractor":"🚜","monorail":"🚝","mountain_railway":"🚞","suspension_railway":"🚟","mountain_cableway":"🚠","aerial_tramway":"🚡","ship":"🚢","woman-rowing-boat":"🚣‍♀️","man-rowing-boat":"🚣‍♂️","rowboat":"🚣‍♂️","speedboat":"🚤","traffic_light":"🚥","vertical_traffic_light":"🚦","construction":"🚧","rotating_light":"🚨","triangular_flag_on_post":"🚩","door":"🚪","no_entry_sign":"🚫","smoking":"🚬","no_smoking":"🚭","put_litter_in_its_place":"🚮","do_not_litter":"🚯","potable_water":"🚰","non-potable_water":"🚱","bike":"🚲","no_bicycles":"🚳","woman-biking":"🚴‍♀️","man-biking":"🚴‍♂️","bicyclist":"🚴‍♂️","woman-mountain-biking":"🚵‍♀️","man-mountain-biking":"🚵‍♂️","mountain_bicyclist":"🚵‍♂️","woman-walking":"🚶‍♀️","man-walking":"🚶‍♂️","walking":"🚶‍♂️","no_pedestrians":"🚷","children_crossing":"🚸","mens":"🚹","womens":"🚺","restroom":"🚻","baby_symbol":"🚼","toilet":"🚽","wc":"🚾","shower":"🚿","bath":"🛀","bathtub":"🛁","passport_control":"🛂","customs":"🛃","baggage_claim":"🛄","left_luggage":"🛅","couch_and_lamp":"🛋️","sleeping_accommodation":"🛌","shopping_bags":"🛍️","bellhop_bell":"🛎️","bed":"🛏️","place_of_worship":"🛐","octagonal_sign":"🛑","shopping_trolley":"🛒","hindu_temple":"🛕","hut":"🛖","elevator":"🛗","hammer_and_wrench":"🛠️","shield":"🛡️","oil_drum":"🛢️","motorway":"🛣️","railway_track":"🛤️","motor_boat":"🛥️","small_airplane":"🛩️","airplane_departure":"🛫","airplane_arriving":"🛬","satellite":"🛰️","passenger_ship":"🛳️","scooter":"🛴","motor_scooter":"🛵","canoe":"🛶","sled":"🛷","flying_saucer":"🛸","skateboard":"🛹","auto_rickshaw":"🛺","pickup_truck":"🛻","roller_skate":"🛼","large_orange_circle":"🟠","large_yellow_circle":"🟡","large_green_circle":"🟢","large_purple_circle":"🟣","large_brown_circle":"🟤","large_red_square":"🟥","large_blue_square":"🟦","large_orange_square":"🟧","large_yellow_square":"🟨","large_green_square":"🟩","large_purple_square":"🟪","large_brown_square":"🟫","pinched_fingers":"🤌","white_heart":"🤍","brown_heart":"🤎","pinching_hand":"🤏","zipper_mouth_face":"🤐","money_mouth_face":"🤑","face_with_thermometer":"🤒","nerd_face":"🤓","thinking_face":"🤔","face_with_head_bandage":"🤕","robot_face":"🤖","hugging_face":"🤗","the_horns":"🤘","sign_of_the_horns":"🤘","call_me_hand":"🤙","raised_back_of_hand":"🤚","left-facing_fist":"🤛","right-facing_fist":"🤜","handshake":"🤝","crossed_fingers":"🤞","hand_with_index_and_middle_fingers_crossed":"🤞","i_love_you_hand_sign":"🤟","face_with_cowboy_hat":"🤠","clown_face":"🤡","nauseated_face":"🤢","rolling_on_the_floor_laughing":"🤣","drooling_face":"🤤","lying_face":"🤥","woman-facepalming":"🤦‍♀️","man-facepalming":"🤦‍♂️","face_palm":"🤦","sneezing_face":"🤧","face_with_raised_eyebrow":"🤨","face_with_one_eyebrow_raised":"🤨","star-struck":"🤩","grinning_face_with_star_eyes":"🤩","zany_face":"🤪","grinning_face_with_one_large_and_one_small_eye":"🤪","shushing_face":"🤫","face_with_finger_covering_closed_lips":"🤫","face_with_symbols_on_mouth":"🤬","serious_face_with_symbols_covering_mouth":"🤬","face_with_hand_over_mouth":"🤭","smiling_face_with_smiling_eyes_and_hand_covering_mouth":"🤭","face_vomiting":"🤮","face_with_open_mouth_vomiting":"🤮","exploding_head":"🤯","shocked_face_with_exploding_head":"🤯","pregnant_woman":"🤰","breast-feeding":"🤱","palms_up_together":"🤲","selfie":"🤳","prince":"🤴","woman_in_tuxedo":"🤵‍♀️","man_in_tuxedo":"🤵‍♂️","person_in_tuxedo":"🤵","mrs_claus":"🤶","mother_christmas":"🤶","woman-shrugging":"🤷‍♀️","man-shrugging":"🤷‍♂️","shrug":"🤷","woman-cartwheeling":"🤸‍♀️","man-cartwheeling":"🤸‍♂️","person_doing_cartwheel":"🤸","woman-juggling":"🤹‍♀️","man-juggling":"🤹‍♂️","juggling":"🤹","fencer":"🤺","woman-wrestling":"🤼‍♀️","man-wrestling":"🤼‍♂️","wrestlers":"🤼","woman-playing-water-polo":"🤽‍♀️","man-playing-water-polo":"🤽‍♂️","water_polo":"🤽","woman-playing-handball":"🤾‍♀️","man-playing-handball":"🤾‍♂️","handball":"🤾","diving_mask":"🤿","wilted_flower":"🥀","drum_with_drumsticks":"🥁","clinking_glasses":"🥂","tumbler_glass":"🥃","spoon":"🥄","goal_net":"🥅","first_place_medal":"🥇","second_place_medal":"🥈","third_place_medal":"🥉","boxing_glove":"🥊","martial_arts_uniform":"🥋","curling_stone":"🥌","lacrosse":"🥍","softball":"🥎","flying_disc":"🥏","croissant":"🥐","avocado":"🥑","cucumber":"🥒","bacon":"🥓","potato":"🥔","carrot":"🥕","baguette_bread":"🥖","green_salad":"🥗","shallow_pan_of_food":"🥘","stuffed_flatbread":"🥙","egg":"🥚","glass_of_milk":"🥛","peanuts":"🥜","kiwifruit":"🥝","pancakes":"🥞","dumpling":"🥟","fortune_cookie":"🥠","takeout_box":"🥡","chopsticks":"🥢","bowl_with_spoon":"🥣","cup_with_straw":"🥤","coconut":"🥥","broccoli":"🥦","pie":"🥧","pretzel":"🥨","cut_of_meat":"🥩","sandwich":"🥪","canned_food":"🥫","leafy_green":"🥬","mango":"🥭","moon_cake":"🥮","bagel":"🥯","smiling_face_with_3_hearts":"🥰","yawning_face":"🥱","smiling_face_with_tear":"🥲","partying_face":"🥳","woozy_face":"🥴","hot_face":"🥵","cold_face":"🥶","ninja":"🥷","disguised_face":"🥸","pleading_face":"🥺","sari":"🥻","lab_coat":"🥼","goggles":"🥽","hiking_boot":"🥾","womans_flat_shoe":"🥿","crab":"🦀","lion_face":"🦁","scorpion":"🦂","turkey":"🦃","unicorn_face":"🦄","eagle":"🦅","duck":"🦆","bat":"🦇","shark":"🦈","owl":"🦉","fox_face":"🦊","butterfly":"🦋","deer":"🦌","gorilla":"🦍","lizard":"🦎","rhinoceros":"🦏","shrimp":"🦐","squid":"🦑","giraffe_face":"🦒","zebra_face":"🦓","hedgehog":"🦔","sauropod":"🦕","t-rex":"🦖","cricket":"🦗","kangaroo":"🦘","llama":"🦙","peacock":"🦚","hippopotamus":"🦛","parrot":"🦜","raccoon":"🦝","lobster":"🦞","mosquito":"🦟","microbe":"🦠","badger":"🦡","swan":"🦢","mammoth":"🦣","dodo":"🦤","sloth":"🦥","otter":"🦦","orangutan":"🦧","skunk":"🦨","flamingo":"🦩","oyster":"🦪","beaver":"🦫","bison":"🦬","seal":"🦭","guide_dog":"🦮","probing_cane":"🦯","bone":"🦴","leg":"🦵","foot":"🦶","tooth":"🦷","female_superhero":"🦸‍♀️","male_superhero":"🦸‍♂️","superhero":"🦸","female_supervillain":"🦹‍♀️","male_supervillain":"🦹‍♂️","supervillain":"🦹","safety_vest":"🦺","ear_with_hearing_aid":"🦻","motorized_wheelchair":"🦼","manual_wheelchair":"🦽","mechanical_arm":"🦾","mechanical_leg":"🦿","cheese_wedge":"🧀","cupcake":"🧁","salt":"🧂","beverage_box":"🧃","garlic":"🧄","onion":"🧅","falafel":"🧆","waffle":"🧇","butter":"🧈","mate_drink":"🧉","ice_cube":"🧊","bubble_tea":"🧋","woman_standing":"🧍‍♀️","man_standing":"🧍‍♂️","standing_person":"🧍","woman_kneeling":"🧎‍♀️","man_kneeling":"🧎‍♂️","kneeling_person":"🧎","deaf_woman":"🧏‍♀️","deaf_man":"🧏‍♂️","deaf_person":"🧏","face_with_monocle":"🧐","farmer":"🧑‍🌾","cook":"🧑‍🍳","person_feeding_baby":"🧑‍🍼","mx_claus":"🧑‍🎄","student":"🧑‍🎓","singer":"🧑‍🎤","artist":"🧑‍🎨","teacher":"🧑‍🏫","factory_worker":"🧑‍🏭","technologist":"🧑‍💻","office_worker":"🧑‍💼","mechanic":"🧑‍🔧","scientist":"🧑‍🔬","astronaut":"🧑‍🚀","firefighter":"🧑‍🚒","people_holding_hands":"🧑‍🤝‍🧑","person_with_probing_cane":"🧑‍🦯","red_haired_person":"🧑‍🦰","curly_haired_person":"🧑‍🦱","bald_person":"🧑‍🦲","white_haired_person":"🧑‍🦳","person_in_motorized_wheelchair":"🧑‍🦼","person_in_manual_wheelchair":"🧑‍🦽","health_worker":"🧑‍⚕️","judge":"🧑‍⚖️","pilot":"🧑‍✈️","adult":"🧑","child":"🧒","older_adult":"🧓","woman_with_beard":"🧔‍♀️","man_with_beard":"🧔‍♂️","bearded_person":"🧔","person_with_headscarf":"🧕","woman_in_steamy_room":"🧖‍♀️","man_in_steamy_room":"🧖‍♂️","person_in_steamy_room":"🧖‍♂️","woman_climbing":"🧗‍♀️","person_climbing":"🧗‍♀️","man_climbing":"🧗‍♂️","woman_in_lotus_position":"🧘‍♀️","person_in_lotus_position":"🧘‍♀️","man_in_lotus_position":"🧘‍♂️","female_mage":"🧙‍♀️","mage":"🧙‍♀️","male_mage":"🧙‍♂️","female_fairy":"🧚‍♀️","fairy":"🧚‍♀️","male_fairy":"🧚‍♂️","female_vampire":"🧛‍♀️","vampire":"🧛‍♀️","male_vampire":"🧛‍♂️","mermaid":"🧜‍♀️","merman":"🧜‍♂️","merperson":"🧜‍♂️","female_elf":"🧝‍♀️","male_elf":"🧝‍♂️","elf":"🧝‍♂️","female_genie":"🧞‍♀️","male_genie":"🧞‍♂️","genie":"🧞‍♂️","female_zombie":"🧟‍♀️","male_zombie":"🧟‍♂️","zombie":"🧟‍♂️","brain":"🧠","orange_heart":"🧡","billed_cap":"🧢","scarf":"🧣","gloves":"🧤","coat":"🧥","socks":"🧦","red_envelope":"🧧","firecracker":"🧨","jigsaw":"🧩","test_tube":"🧪","petri_dish":"🧫","dna":"🧬","compass":"🧭","abacus":"🧮","fire_extinguisher":"🧯","toolbox":"🧰","bricks":"🧱","magnet":"🧲","luggage":"🧳","lotion_bottle":"🧴","thread":"🧵","yarn":"🧶","safety_pin":"🧷","teddy_bear":"🧸","broom":"🧹","basket":"🧺","roll_of_paper":"🧻","soap":"🧼","sponge":"🧽","receipt":"🧾","nazar_amulet":"🧿","ballet_shoes":"🩰","one-piece_swimsuit":"🩱","briefs":"🩲","shorts":"🩳","thong_sandal":"🩴","drop_of_blood":"🩸","adhesive_bandage":"🩹","stethoscope":"🩺","yo-yo":"🪀","kite":"🪁","parachute":"🪂","boomerang":"🪃","magic_wand":"🪄","pinata":"🪅","nesting_dolls":"🪆","ringed_planet":"🪐","chair":"🪑","razor":"🪒","axe":"🪓","diya_lamp":"🪔","banjo":"🪕","military_helmet":"🪖","accordion":"🪗","long_drum":"🪘","coin":"🪙","carpentry_saw":"🪚","screwdriver":"🪛","ladder":"🪜","hook":"🪝","mirror":"🪞","window":"🪟","plunger":"🪠","sewing_needle":"🪡","knot":"🪢","bucket":"🪣","mouse_trap":"🪤","toothbrush":"🪥","headstone":"🪦","placard":"🪧","rock":"🪨","fly":"🪰","worm":"🪱","beetle":"🪲","cockroach":"🪳","potted_plant":"🪴","wood":"🪵","feather":"🪶","anatomical_heart":"🫀","lungs":"🫁","people_hugging":"🫂","blueberries":"🫐","bell_pepper":"🫑","olive":"🫒","flatbread":"🫓","tamale":"🫔","fondue":"🫕","teapot":"🫖","bangbang":"‼️","interrobang":"⁉️","tm":"™️","information_source":"ℹ️","left_right_arrow":"↔️","arrow_up_down":"↕️","arrow_upper_left":"↖️","arrow_upper_right":"↗️","arrow_lower_right":"↘️","arrow_lower_left":"↙️","leftwards_arrow_with_hook":"↩️","arrow_right_hook":"↪️","watch":"⌚","hourglass":"⌛","keyboard":"⌨️","eject":"⏏️","fast_forward":"⏩","rewind":"⏪","arrow_double_up":"⏫","arrow_double_down":"⏬","black_right_pointing_double_triangle_with_vertical_bar":"⏭️","black_left_pointing_double_triangle_with_vertical_bar":"⏮️","black_right_pointing_triangle_with_double_vertical_bar":"⏯️","alarm_clock":"⏰","stopwatch":"⏱️","timer_clock":"⏲️","hourglass_flowing_sand":"⏳","double_vertical_bar":"⏸️","black_square_for_stop":"⏹️","black_circle_for_record":"⏺️","m":"Ⓜ️","black_small_square":"▪️","white_small_square":"▫️","arrow_forward":"▶️","arrow_backward":"◀️","white_medium_square":"◻️","black_medium_square":"◼️","white_medium_small_square":"◽","black_medium_small_square":"◾","sunny":"☀️","cloud":"☁️","umbrella":"☂️","snowman":"☃️","comet":"☄️","phone":"☎️","telephone":"☎️","ballot_box_with_check":"☑️","shamrock":"☘️","point_up":"☝️","skull_and_crossbones":"☠️","radioactive_sign":"☢️","biohazard_sign":"☣️","orthodox_cross":"☦️","star_and_crescent":"☪️","peace_symbol":"☮️","yin_yang":"☯️","wheel_of_dharma":"☸️","white_frowning_face":"☹️","relaxed":"☺️","female_sign":"♀️","male_sign":"♂️","gemini":"♊","cancer":"♋","leo":"♌","virgo":"♍","libra":"♎","scorpius":"♏","chess_pawn":"♟️","spades":"♠️","clubs":"♣️","hearts":"♥️","diamonds":"♦️","hotsprings":"♨️","recycle":"♻️","infinity":"♾️","wheelchair":"♿","hammer_and_pick":"⚒️","crossed_swords":"⚔️","medical_symbol":"⚕️","staff_of_aesculapius":"⚕️","scales":"⚖️","alembic":"⚗️","gear":"⚙️","atom_symbol":"⚛️","fleur_de_lis":"⚜️","warning":"⚠️","zap":"⚡","transgender_symbol":"⚧️","white_circle":"⚪","black_circle":"⚫","coffin":"⚰️","funeral_urn":"⚱️","soccer":"⚽","baseball":"⚾","snowman_without_snow":"⛄","partly_sunny":"⛅","thunder_cloud_and_rain":"⛈️","ophiuchus":"⛎","pick":"⛏️","helmet_with_white_cross":"⛑️","chains":"⛓️","no_entry":"⛔","shinto_shrine":"⛩️","church":"⛪","mountain":"⛰️","umbrella_on_ground":"⛱️","fountain":"⛲","golf":"⛳","ferry":"⛴️","boat":"⛵","sailboat":"⛵","skier":"⛷️","ice_skate":"⛸️","woman-bouncing-ball":"⛹️‍♀️","man-bouncing-ball":"⛹️‍♂️","person_with_ball":"⛹️‍♂️","tent":"⛺","fuelpump":"⛽","scissors":"✂️","airplane":"✈️","email":"✉️","envelope":"✉️","fist":"✊","hand":"✋","raised_hand":"✋","v":"✌️","writing_hand":"✍️","pencil2":"✏️","black_nib":"✒️","heavy_check_mark":"✔️","heavy_multiplication_x":"✖️","latin_cross":"✝️","star_of_david":"✡️","eight_spoked_asterisk":"✳️","eight_pointed_black_star":"✴️","snowflake":"❄️","sparkle":"❇️","x":"❌","negative_squared_cross_mark":"❎","heavy_heart_exclamation_mark_ornament":"❣️","heart_on_fire":"❤️‍🔥","mending_heart":"❤️‍🩹","heart":"❤️","arrow_right":"➡️","curly_loop":"➰","loop":"➿","arrow_heading_up":"⤴️","arrow_heading_down":"⤵️","arrow_left":"⬅️","arrow_up":"⬆️","arrow_down":"⬇️","black_large_square":"⬛","white_large_square":"⬜","star":"⭐","o":"⭕","wavy_dash":"〰️","part_alternation_mark":"〽️","congratulations":"㊗️","secret":"㊙️","rofl":"🤣","slight_smile":"🙂","thinking":"🤔","tools":"🛠️","upside_down":"🙃","rolling_eyes":"🙄","flag_fr":"🇫🇷","flag_us":"🇺🇸"};
function smiles(text){
 return text.replace(/:([a-zA-Z0-9_+-]{1,64}):/g,(raw,key)=>Object.hasOwn(aliases,key.toLowerCase())?aliases[key.toLowerCase()]:raw)
}
function giphyLink(){
 const link=el('a','Powered By GIPHY','giphy-credit');
 link.href='https://giphy.com/';link.target='_blank';link.rel='noopener noreferrer';return link
}
async function gifs(endpoint,params){
 const url=new URL('https://api.giphy.com/v1/gifs'+endpoint);
 url.search=new URLSearchParams({api_key:state.giphy,...params});
 const r=await fetch(url,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(9000)});
 if(!r.ok)throw Object.assign(Error(),{busy:r.status===429});
 return (await r.json()).data
}
// GIPHY allows this key 100 requests an hour, all visitors together: the same search is not asked twice by a page, and
// the GIFs in the messages are shown from their own address, which does not count.
const gifsFound=new Map();
// A GIF goes out at once. What is being written stays in the box.
async function sendGif(id){
 if(input.disabled||$('compose').hidden)return;
 const target=room,thread=topic;
 const reply=answering?.id;answer(null);celebrate((await api('post',{room,text:'[gif:'+id+']',topic:topic||null,...reply?{reply}:{},...(forumRoom()&&!topic?{title:'Image'}:{})})).won);
 if(room===target&&topic===thread)await refresh(false,true)
}
function gifPicker(use=sendGif){
 const local=button(tr('Joindre un GIF','Attach GIF'),()=>{$('modal').close();picker(attach)});local.hidden=use!==sendGif;
 const form=el('form','','gif-search'),q=el('input'),list=el('div','','gif-grid'),grid=el('div','','gif-cols');list.append(grid);
 q.type='search';q.maxLength=50;q.placeholder=words('Rechercher sur GIPHY','Search GIPHY','GIPHY durchsuchen','Buscar en GIPHY','Cerca su GIPHY','Поиск в GIPHY');
 const search=ico('Rechercher','search',()=>form.requestSubmit());
 form.append(q,search);
 const bar=el('div','','gif-tabs'),all=button('',()=>{liked=false;form.requestSubmit()}),mine=button('',()=>{liked=true;kept()});all.textContent='GIPHY';mine.append(icon('star'),el('span',favWord()));bar.append(all,mine);bar.hidden=!state.user;
 let liked=false,seq=0;const lit=()=>{all.setAttribute('aria-pressed',String(!liked));mine.setAttribute('aria-pressed',String(liked));form.hidden=liked};lit();
 const tile=(id,url,title,width,height)=>{
   const box=el('span','','gif-tile'),img=new Image();img.src=url;img.alt=title||'GIF';img.loading='lazy';
   if(width&&height){img.width=width;img.height=height}   // the place is kept while the picture loads
   const pick=button('',()=>{$('modal').close();return use(id)});pick.append(img);box.append(pick);if(state.user)box.append(favStar(id,()=>liked&&kept()));return box
 };
 const kept=()=>{++seq;lit();const all=favs().gif;grid.replaceChildren(...all.map(id=>tile(id,'https://media.giphy.com/media/'+id+'/200w.gif')));if(!all.length)grid.textContent=words('Aucun favori. Clique sur l’étoile d’un GIF pour le garder ici.','No favourites yet. Click the star of a GIF to keep it here.','Noch keine Favoriten. Klick auf den Stern eines GIFs, um es hier zu behalten.','Aún no hay favoritos. Haz clic en la estrella de un GIF para guardarlo aquí.','Nessun preferito. Clicca la stella di una GIF per tenerla qui.','Пока нет избранного. Нажми на звезду GIF, чтобы сохранить её здесь.')};
 show('GIF',bar,form,list,local);
 if(!state.giphy){
   bar.remove();form.remove();grid.textContent=words('Recherche GIPHY non configurée','GIPHY search not configured','GIPHY-Suche nicht eingerichtet','Búsqueda GIPHY sin configurar','Ricerca GIPHY non configurata','Поиск GIPHY не настроен');return
 }
 form.onsubmit=async e=>{
   e.preventDefault();const n=++seq,query=q.value.trim();lit();
   grid.textContent='…';
   try{
     const known=gifsFound.get(query.toLowerCase());
     const items=known&&Date.now()-known.at<1800000?known.items:await gifs(query?'/search':'/trending',{...(query?{q:query,lang:locale}:{}),limit:24,rating:'pg-13'});
     if(items!==known?.items)gifsFound.set(query.toLowerCase(),{at:Date.now(),items});
     if(n!==seq||!grid.isConnected)return;
     grid.replaceChildren();
     for(const item of items){const {url,width,height}=item.images.fixed_width;grid.append(tile(item.id,url,item.title,width,height))}
     if(!items.length)grid.textContent=t('Aucun résultat')
   }catch(e){if(n===seq)grid.textContent=e.busy?words('GIPHY a atteint sa limite de recherches pour cette heure. Réessaie un peu plus tard.','GIPHY has reached its search limit for this hour. Try again a little later.','GIPHY hat das Suchlimit für diese Stunde erreicht. Versuch es etwas später noch einmal.','GIPHY ha alcanzado su límite de búsquedas de esta hora. Inténtalo un poco más tarde.','GIPHY ha raggiunto il limite di ricerche per quest’ora. Riprova un po’ più tardi.','GIPHY исчерпал лимит поисков на этот час. Попробуй немного позже.'):t('Service indisponible')}
 };
 q.focus();form.requestSubmit()
}
// GIPHY and YouTube receive the visitor's address and may set cookies: nothing is asked from them before the visitor
// agrees. The choice is kept in the browser and can be withdrawn on legal.html.
const mediaAllowed=(key='vi-media')=>{try{return localStorage.getItem(key)==='1'}catch{return false}};
const mediaText=()=>words('Afficher les GIF et vidéos (GIPHY, YouTube)','Show GIFs and videos (GIPHY, YouTube)','GIFs und Videos anzeigen (GIPHY, YouTube)','Mostrar GIF y vídeos (GIPHY, YouTube)','Mostra GIF e video (GIPHY, YouTube)','Показать GIF и видео (GIPHY, YouTube)');
// Spotify has a consent of its own: the first one named two sites only.
function allowMedia(then,key='vi-media',site=''){
 if(mediaAllowed(key))return then();
 const more=link(words('En savoir plus','Learn more','Mehr erfahren','Más información','Scopri di più','Подробнее'),'/legal.html');more.target='_blank';
 show(site?words('Afficher le lecteur ','Show the player of ','Player anzeigen: ','Mostrar el reproductor de ','Mostra il lettore di ','Показать плеер ')+site:mediaText(),el('p',words('Ces sites recevront ton adresse IP et peuvent déposer des cookies. Ton choix est gardé sur cet appareil. Tu peux changer d’avis dans « Mentions légales et confidentialité ».','These sites will receive your IP address and may set cookies. Your choice is kept on this device. You can change your mind in "Legal notice and privacy".','Diese Websites erhalten deine IP-Adresse und können Cookies setzen. Deine Wahl bleibt auf diesem Gerät. Du kannst sie unter „Impressum und Datenschutz“ ändern.','Estos sitios recibirán tu dirección IP y pueden instalar cookies. Tu elección se guarda en este dispositivo. Puedes cambiarla en «Aviso legal y privacidad».','Questi siti riceveranno il tuo indirizzo IP e possono installare cookie. La scelta resta su questo dispositivo. Puoi cambiarla in «Note legali e privacy».','Эти сайты получат твой IP-адрес и могут установить cookie. Выбор хранится на этом устройстве. Изменить его можно на странице «Правовая информация и конфиденциальность».')),
  button(words('Accepter','Accept','Akzeptieren','Aceptar','Accetta','Принять'),()=>{try{localStorage.setItem(key,'1')}catch{}$('modal').close();then();if(!site)for(const b of document.querySelectorAll('.gif-post'))lazyGif.observe(b);for(const i of document.querySelectorAll('.youtube-card img[data-src]'))i.src=i.dataset.src},'media-yes'),
  button(words('Refuser','Refuse','Ablehnen','Rechazar','Rifiuta','Отклонить'),()=>$('modal').close(),'media-no'),more)
}
const lazyGif=new IntersectionObserver(entries=>{
 for(const {isIntersecting,target} of entries)if(isIntersecting){
   lazyGif.unobserve(target);if(!mediaAllowed())continue;
   const id=target.dataset.gif,img=new Image();
   // The credit stands in the GIF chooser and the legal notice (29/12/2026, the user): the picture alone here.
   img.title='GIPHY';img.className='attachment';img.alt='GIF';
   img.onerror=()=>target.classList.remove('gif-wait');
   img.onload=()=>{
     target.classList.remove('gif-wait');
     if(!target.isConnected)return;
     const list=target.closest('#feed,#dmThread'),low=list&&list.scrollHeight-list.scrollTop-list.clientHeight<95;
     target.replaceChildren(img,...state.user?[favStar(id)]:[]);if(low)list.scrollTop=list.scrollHeight
   };
   img.src='https://media.giphy.com/media/'+id+'/200.gif';
 }
});
// The communities' own emojis and stickers. Written :name: and kept in a message as [e:key:name] or [s:key:name]: whoever reads it
// sees the picture, wherever it comes from.
const smilePattern=/\[([es]):([a-f0-9]{16}):(\w{2,24})\]/g,smileUrl=key=>mediaBase+'smile?key='+key,dmQuote=/^\[re:(\d{1,12}):(\d{1,12}):([^\]]{0,160})\]/,dmFile=/^\[file:([a-f0-9]{48}):([\w-]{43}):([\w-]{16}):(\d{1,9}):([a-z]{0,5}):([\w-]{1,400})\]/,fileName=code=>{try{return new TextDecoder().decode(raw(code)).replace(/[\x00-\x1f<>:"/\\|?*\u202a-\u202e\u2066-\u2069]/g,'_').slice(0,120)||'fichier'}catch{return 'fichier'}},plainSmiles=text=>text.replace(dmQuote,'').replace(dmFile,(...m)=>'📎 '+fileName(m[6])).replace(smilePattern,':$3:');
function smileImage(key,name,cls='emote'){
 const img=new Image();img.className=cls;img.alt=img.title=':'+name+':';img.loading='lazy';img.draggable=false;
 // Deleted since: its name stays.
 img.onerror=()=>img.replaceWith(':'+name+':');img.src=smileUrl(key);return img
}
// An emoji on a button or beside a number: Unicode's, or a community's.
function smileNode(value){smilePattern.lastIndex=0;const m=smilePattern.exec(value);smilePattern.lastIndex=0;return m?smileImage(m[2],m[3]):document.createTextNode(value)}
// Mine, those of the community on the page first.
const mySmiles=sticker=>[...(state?.clubs||[])].sort((a,b)=>Number(b.id===place)-Number(a.id===place)).flatMap(c=>(c.emojis||[]).filter(e=>e.sticker===sticker).map(e=>({...e,club:c})));
const smilePicked=new Map();   // the one chosen in the list, when two communities have the same name
function sendSmiles(text){
 const known=new Map();for(const e of mySmiles(false).reverse())known.set(e.name.toLowerCase(),e);
 if(!known.size)return text;
 return text.split(/(`{3}[\s\S]*?`{3}|`[^`]*`)/).map((part,i)=>i%2?part:part.replace(/:(\w{2,24}):/g,(raw,name)=>{const e=known.get(name.toLowerCase());return e?'[e:'+(smilePicked.get(e.name)||e.key)+':'+e.name+']':raw})).join('')
}
const smileWords={stickers:()=>words('Stickers','Stickers','Sticker','Stickers','Sticker','Стикеры'),none:()=>words('Aucun sticker pour l’instant. Une communauté ajoute les siens dans Gérer, Emojis et stickers.','No stickers yet. A community adds its own in Manage, Emojis and stickers.','Noch keine Sticker. Eine Community fügt ihre in Verwalten, Emojis und Sticker hinzu.','Aún no hay stickers. Una comunidad añade los suyos en Gestionar, Emojis y stickers.','Ancora nessuno sticker. Una community aggiunge i suoi in Gestisci, Emoji e sticker.','Стикеров пока нет. Сообщество добавляет свои в «Управление», «Эмодзи и стикеры».')};
function stickerPicker(send){
 const page=el('div','','sticker-page');
 for(const c of [...new Set(mySmiles(true).map(e=>e.club))]){
   const grid=el('div','','sticker-grid');
   for(const e of c.emojis.filter(x=>x.sticker)){const b=button('',()=>{$('modal').close();return send('[s:'+e.key+':'+e.name+']')});b.title=':'+e.name+':';b.setAttribute('aria-label',e.name);b.append(smileImage(e.key,e.name,''));grid.append(b)}
   page.append(el('h4',c.name),grid)
 }
 if(!page.firstChild)page.append(el('p',smileWords.none()));show(smileWords.stickers(),page)
}
async function sendSticker(text){
 if(input.disabled||$('compose').hidden)return;
 const target=room,thread=topic;
 const reply=answering?.id;answer(null);celebrate((await api('post',{room,text,topic:topic||null,...reply?{reply}:{},...(forumRoom()&&!topic?{title:'Sticker'}:{})})).won);
 if(room===target&&topic===thread)await refresh(false,true)
}
function messageText(parent,text){
 let start=0;const alone=!parent.childNodes.length&&!text.replace(smilePattern,'').trim()&&(text.match(smilePattern)||[]).length<=6;
 for(const m of text.matchAll(/\[gif:([A-Za-z0-9]{1,60})\]|\[([es]):([a-f0-9]{16}):(\w{2,24})\]/g)){
   mentionText(parent,text.slice(start,m.index));start=m.index+m[0].length;
   if(m[2]){parent.append(smileImage(m[3],m[4],m[2]==='s'?'sticker':alone?'emote jumbo':'emote'));continue}
   const box=el('span','','gif-post'),link=el('a','GIF');link.href='https://giphy.com/gifs/'+m[1];link.target='_blank';link.rel='noopener noreferrer';box.dataset.gif=m[1];
   if(state.giphy&&!mediaAllowed())box.append(button(mediaText(),()=>allowMedia(()=>{}),'ask-media'));
   box.append(link);parent.append(box);if(state.giphy){if(mediaAllowed())box.classList.add('gif-wait');lazyGif.observe(box)}
 }
 mentionText(parent,text.slice(start))
}
// The video that plays: a small window at the top right, above every page, until it is closed (31/12/2026, the user).
// It never moves in the page: a frame that is moved starts again.
let watched='';
const marksWatched=()=>{for(const c of document.querySelectorAll('.youtube-card'))c.classList.toggle('on',c.dataset.video===watched)};
// "what": its key, the site's name, the address of the player, and the player's height where it is not a picture.
function watch({key,name,src,tall}){
 let box=$('watching');
 if(!box){
   box=el('section');box.id='watching';
   const bar=el('div','','watch-bar'),big=ico(words('Agrandir ou réduire','Larger or smaller','Größer oder kleiner','Ampliar o reducir','Ingrandisci o riduci','Больше или меньше'),'screen',()=>{box.classList.toggle('big');keep('vl-watch-big',box.classList.contains('big'));seatWatch()}),shut=button('×',()=>{box.remove();watched='';marksWatched();seatWatch()});shut.className='watch-shut';shut.title=t('Fermer');shut.setAttribute('aria-label',t('Fermer'));
   bar.append(el('i'),el('b'),big,shut);box.append(bar,el('div','','watch-face'));box.classList.toggle('big',saved('vl-watch-big',false)===true);
   // Held by its bar, it goes where one wants.
   bar.onpointerdown=e=>{
     if(e.button||e.target.closest('button'))return;const r=box.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;bar.setPointerCapture(e.pointerId);box.classList.add('held');
     bar.onpointermove=m=>{box.moved=[m.clientX-dx,m.clientY-dy];seatWatch()};
     bar.onpointerup=bar.onpointercancel=()=>{bar.onpointermove=bar.onpointerup=bar.onpointercancel=null;box.classList.remove('held')}
   };
   bar.ondblclick=e=>{if(!e.target.closest('button')){box.moved=null;seatWatch()}};
   document.body.append(box)
 }
 box.setAttribute('aria-label',name);box.querySelector('.watch-bar b').textContent=name;box.querySelector('.watch-bar i').replaceChildren(icon(tall?'music':'film'));
 const face=box.querySelector('.watch-face');box.classList.toggle('sound',!!tall);face.style.height=tall?tall+'px':'';
 const player=el('iframe');player.title=name;player.allow='autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write';
 player.referrerPolicy='strict-origin-when-cross-origin';player.allowFullscreen=true;
 player.src=src;face.replaceChildren(player);watched=key;marksWatched();seatWatch()
}
// Its place: under the menu, on the right; the column of the voice rooms makes room for it.
function seatWatch(){
 const box=$('watching'),side=$('right');side.style.paddingTop='';if(!box)return;
 const room=side.getBoundingClientRect(),there=!box.moved&&room.width>200&&!side.classList.contains('open')&&room.right<=innerWidth+1&&!document.body.classList.contains('exploring');
 box.style.width=there&&!box.classList.contains('big')?room.width+'px':'';
 const w=box.offsetWidth,h=box.offsetHeight,most=[Math.max(0,innerWidth-w),Math.max(0,innerHeight-h)];
 if(box.moved){box.style.left=Math.min(most[0],Math.max(0,box.moved[0]))+'px';box.style.top=Math.min(most[1],Math.max(0,box.moved[1]))+'px';return}
 const top=there?room.top:Math.max(12,document.querySelector('main').getBoundingClientRect().top);
 box.style.left=Math.max(0,(there?room.right:innerWidth-14)-w)+'px';box.style.top=Math.min(most[1],top)+'px';
 if(there&&w<=room.width+2&&room.height-h>200)side.style.paddingTop=h+12+'px'
}
addEventListener('resize',()=>seatWatch());
new MutationObserver(()=>seatWatch()).observe(document.body,{attributes:true,attributeFilter:['class']});
function youtubeCard(raw){
 let url;try{url=new URL(raw)}catch{return null}
 if(url.protocol!=='https:')return null;
 const host=url.hostname.replace(/^(www|m|music)\./,'');
 const parts=url.pathname.split('/');
 let id;
 if(host==='youtu.be')id=parts[1];
 else if(host==='youtube.com'||host==='youtube-nocookie.com'){
   if(parts[1]==='watch')id=url.searchParams.get('v');
   else if(['embed','shorts','live'].includes(parts[1]))id=parts[2];
 }
 if(!/^[a-zA-Z0-9_-]{11}$/.test(id||''))return null;
 const time=/^(?:(\d+)h)?(?:(\d+)m)?(\d+)s?$/.exec(url.searchParams.get('t')||url.searchParams.get('start')||'');
 const start=time?Math.min(86400,(+time[1]||0)*3600+(+time[2]||0)*60+Number(time[3])):0;
 const title=words('Lire sur cette page','Play here','Hier abspielen','Reproducir aquí','Riproduci qui','Смотреть здесь')+' · YouTube';
 const card=el('span','','youtube-card');
 card.dataset.video=id+'-'+start;
 card.classList.toggle('on',watched===card.dataset.video);
 const play=button('',()=>allowMedia(()=>watch({key:card.dataset.video,name:'YouTube',src:'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&start='+start})));
 play.setAttribute('aria-label',title);play.title=title;
 const img=new Image();img.loading='lazy';img.alt='';img.referrerPolicy='no-referrer';
 img.dataset.src='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';if(mediaAllowed())img.src=img.dataset.src;
 play.append(img,el('span','▶'));card.append(play);return card
}
// A link of Spotify: a small card, whose player opens in the same window. Nothing is asked of Spotify before the click.
const spotifyKinds={track:()=>words('Titre','Song','Titel','Canción','Brano','Трек'),album:()=>words('Album','Album','Album','Álbum','Album','Альбом'),playlist:()=>words('Playlist','Playlist','Playlist','Playlist','Playlist','Плейлист'),artist:()=>words('Artiste','Artist','Künstler','Artista','Artista','Исполнитель'),episode:()=>words('Épisode','Episode','Folge','Episodio','Episodio','Выпуск'),show:()=>words('Podcast','Podcast','Podcast','Podcast','Podcast','Подкаст')};
function spotifyCard(raw){
 const m=/^https:\/\/open\.spotify\.com\/(?:intl-[a-z]{2,5}\/)?(?:embed\/)?(track|album|playlist|artist|episode|show)\/([A-Za-z0-9]{22})(?=$|[/?#])/.exec(raw);if(!m)return null;
 const [,kind,id]=m,card=el('span','','youtube-card spotify-card'),said=el('span'),title=words('Écouter ici','Listen here','Hier anhören','Escuchar aquí','Ascolta qui','Слушать здесь');
 card.dataset.video='spotify-'+id;card.classList.toggle('on',watched===card.dataset.video);
 const play=button('',()=>allowMedia(()=>watch({key:card.dataset.video,name:'Spotify',src:'https://open.spotify.com/embed/'+kind+'/'+id,tall:['track','episode'].includes(kind)?152:352}),'vi-spotify','Spotify'));
 play.setAttribute('aria-label',title+' · Spotify');play.title=title+' · Spotify';said.append(el('b','Spotify · '+spotifyKinds[kind]()),el('small',title));play.append(icon('music'),said,el('em','▶'));card.append(play);return card
}
// An invite in a message: a card, as for somebody who comes in. A lobby that is over, or an invite no longer valid, says so (31/12/2026, the user).
const invites=new Map();
const inviteOf=link=>{try{const u=new URL(link);return /^(?:www\.)?vimp\.fr$/.test(u.hostname)||u.origin===location.origin?u.pathname.startsWith('/visocial')&&/^#invite=/.test(u.hash)&&codeFrom(u.hash)||'':''}catch{return ''}};
async function inviteLook(code){
 const kept=invites.get(code);if(kept?.until>Date.now())return kept.what;
 const what=api('club?invite='+encodeURIComponent(code)).catch(e=>e.status===404?{gone:true}:null);
 invites.set(code,{what,until:Date.now()+120000});if(await what===null)invites.delete(code);return what
}
const inviteNear=new IntersectionObserver(list=>{for(const e of list)if(e.isIntersecting){inviteNear.unobserve(e.target);e.target.look()}},{rootMargin:'200px'});
function inviteCard(code,link,lobby){
 const box=el('div','','welcome-card invite-card');box.hidden=true;
 box.look=async()=>{
   const it=await inviteLook(code);if(!it||!box.isConnected)return;
   const cover=el('div','','welcome-cover'),in_=el('div','','welcome-in'),said=el('div','','welcome-said'),brief=it.gone?lobby:it.brief;
   if(it.gone){
     box.classList.add('gone');
     said.append(el('span',brief?words('Lobby','Lobby','Lobby','Lobby','Lobby','Лобби'):w('invitation'),'welcome-hi'),el('b',brief?words('Lobby terminé','Lobby over','Lobby beendet','Lobby terminado','Lobby terminata','Лобби закрыто'):words('Invitation expirée','Invite expired','Einladung abgelaufen','Invitación caducada','Invito scaduto','Приглашение недействительно'),'invite-name'),el('p',brief?words('Ce lobby n’est plus disponible.','This lobby is no longer available.','Diese Lobby gibt es nicht mehr.','Este lobby ya no está disponible.','Questa lobby non è più disponibile.','Это лобби больше недоступно.'):words('Demande une nouvelle invitation.','Ask for a new invite.','Bitte um eine neue Einladung.','Pide una nueva invitación.','Chiedi un nuovo invito.','Попроси новое приглашение.')));
     in_.append(icon(brief?'volume':'link'),said)
   }else{
     paintPic(cover,clubPicture(it,code),'background',false);
     const mine=myClub(it.id),go=button('',()=>mine?openClub(mine):clubInvite(code),mine?'':'primary');go.textContent=w(mine?'open':'join');
     said.append(el('span',brief?words('Lobby','Lobby','Lobby','Lobby','Lobby','Лобби'):kindName(it.kind),'welcome-hi'),el('b',it.name,'invite-name'),el('small',[directoryGames[it.game]||gameGeneral(),plural(it.members),it.online?it.online+' '+w('online'):''].filter(Boolean).join(' · ')));
     in_.append(clubIcon(it,code),said,go)
   }
   box.replaceChildren(cover,in_);box.hidden=false;link.hidden=true
 };
 setTimeout(()=>inviteNear.observe(link));link.look=box.look;return box
}
function rich(parent,value,depth=0){
 if(depth>=8){parent.append(value);return}
 const pattern=/(`{3}|`)([\s\S]*?)\1|<(strong|b|i|em|u|s|del|code|pre|mark)>([\s\S]*?)<\/\3>|(\*\*|__|~~|\*)([^\n]+?)\5|<br\s*\/?>|https:\/\/[^\s<>]+/gi;
 let start=0;
 for(const m of value.matchAll(pattern)){
   messageText(parent,value.slice(start,m.index));start=m.index+m[0].length;
   if(/^https:/i.test(m[0])){
     const link=el('a',m[0]);link.href=m[0];link.target='_blank';link.rel='noopener noreferrer';parent.append(link);
     const card=youtubeCard(m[0])||spotifyCard(m[0]);if(card)parent.append(card);
     const code=inviteOf(m[0]);if(code)parent.append(inviteCard(code,link,/lobby|лобби/i.test(value)));
   }else if(/^<br/i.test(m[0]))parent.append(el('br'));
   else{
     const tag=m[1]?(m[1].length===3?'pre':'code'):m[3]?.toLowerCase()||{'**':'strong','*':'em','__':'u','~~':'s'}[m[5]];
     const child=el(tag),text=m[2]??m[4]??m[6];
     if(tag==='pre'||tag==='code')child.textContent=text;else rich(child,text,depth+1);
     parent.append(child)
   }
 }
 messageText(parent,value.slice(start))
}
function person(name,info=''){
 const item=el('div','','person'),title=button('',()=>profile(name),'person-name');title.textContent=name+' '+info;paint(title,name);if(name===state.user?.name)title.classList.add('me');
 const feeling=mood(state.looks?.[name]);if(feeling){title.append(el('small',feeling,'mood'));title.title=feeling}
 item.append(avatar(name),title,nameBits(name));return item
}
// The small banner a person chose, behind their name in the list of the members. A film moves under the mouse only.
function rowBar(row,name,bar=state.looks?.[name]?.bar,node){
 row.querySelector('.row-bar')?.remove();row.classList.toggle('barred',!!(bar||node));if(!bar&&!node)return row;
 const box=el('span','','row-bar'),pic=node||(typeof bar==='number'?coverNode(picFile(coverPictures[bar-1]||coverPictures[0])):bannerImage(name,bar==='film'));
 if(pic.play){row.onmouseenter=()=>calmPlay(pic);row.onmouseleave=()=>pic.pause()}else pic.loading='lazy';
 box.append(pic);row.prepend(box);return row
}
const peopleShown=new Map();
// The points beside each name of the member list, asked together and kept two minutes. Who hides them has none here.
const listScores=new Map();let scoresWait=0;
function listPoints(){
 const rows=[...document.querySelectorAll('#online .person')],put=()=>{for(const row of document.querySelectorAll('#online .person')){const name=row.querySelector('[data-avatar]')?.dataset.avatar,n=listScores.get(name)?.n;let b=row.querySelector('.row-points');if(!n){b?.remove();continue}if(!b){b=button('',()=>trophies(name),'row-points');row.append(b)}const s=n.toLocaleString(locale)+' VP';if(b.textContent!==s){b.textContent=s;b.title=s+' · '+trophyTitle();b.setAttribute('aria-label',name+' · '+s)}}};
 put();clearTimeout(scoresWait);
 const need=rows.map(r=>r.querySelector('[data-avatar]')?.dataset.avatar).filter(n=>n&&!(listScores.get(n)?.until>Date.now()));if(!need.length)return;
 scoresWait=setTimeout(async()=>{for(let i=0;i<need.length&&i<240;i+=60){const part=need.slice(i,i+60);let got;try{got=await api('scores?'+part.map(n=>'name='+encodeURIComponent(n)).join('&'))}catch{return}for(const n of part)listScores.set(n,{n:got[n],until:Date.now()+120000})}put()},300)
}
function directory(){
 const list=$('online'),online=new Set(state.online),club=myClub(place),all=club?[...clubData.get(place)?.members||[]]:homePeople();
 const known=new Set((club?all:state.members||[]).map(m=>m.name));
 if(!club)for(const name of online)if(!known.has(name))all.push({name,role:'member'});
 $('counter').textContent=all.filter(m=>online.has(m.name)).length;
 // How many have an account in all, beside those here now. (The site's own list: every account that is not banned.)
 if(!club&&state.members?.length){const h=document.querySelector('#people>h2');let n=h.querySelector('small');if(!n)h.append(n=el('small'));n.textContent=plural(state.members.length)+' · '+online.size+' '+w('online')}else document.querySelector('#people>h2>small')?.remove();
 // One line each: those who are here by role, then everybody else under "Offline", all of it open.
 const offset=list.scrollTop,shut=new Map([...list.querySelectorAll('details')].map(g=>[g.dataset.role,!g.open]));
 list.replaceChildren();
 const byName=(a,b)=>a.name.localeCompare(b.name,locale);
 const group=(role,title,people,closed)=>{
   if(!people.length)return;
   const box=el('details','','member-group'),head=el('summary',title+' · '+people.length),lines=el('div','','people');
   box.open=!(shut.get(role)??closed);box.dataset.role=role;if(club&&clubRoleOf(role))head.style.color=readable(clubRoleOf(role).color);
   const most=peopleShown.get(role)||60;box.append(head,lines);
   const fill=()=>{
     if(lines.childElementCount||!box.open)return;
     for(const {name} of people.slice(0,most)){
       const row=rowBar(person(name),name),off=!online.has(name);
       row.classList.toggle('offline',off);
       if(!off){const pic=row.querySelector('.avatar'),face=el('span','','face');face.dataset.here=hereOf(name);pic.replaceWith(face);face.append(pic)}
       row.title=name+' · '+(off?words('Hors ligne','Offline','Offline','Sin conexión','Offline','Не в сети'):playsNow(name)||hereWord(hereOf(name)));
       if(!off&&playsNow(name))row.classList.add('plays');
       lines.append(row)
     }
     if(people.length>most)box.append(button('+ '+(people.length-most),()=>{peopleShown.set(role,most+120);directory()},'more-people'))
   };
   fill();box.ontoggle=()=>{fill();if(box.open)listPoints()};list.append(box)
 };
 const roles=club?['owner',...club.roles.map(x=>x.id),'member']:[...new Set(['admin','moderator','developer',...Object.keys(state.titles).filter(k=>k!=='member'),'member'])];
 for(const role of roles)group(role,roleTitle(role),all.filter(m=>m.role===role&&online.has(m.name)).sort(byName),false);
 group('@off',words('Hors ligne','Offline','Offline','Sin conexión','Offline','Не в сети'),all.filter(m=>roles.includes(m.role)&&!online.has(m.name)).sort(byName),false);
 listPoints();
 list.scrollTop=offset;
 if(!all.length)list.append(el('p',t('Aucun membre connecté')))
}
let topic=0,forumLimit=60;
const forumRooms=['servers','mods','story-mods','clips'],isForum=id=>forumRooms.includes(id)||!!clubRoom(id)?.forum,forumRoom=()=>isForum(room);
// A channel of a community, with its own look: emoji, colour, line under the name, wait between two messages, forum.
const clubRoom=id=>{const c=clubIn(id);return c?myClub(c)?.rooms.find(r=>r.id===id):undefined};
// The forums of the communities show their topics as tiles.
const tiles=()=>!!clubRoom(room)?.forum&&!topic;
let tilesDrawn='',tilesBy='new',tilesFor='';
const fw=k=>({topic:words('Nouveau sujet','New topic','Neues Thema','Nuevo tema','Nuovo argomento','Новая тема'),title:words('Titre','Title','Titel','Título','Titolo','Заголовок'),say:words('De quoi veux-tu parler ?','What do you want to talk about?','Worüber willst du reden?','¿De qué quieres hablar?','Di cosa vuoi parlare?','О чём хочешь поговорить?'),picture:words('Ajouter une image','Add a picture','Bild hinzufügen','Añadir una imagen','Aggiungi un’immagine','Добавить картинку'),find:words('Chercher un sujet','Search topics','Themen suchen','Buscar un tema','Cerca un argomento','Искать тему'),new:words('Activité','Activity','Aktivität','Actividad','Attività','Активность'),date:words('Plus récents','Newest','Neueste','Más recientes','Più recenti','Новые'),top:words('Plus de réponses','Most replies','Meiste Antworten','Más respuestas','Più risposte','Больше ответов'),none:words('Aucun sujet pour l’instant. Lance le premier !','No topic yet. Start the first one!','Noch kein Thema. Fang das erste an!','Aún no hay temas. ¡Abre el primero!','Ancora nessun argomento. Apri il primo!','Тем пока нет. Начни первую!'),publish:words('Publier','Publish','Veröffentlichen','Publicar','Pubblica','Опубликовать'),})[k];
function tileCard(m){
 const b=button('',()=>location.hash=room+'/'+m.id,'tile'),face=el('div','','tile-face'),body=el('div','','tile-body'),foot=el('div','','tile-foot'),n=m.reactions.reduce((sum,r)=>sum+r.n,0);
 b.dataset.message=m.id;const gif=/\[gif:([A-Za-z0-9]{1,60})\]/.exec(m.body);
 if(m.image==='video')face.append(filmNode(mediaBase+'image?id='+m.id));
 else if(m.image){const img=new Image();img.loading='lazy';img.alt='';img.src=mediaBase+'image?id='+m.id;face.append(img)}
 else if(gif&&state.giphy&&mediaAllowed()){const img=new Image();img.loading='lazy';img.alt='GIF';img.src='https://media.giphy.com/media/'+gif[1]+'/200.gif';face.append(img)}
 else{face.classList.add('plain');face.append(el('span',clubRoom(room)?.emoji||(m.title||'?').trim().slice(0,1).toUpperCase()))}
 const who=el('span',m.name,'tile-who');paint(who,m.name);
 const text=plainSmiles(m.body.replace(/\[gif:[^\]]*\]/g,'')).replace(/[*_`~#]+/g,'').trim();
 body.append(el('b',m.title||text.slice(0,90)));if(text&&text!==m.title)body.append(el('p',text.slice(0,220)));
 foot.append(avatar(m.name,false),who,el('small',ago(m.activity||m.ts)));
 const counts=el('span','','tile-counts');counts.append(icon('chatOn'),el('i',String(m.replies||0)));if(n){const i=el('i');i.append(smileNode(m.reactions[0].emoji),' '+n);counts.append(i)};foot.append(counts);
 const waiting=state.unread?.find(x=>x.room===room&&x.thread===m.id);if(waiting)face.append(badge(waiting.n,waiting.ping));
 b.append(face,body,foot);return b
}
const ago=ts=>{const s=(Date.now()-ts)/1000,f=new Intl.RelativeTimeFormat(document.documentElement.lang,{numeric:'auto',style:'short'});return s<60?f.format(0,'minute'):s<3600?f.format(-Math.floor(s/60),'minute'):s<86400?f.format(-Math.floor(s/3600),'hour'):s<2592000?f.format(-Math.floor(s/86400),'day'):new Date(ts).toLocaleDateString(document.documentElement.lang)};
function drawTiles(cards,force){
 const box=$('posts'),now=JSON.stringify([room,locale,tilesBy,tilesFor,cards,state.unread?.filter(x=>x.room===room),mediaAllowed(),clubRoom(room)]);
 if(!force&&now===tilesDrawn&&box.firstElementChild?.classList.contains('forum-page'))return;
 const page=el('div','','forum-page'),bar=el('div','','forum-tools'),find=el('input'),sort=el('div','','choices'),grid=el('div','','tiles'),had=document.activeElement?.classList.contains('forum-find')?document.activeElement.selectionStart:-1;
 tilesDrawn=now;find.type='search';find.className='forum-find';find.placeholder=fw('find');find.setAttribute('aria-label',fw('find'));find.value=tilesFor;
 const fill=()=>{const q=tilesFor.trim().toLowerCase(),list=cards.filter(m=>!q||(m.title+' '+m.body+' '+m.name).toLowerCase().includes(q)).sort((a,b)=>tilesBy==='date'?b.id-a.id:tilesBy==='top'?b.replies-a.replies||b.id-a.id:b.activity-a.activity||b.id-a.id);
  grid.replaceChildren(...list.map(tileCard));if(!list.length)grid.append(el('p',cards.length?t('Aucun résultat'):fw('none'),'club-empty'))};
 find.oninput=()=>{tilesFor=find.value;fill()};
 for(const key of ['new','date','top']){const b=button(fw(key),()=>{tilesBy=key;for(const o of sort.children)o.setAttribute('aria-pressed',String(o===b));fill()});b.setAttribute('aria-pressed',String(tilesBy===key));sort.append(b)}
 if(state.user&&!state.locked.includes(room)&&mayIn('topic')){const add=button('',newTopic,'primary');add.append(icon('plus'),fw('topic'));bar.append(add)}
 bar.append(find,sort);fill();page.append(bar,grid);box.replaceChildren(page);postNodes.clear();if(had>=0){find.focus();find.setSelectionRange(had,had)}
}
function newTopic(){
 const target=room,f=el('form','','club-share new-topic'),title=el('input'),text=el('textarea'),pic=el('div','','topic-pic'),go=el('button',fw('publish'),'primary');let image;
 title.maxLength=90;title.required=true;title.placeholder=fw('title');title.setAttribute('aria-label',fw('title'));text.maxLength=1800;text.rows=6;text.required=true;text.placeholder=fw('say');text.setAttribute('aria-label',fw('say'));go.type='submit';
 const add=button('',()=>picker(async file=>{try{const data=await readPicture(file,5),img=new Image();img.src=URL.createObjectURL(file);image=data;text.required=false;pic.replaceChildren(img,button('×',()=>{image=undefined;text.required=true;pic.replaceChildren(add)}))}catch{badPic(5)}}));add.append(icon('plus'),fw('picture'));pic.append(add);
 f.append(title,text,pic,go);
 f.onsubmit=async e=>{e.preventDefault();go.disabled=true;try{const done=await api('post',{room:target,title:title.value.trim(),text:sendSmiles(text.value),image,topic:null});$('modal').close();celebrate(done.won);if(room===target)location.hash=target+'/'+done.id}catch(err){notify(err.message)}finally{go.disabled=false}};
 show(fw('topic'),f);title.focus()
}

function forumHeading(){
 const bar=$('forum-bar');bar.hidden=!topic;
 bar.replaceChildren(...(topic?[button('‹ '+label(room),()=>location.hash=room)]:[]))
}
// servers, mods and story-mods keep their threads in the database. Here they read as an ordinary room:
// a first message is a bubble, its answers open from the button under it.
function threadButton(m){
 const text=m.replies?m.replies+' '+(m.replies>1?words('réponses','replies','Antworten','respuestas','risposte','ответов'):words('réponse','reply','Antwort','respuesta','risposta','ответ')):words('Répondre','Reply','Antworten','Responder','Rispondi','Ответить');
 const b=button('',()=>location.hash=room+'/'+m.id,'thread');b.dataset.id=m.id;b.append(icon('chatOn'),el('span',text));flagThread(b);return b
}
function flagThread(b){
 const waiting=state.unread?.find(x=>x.room===room&&x.thread===Number(b.dataset.id)),count=waiting?.n;
 b.querySelector('.unread')?.remove();
 if(count)b.append(badge(count,waiting.ping))
}
function presence(data){
 Object.assign(state,data);drawSelf();
 directory();
 rooms();if(state.caps[room])voiceList();heldNow();
 syncPeers().catch(()=>notify('Connexion audio impossible.'));drawScreens()
}
function paintReactions(row,m,channel){
 const title=words('Réagir','React','Reagieren','Reaccionar','Reagisci','Добавить реакцию');
 row.replaceChildren();
 const toggle=async(emoji,add)=>{
   const res=await api('react',{room:channel,id:m.id,emoji,add});
   if(row.isConnected){m.reactions=res.items;paintReactions(row,m,channel)}
 };
 if(state.user&&room!=='rules'&&mayIn('react',channel)){
   const add=button('☺ +',()=>{
     return emojiPicker(title,e=>toggle(e,!m.reactions.some(r=>r.emoji===e&&r.mine)),m.reactions)
   },'add-reaction');
   add.title=title;add.setAttribute('aria-label',title);row.append(add)
 }
 for(const {emoji,n,mine} of m.reactions){
   const b=button('',()=>toggle(emoji,!mine),'reaction');b.append(smileNode(emoji),' '+n);
   b.setAttribute('aria-pressed',String(!!mine));b.disabled=!state.user;row.append(b);
   if(state.user){
     let tip,timer,watch,seq=0;
     const hide=()=>{seq++;clearTimeout(timer);watch?.disconnect();tip?.remove();tip=null;document.removeEventListener('scroll',hide,true);window.removeEventListener('resize',hide)};
     const reveal=()=>{
       hide();const turn=seq;
       timer=setTimeout(async()=>{
         try{
           const names=await api('reactionNames?'+new URLSearchParams({room:channel,id:m.id,emoji}));
           if(turn!==seq||!b.isConnected||!names.length||!b.matches(':hover,:focus-visible'))return;
           tip=el('div',names.join(', ')+(n>names.length?' +'+(n-names.length):''),'vl-who');
           tip.setAttribute('role','tooltip');document.body.append(tip);
           const rect=b.getBoundingClientRect();
           tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,rect.left+(rect.width-tip.offsetWidth)/2))+'px';
           tip.style.top=(rect.top>tip.offsetHeight+12?rect.top-tip.offsetHeight-6:rect.bottom+6)+'px';
           document.addEventListener('scroll',hide,true);window.addEventListener('resize',hide);
           watch=new MutationObserver(()=>{if(!b.isConnected||!tip?.isConnected){watch.disconnect();hide()}});
           watch.observe(document.body,{childList:true,subtree:true})
         }catch{}
       },350)
     };
     b.onmouseenter=b.onfocus=reveal;b.onmouseleave=b.onblur=b.onpointerdown=hide
   }
 }
}
// Somebody came in: their card, as one picture (banner, face, name, number). The site writes it (visocial.mjs, welcomeIn).
const hiWords=k=>({hi:words('Bienvenue','Welcome','Willkommen','Te damos la bienvenida','Benvenuto','Добро пожаловать'),nth:words('Membre n° ','Member no. ','Mitglied Nr. ','Miembro n.º ','Membro n. ','Участник № '),
 title:words('Message d’accueil','Welcome message','Willkommensnachricht','Mensaje de bienvenida','Messaggio di benvenuto','Приветствие'),
 text:words('Quand quelqu’un arrive, sa carte s’affiche dans le salon choisi : sa bannière, sa photo, son nom et son numéro de membre.','When somebody arrives, their card shows in the chosen channel: banner, picture, name and member number.','Wenn jemand dazukommt, erscheint im gewählten Kanal seine Karte: Banner, Bild, Name und Mitgliedsnummer.','Cuando llega alguien, su tarjeta aparece en el canal elegido: portada, foto, nombre y número de miembro.','Quando arriva qualcuno, la sua scheda appare nel canale scelto: copertina, foto, nome e numero di membro.','Когда кто-то приходит, в выбранном канале появляется его карточка: обложка, фото, имя и номер участника.'),
 none:words('Aucun salon : pas de message','No channel: no message','Kein Kanal: keine Nachricht','Ningún canal: sin mensaje','Nessun canale: nessun messaggio','Без канала: без сообщения'),more:words('Un mot de plus (facultatif) : lis les règles, présente-toi…','A few more words (optional): read the rules, say hello…','Noch ein Wort (optional): lies die Regeln, stell dich vor…','Unas palabras más (opcional): lee las reglas, preséntate…','Qualche parola in più (facoltativo): leggi le regole, presentati…','Ещё пара слов (необязательно): прочти правила, представься…')})[k];
function welcomeCard(name,number,where,card,text){
 const box=el('div','','welcome-card'),cover=el('div','','welcome-cover'),in_=el('div','','welcome-in'),said=el('div','','welcome-said'),who=button('',()=>profile(name),'welcome-name');
 drawCover(cover,card?.theme||0,card?.banner?bannerImage(name,card.banner==='video'):null);who.textContent=name;paint(who,name);
 said.append(el('span',hiWords('hi'),'welcome-hi'),who,el('small',hiWords('nth')+number.toLocaleString(locale)+' · '+where));
 if(text){const p=el('p');rich(p,text);said.append(p)}
 in_.append(avatar(name),said);box.append(cover,in_);return box
}
// The settings of the message, the same for a community and for the official one.
function welcomeForm(rooms,now,name,save){
 const f=el('form','','club-room-form welcome-form'),line=el('div'),pick=el('select'),text=el('input'),go=el('button',t('Enregistrer'),'primary'),view=el('div','','welcome-view');go.type='submit';
 pick.append(new Option(hiWords('none'),''),...rooms.map(([id,label])=>new Option('# '+label,id)));pick.value=now?.room||'';if(pick.selectedIndex<0)pick.value='';pick.setAttribute('aria-label',hiWords('title'));
 text.maxLength=300;text.value=now?.text||'';text.placeholder=hiWords('more');text.setAttribute('aria-label',hiWords('more'));
 const draw=async()=>{text.hidden=view.hidden=!pick.value;if(!pick.value)return;const me=state.user.name;view.card??=await api('profile?name='+encodeURIComponent(me)).then(d=>({theme:d.theme||0,banner:d.look.banner}),()=>({}));view.replaceChildren(welcomeCard(me,128,name,view.card,text.value.trim()))};
 pick.onchange=draw;text.oninput=draw;draw();line.append(pick,text);f.append(el('p',hiWords('text')),line,view,saveBar(go));
 f.onsubmit=async e=>{e.preventDefault();go.disabled=true;try{await save({room:pick.value||null,text:text.value.trim()});notify(words('Enregistré','Saved','Gespeichert','Guardado','Salvato','Сохранено'))}finally{go.disabled=false}};return f
}
function message(m){
 const post=el('article','',state.user?.id===m.uid?'post mine':'post'),body=el('div'),p=el('p');
 post.dataset.message=m.id;post.dataset.author=m.name;post.dataset.role=m.role;
 if(m.welcome){
  post.classList.add('welcome');body.append(welcomeCard(m.name,m.welcome,myClub(place)?.name||homeName(),m.card,m.body));
  const row=el('div','','reactions');row.dataset.post=m.id;paintReactions(row,m,room);body.append(row);post.append(body);
  if(moderates())post.append(ico('Supprimer','remove',async()=>{if(confirm(t('Confirmer ?'))){await api('remove',{room,id:m.id});refresh()}}));
  return post
 }
 const author=button('',()=>profile(m.name),'author');author.textContent=m.name;paint(author,m.name);if(m.name===state.user?.name)author.classList.add('me');body.append(author,nameBits(m.name));
 if(m.role!=='member'){const rank=el('small',roleTitle(m.role)),his=clubRoleOf(m.role);if(his)rank.style.color=readable(his.color);body.append(rank)}
 const sent=new Date(m.ts),full=sent.toLocaleString(document.documentElement.lang,{dateStyle:'short',timeStyle:'short'});
 const time=el('time',sent.toDateString()===new Date().toDateString()?sent.toLocaleTimeString(document.documentElement.lang,{timeStyle:'short'}):full);time.title=full;
 body.append(time);if(m.quote)body.append(quoteBox(m.quote,()=>reachMessage(m.quote.id)));if(m.title&&m.title!=='Image'&&!m.body.startsWith(m.title))body.append(el('h3',m.title));body.append(p);
 p.dataset.raw=m.body;callsAll=!!m.everyone;try{rich(p,m.body)}finally{callsAll=false}
 if(bigFaces(p,m.body))p.classList.add('faces');
 if(m.everyone)post.classList.add('to-all');
 if(m.image){
   if(m.image==='video'){const v=filmNode(mediaBase+'image?id='+m.id,true);v.className='attachment';body.append(v)}
   else{const a=button('',()=>viewPhoto(img),'vl-picture'),img=new Image();img.src=mediaBase+'image?id='+m.id;
   img.alt=tr('Image jointe','Attachment');img.loading='lazy';img.className='attachment';a.setAttribute('aria-label',img.alt);
   a.append(img);body.append(a)}
 }
 const row=el('div','','reactions');row.dataset.post=m.id;paintReactions(row,m,room);body.append(row);
 if(forumRoom()&&!topic)body.append(threadButton(m));
 post.append(avatar(m.name),body);
 const own=state.user?.id===m.uid,channel=room;
 if(state.user&&room!=='rules'&&!state.locked.includes(room)&&!(forumRoom()&&!topic))post.append(ico(mWords('reply'),'reply',()=>answer(m)));
 if(own&&room!=='rules')post.append(ico('Modifier','edit',()=>show('Modifier le message',form([['text','Message',m.body,'text',1800,m.image?0:1]],'Enregistrer',async data=>{
  await api('edit',{room:channel,id:m.id,...data,text:sendSmiles(data.text)});$('modal').close();refresh()
 }))));
 if((own||moderates())&&room!=='rules')post.append(ico('Supprimer','remove',async()=>{
   if(confirm(topic===m.id||m.replies?words('Supprimer ce sujet et toutes ses réponses ?','Delete this topic and all replies?','Thema mit allen Antworten löschen?','¿Eliminar el tema y sus respuestas?','Eliminare il tema e tutte le risposte?','Удалить тему и все ответы?'):t('Confirmer ?'))){await api('remove',{room:channel,id:m.id});refresh()}
 }));
 return post
}
let messages=[];
// The messages on the page keep their place and their pictures: a reaction or a new connection used to draw the whole list
// again, the GIFs started from nothing and the page shook. Only what changed is drawn again.
const postNodes=new Map();
function postNode(m){
 const {reactions,...rest}=m,sig=JSON.stringify([rest,room,topic,locale,new Date().toDateString(),state.user?.id,state.user?.role,moderates(),avatarVersion.get(m.name),state.looks?.[m.name]]);
 const old=postNodes.get(m.id);
 if(old?.sig===sig&&old.node.parentNode===$('posts')){
   if(JSON.stringify(old.m.reactions)!==JSON.stringify(reactions)){old.m.reactions=reactions;const row=old.node.querySelector('.reactions');if(row)paintReactions(row,old.m,room)}
   return old.node
 }
 const node=message(m);postNodes.set(m.id,{sig,node,m});return node
}
function drawPosts(){
 const box=$('posts'),nodes=messages.map(postNode),keep=new Set(nodes);
 for(const child of [...box.childNodes])if(!keep.has(child))child.remove();
 nodes.forEach((node,i)=>{if(box.childNodes[i]!==node)box.insertBefore(node,box.childNodes[i]||null)});
 if(postNodes.size>nodes.length+50){const ids=new Set(messages.map(m=>m.id));for(const id of postNodes.keys())if(!ids.has(id))postNodes.delete(id)}
}
// While a channel loads: grey lines in the shape of messages, so that it never looks empty. The channels seen before show
// their last messages at once, then the new ones.
const loadingWord=()=>words('Chargement des messages…','Loading messages…','Nachrichten werden geladen…','Cargando mensajes…','Caricamento dei messaggi…','Загрузка сообщений…');
// A turning ring in the colours of the theme: a page is on its way.
function loading(){
 const box=el('div','','loading'),ring=el('span','','loading-ring');box.setAttribute('role','status');box.append(ring,el('b',words('Chargement…','Loading…','Wird geladen…','Cargando…','Caricamento…','Загрузка…')));return box
}
// A list being read: the ring alone while it is empty, above a dimmed list otherwise. Not reached: said, with a button.
async function listOf(grid,again,ask){
 let ring=null;if(!grid.children.length)grid.append(ring=loading());else grid.classList.add('is-loading');
 try{return await ask}
 catch(e){if(ring?.isConnected){const b=button(words('Réessayer','Try again','Erneut versuchen','Reintentar','Riprova','Повторить'),()=>{grid.replaceChildren();return again()},'primary');ring.replaceChildren(el('b',e.message),b)}throw e}
 finally{grid.classList.remove('is-loading')}
}
function waiting(){
 const box=el('div','','feed-wait');box.setAttribute('role','status');box.append(el('span',loadingWord(),'feed-wait-word'));
 for(const [name,line,more] of [[96,62,0],[132,84,46],[78,38,0],[110,72,58],[90,54,0]]){
   const row=el('div','','wait-row'),lines=el('div');row.setAttribute('aria-hidden','true');
   for(const [w,cls] of [[name+'px','wait-name'],[line+'%',''],[more?more+'%':'','']])if(w){const bar=el('i','',cls);bar.style.width=w;lines.append(bar)}
   row.append(el('i','','wait-face'),lines);box.append(row)
 }
 return box
}
const keptFeeds=new Map(),feedKey=()=>room+'/'+topic;
function keepFeed(){if(!messages.length)return;const key=feedKey();keptFeeds.delete(key);keptFeeds.set(key,messages.slice(-60));if(keptFeeds.size>30)keptFeeds.delete(keptFeeds.keys().next().value)}
function feedFailed(){
 const again=button(words('Réessayer','Try again','Erneut versuchen','Reintentar','Riprova','Повторить'),()=>{$('posts').replaceChildren(waiting());refresh(false,true)});
 const box=el('div','','feed-failed');box.append(el('p',words('Les messages n’ont pas pu charger.','The messages could not load.','Die Nachrichten konnten nicht geladen werden.','No se pudieron cargar los mensajes.','Impossibile caricare i messaggi.','Не удалось загрузить сообщения.')),again);$('posts').replaceChildren(box)
}
// Emojis are larger than the text around them, and a message of one to six emojis shows them large. True for such a message.
const facePattern=/(?:\p{Regional_Indicator}{2}|(?![©®™])\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?)*)/gu;
function bigFaces(node,body){
 const found=body.match(facePattern);if(!found)return false;
 const walk=document.createTreeWalker(node,NodeFilter.SHOW_TEXT),texts=[];
 while(walk.nextNode())if(!walk.currentNode.parentElement.closest('code,pre,button,.hidden-text'))texts.push(walk.currentNode);
 for(const text of texts){const parts=[];let at=0;for(const m of text.data.matchAll(facePattern)){parts.push(text.data.slice(at,m.index),el('span',m[0],'face-text'));at=m.index+m[0].length}if(parts.length)text.replaceWith(...parts,text.data.slice(at))}
 return found.length<=6&&!body.replace(facePattern,'').trim()
}
function addPost(post){
 if(messages.some(m=>m.id===post.id))return;
 const feed=$('feed'),bottom=feed.scrollHeight-feed.scrollTop-feed.clientHeight<95,box=$('posts');
 if(!messages.length)box.replaceChildren();
 messages.push(post);keepFeed();
 // Someone at the bottom of the channel keeps the last 200 on the page. "Older messages" brings the others back.
 if(bottom&&messages.length>200){messages.splice(0,messages.length-200);while(box.children.length>199)box.firstChild.remove();$('older').hidden=false}
 box.append(postNode(post));if(bottom||post.uid===state.user?.id)feed.scrollTop=feed.scrollHeight;
 markRead()
}
// The last messages of the channels opened since the page is there: shown at once, then read again. The app also has those of its last time
// (keepLast). They stay on the screen when the connection is lost.
const roomLast=new Map(),roomKey=()=>room+':'+topic,plainRoom=()=>!(forumRoom()&&!topic);
async function showLast(ticket){
 const key=roomKey(),name=carried&&!topic?keptName('messages?room='+room):'',rows=roomLast.get(key)||name&&await recall(name);
 if(!Array.isArray(rows)||!rows.length||ticket!==revision||key!==roomKey())return;
 messages=rows.slice(-60);keepFeed();drawPosts();$('older').hidden=true;const feed=$('feed');feed.scrollTop=room==='rules'?0:feed.scrollHeight
}
async function refresh(older=false,first=false){
 if(!state||!room||state.caps[room])return;
 const wait=$('posts').querySelector('.feed-wait');
 if(first&&!older&&plainRoom())showLast(revision+1).catch(()=>{});
 try{await readFeed(older,first)}catch(err){if(wait?.isConnected)feedFailed();else if(!roomLast.has(roomKey()))throw err}
}
async function readFeed(older,first){
 const ticket=++revision,feed=$('feed'),bottom=feed.scrollHeight-feed.scrollTop-feed.clientHeight<95;
 if(forumRoom()&&!topic){
   if(older)forumLimit=Math.min(3000,forumLimit+60);
   const cards=await api('messages?room='+room+'&limit='+forumLimit);
   if(ticket!==revision)return;
   if(tiles()){const top=first?0:feed.scrollTop;messages=cards;drawTiles(cards);$('older').hidden=cards.length<forumLimit||forumLimit>=3000;feed.scrollTop=top;return}
   const height=feed.scrollHeight;
   messages=cards.sort((a,b)=>a.id-b.id);drawPosts();
   keepFeed();if(!cards.length)$('posts').append(el('p',t('Commence la discussion.')));
   $('older').hidden=cards.length<forumLimit||forumLimit>=3000;
   if(older)feed.scrollTop+=feed.scrollHeight-height;else if(first||bottom)feed.scrollTop=feed.scrollHeight;
   markRead();return
 }
 const batch=await api('messages?room='+room+'&topic='+topic+(older?'&before='+messages[0].id:''));
 if(ticket!==revision)return;
 if(topic&&!batch.length&&!older){location.hash=room;return}
 const height=feed.scrollHeight;
 messages=older?[...batch,...messages]:batch;if(!older){keepFeed();roomLast.delete(roomKey());roomLast.set(roomKey(),batch.slice(-60));if(roomLast.size>40)roomLast.delete(roomLast.keys().next().value)}
 const timeline=$('posts'),playing=[...timeline.querySelectorAll('video.attachment')].find(v=>!v.paused);
 if(!older&&playing&&timeline.lastElementChild?.dataset.message&&messages.length>1){
   const current=Array.from(timeline.children);
   if(current.length<messages.length&&current.every((node,i)=>node.dataset.message===String(messages[i].id)&&node.dataset.author===messages[i].name&&node.querySelector('p')?.dataset.raw===messages[i].body)){
     timeline.append(...messages.slice(current.length).map(postNode));
     if(bottom)feed.scrollTop=feed.scrollHeight;
     markRead();return
   }
 }
 drawPosts();
 if(!messages.length&&room!=='rules')$('posts').append(el('p',t('Commence la discussion.')));
 $('older').hidden=batch.length<60;
 if(older)feed.scrollTop+=feed.scrollHeight-height;
 else if(first&&room==='rules')feed.scrollTop=0;
 else if(first||bottom)feed.scrollTop=feed.scrollHeight;
 markRead();
}
$('older').onclick=()=>refresh(true);
const input=$('compose').querySelector('textarea');
const tools=$('tools'),preview=$('preview');
let image,version=0,previewUrl;
function resetImage(){
 version++;image=undefined;preview.hidden=true;preview.replaceChildren();
 if(previewUrl)URL.revokeObjectURL(previewUrl);
 previewUrl=null
}
async function attach(file){
 if(input.disabled||$('compose').hidden)return;
 resetImage();const seq=version;image=null;
 try{
   const film=bigOk()&&isFilm(file),heavy=film||bigOk()&&file.type==='image/gif'&&file.size>5242880,bytes=heavy?null:await readPicture(file,5);if(seq!==version)return;
   const view=film?filmNode(previewUrl=URL.createObjectURL(file)):new Image(),name=el('span',file.name);if(!film)view.src=previewUrl=URL.createObjectURL(file);
   preview.append(view,name,button('×',resetImage));preview.hidden=false;
   if(!heavy){image=bytes;return}
   const sent=await sendBig(file,()=>seq===version,t=>name.textContent=t+' · '+file.name);if(seq!==version)return;
   name.textContent=file.name+' · '+sizeText(file.size);image=sent
 }catch(e){if(seq===version){resetImage();bigOk()&&(isFilm(file)||file.type==='image/gif')?badBig(e):badPic(5)}}
}
function wrap(left,right=''){
 if(input.disabled)return;
 const start=input.selectionStart,end=input.selectionEnd;
 if(input.value.length+left.length+right.length>input.maxLength)return;
 input.setRangeText(left+input.value.slice(start,end)+right,start,end,'end');
 input.focus();input.setSelectionRange(start+left.length,end+left.length);input.oninput()
}
function tool(label,title,fn){
 const b=button(label,fn);b.title=t(title);b.setAttribute('aria-label',t(title));tools.append(b)
}
let toolsFor=0;
function buildTools(){
 tools.replaceChildren();
tool('＋',bigOk()?words('Joindre une image ou une vidéo','Attach a picture or a video','Bild oder Video anhängen','Adjuntar una imagen o un vídeo','Allega un’immagine o un video','Прикрепить картинку или видео')+' · '+heavyNote():tr('Joindre une image','Attach image')+' · 5 MB',()=>bigPicker(attach));
tool('GIF','GIPHY',()=>allowMedia(gifPicker));
tool('🙂','Emoji',()=>emojiPicker('Emoji',(e,own)=>{if(own)smilePicked.set(own.name,own.key);wrap(own?':'+own.name+': ':e)}));
if((state?.clubs||[]).some(c=>c.emojis?.some(e=>e.sticker))){tool('',smileWords.stickers(),()=>stickerPicker(sendSticker));tools.lastChild.append(icon('sticker'))}
for(const [label,title,mark] of [['B',tr('Gras','Bold'),'**'],['I',tr('Italique','Italic'),'*'],['U',tr('Souligné','Underline'),'__'],['S',tr('Barré','Strikethrough'),'~~'],['</>','Code','`'],['{ }',tr('Bloc de code','Code block'),'```']])
 tool(label,title,()=>wrap(mark,mark));
tool('HTML','HTML',()=>{
 const box=el('div','','emoji-grid');
 for(const tag of ['strong','em','u','s','code','pre','mark','br'])box.append(button(tag,()=>{$('modal').close();wrap('<'+tag+'>',tag==='br'?'':'</'+tag+'>')}));
 show('HTML',el('p',tr('Balises autorisées sans attributs. Pour montrer le code, utilise { }.','Allowed tags without attributes. Use { } to show source code.')),box)
});
}
buildTools();
input.onpaste=e=>{const f=e.clipboardData.files[0];if(f){e.preventDefault();attach(f)}};
$('compose').ondragover=e=>e.preventDefault();
$('compose').ondrop=e=>{e.preventDefault();if(e.dataTransfer.files[0])attach(e.dataTransfer.files[0])};
input.onkeydown=e=>{
 if(!$('suggestions').hidden){
   if(e.key==='Escape'){$('suggestions').hidden=true;e.preventDefault();return}
   if(e.key==='Tab'){$('suggestions').firstChild.click();e.preventDefault();return}
 }
 if(e.ctrlKey||e.metaKey){
   const mark={b:'**',i:'*',u:'__'}[e.key.toLowerCase()];
   if(mark){e.preventDefault();wrap(mark,mark)}
 }
 if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('compose').requestSubmit()}
};
input.oninput=()=>{suggest();if(!input.clientWidth)return;input.style.height='0px';input.style.height=(input.scrollHeight+1)+'px'};
// Answering a message: it is quoted above the answer, and its author is told as if they were named.
let answering=null;
const quoteText=q=>{const text=plainSmiles((q.text||'').replace(/\[gif:[^\]]*\]/g,'GIF').replace(/\[s:[^\]]*\]/g,'Sticker')).replace(/[*_`~#>]+/g,'').replace(/\s+/g,' ').trim();return (q.pic?'🖼 ':'')+(text||(q.pic?words('Image','Picture','Bild','Imagen','Immagine','Картинка'):'…'))};
function quoteBox(q,go){
 const box=button('',go,'quote');if(!q.name){box.append(icon('reply'),el('i',words('Message supprimé','Deleted message','Gelöschte Nachricht','Mensaje eliminado','Messaggio eliminato','Удалённое сообщение')));box.disabled=true;return box}
 const name=el('b',q.name);paint(name,q.name);box.append(icon('reply'),avatar(q.name,false),name,el('span',quoteText(q)));return box
}
function answer(m){
 answering=m?{id:m.id,room,topic}:null;$('answer')?.remove();if(!m)return;
 const bar=el('div','','answer-bar');bar.id='answer';bar.append(quoteBox({name:m.name,text:m.body||m.title,pic:!!m.image},()=>reachMessage(m.id)),ico(words('Ne plus répondre','Cancel the reply','Antwort abbrechen','Cancelar la respuesta','Annulla la risposta','Отменить ответ'),'cross',()=>answer(null)));
 input.before(bar);input.focus()
}
input.addEventListener('keydown',e=>{if(e.key==='Escape'&&answering&&$('suggestions').hidden){e.preventDefault();answer(null)}});
$('compose').onsubmit=async e=>{
 e.preventDefault();if(image===null||(!input.value.trim()&&!image)||input.disabled)return;
 input.disabled=true;const target=room,thread=topic;
 try{
   const first=forumRoom()&&!topic?{title:input.value.trim().split('\n')[0].slice(0,90).trim()||'Image'}:{};
   celebrate((await api('post',{room,text:sendSmiles(input.value),image,topic:topic||null,...answering&&!first.title?{reply:answering.id}:{},...first})).won);
   if(room===target&&topic===thread){answer(null);input.value='';resetImage();input.oninput();await refresh(false,true)}
 }finally{input.disabled=false;input.focus()}
};
window.addEventListener('resize',()=>input.oninput());
const guidelines={
 fr:[
 ['Respect entre membres','Critique les idées et les builds, jamais les personnes. Insultes, harcèlement, discrimination et menaces sont interdits, même en vocal.'],
 ['Le bon salon','Utilise report-bug pour les bugs, servers pour présenter ton serveur et screenshot pour tes captures. Évite le spam, les mentions répétées et la publicité hors sujet.'],
 ['Comptes et clés','Ne partage jamais ton mot de passe, tes clés serveur ou tes liens d’activation. Masque les données personnelles dans tes captures et tes logs avant de les publier.'],
 ['Contenus et fichiers','Partage uniquement ce que tu as le droit de diffuser. Pas de fichiers du jeu, de liens piégés ni de logiciels malveillants. Signale les spoilers du mode histoire.'],
 ['Salons vocaux','Laisse chacun parler, coupe ton micro en cas de bruit et demande l’accord des participants avant tout enregistrement ou diffusion.'],
 ['Besoin d’aide ?','Pour un bug, indique la version, les étapes et le résultat attendu. Signale les abus au staff. Selon la gravité, la modération peut supprimer un message, couper le son ou le chat, expulser ou bannir.']],
 en:[
 ['Respect each other','Discuss ideas and builds without attacking people. No insults, harassment, discrimination or threats, including in voice chat.'],
 ['Choose the right channel','Use report-bug for issues, servers to showcase your server and screenshot for images. Avoid spam, repeated mentions and unrelated ads.'],
 ['Accounts and keys','Never share passwords, server keys or activation links. Remove private details from screenshots and logs before posting.'],
 ['Files and content','Only share content you have permission to distribute. No game files, malicious links or malware. Flag story spoilers.'],
 ['Voice rooms','Give others time to speak. Mute background noise and get everyone’s consent before recording or streaming.'],
 ['Need help?','For bugs, include the version, steps and expected result. Report abuse to staff. Moderators may remove posts, mute chat or voice, kick or ban depending on severity.']],
 de:[
 ['Respekt','Kritisiere Ideen und Builds, keine Personen. Beleidigungen, Belästigung, Diskriminierung und Drohungen sind auch im Sprachchat verboten.'],
 ['Passender Kanal','Nutze report-bug für Fehler, servers für deinen Server und screenshot für Bilder. Kein Spam, keine wiederholten Erwähnungen oder unpassende Werbung.'],
 ['Konten und Schlüssel','Teile niemals Passwörter, Serverschlüssel oder Aktivierungslinks. Entferne private Daten aus Bildern und Protokollen.'],
 ['Dateien und Inhalte','Teile nur Inhalte, die du verbreiten darfst. Keine Spieldateien, schädlichen Links oder Schadprogramme. Markiere Spoiler zur Story.'],
 ['Sprachkanäle','Lass andere ausreden, schalte bei Lärm dein Mikro aus und hole vor Aufnahmen oder Streams die Zustimmung aller ein.'],
 ['Hilfe','Nenne bei Fehlern Version, Schritte und erwartetes Ergebnis. Melde Missbrauch dem Team. Je nach Schwere kann es Beiträge löschen, Chat oder Mikro sperren, Mitglieder entfernen oder bannen.']],
 es:[
 ['Respeto mutuo','Critica ideas y versiones sin atacar a personas. Nada de insultos, acoso, discriminación ni amenazas, tampoco en voz.'],
 ['El canal adecuado','Usa report-bug para errores, servers para presentar tu servidor y screenshot para capturas. Evita spam, menciones repetidas y publicidad ajena.'],
 ['Cuentas y claves','Nunca compartas contraseñas, claves de servidor ni enlaces de activación. Oculta los datos privados en capturas y registros.'],
 ['Archivos y contenido','Comparte solo contenido que puedas distribuir. Nada de archivos del juego, enlaces maliciosos ni malware. Avisa si revelas la trama.'],
 ['Canales de voz','Respeta los turnos, silencia el micro si hay ruido y pide permiso a todos antes de grabar o transmitir.'],
 ['¿Necesitas ayuda?','Para errores, indica versión, pasos y resultado esperado. Informa al equipo de los abusos. Según la gravedad se podrán eliminar mensajes, silenciar chat o voz, expulsar o bloquear.']],
 it:[
 ['Rispetto reciproco','Critica idee e versioni senza attaccare le persone. Vietati insulti, molestie, discriminazioni e minacce anche in vocale.'],
 ['Il canale giusto','Usa report-bug per i bug, servers per presentare il server e screenshot per le immagini. Evita spam, menzioni ripetute e pubblicità fuori tema.'],
 ['Account e chiavi','Non condividere password, chiavi del server o link di attivazione. Nascondi i dati privati nelle immagini e nei log.'],
 ['File e contenuti','Condividi solo ciò che puoi distribuire. Vietati file del gioco, link dannosi e malware. Segnala gli spoiler della storia.'],
 ['Canali vocali','Lascia parlare gli altri, disattiva il microfono se c’è rumore e chiedi il consenso di tutti prima di registrare o trasmettere.'],
 ['Serve aiuto?','Per i bug indica versione, passaggi e risultato atteso. Segnala gli abusi allo staff. In base alla gravità può rimuovere messaggi, silenziare chat o voce, espellere o bannare.']],
 ru:[
 ['Уважайте друг друга','Обсуждайте идеи и сборки без перехода на личности. Запрещены оскорбления, травля, дискриминация и угрозы, в том числе в голосовом чате.'],
 ['Выбирайте подходящий канал','Для ошибок есть report-bug, для серверов — servers, для снимков — screenshot. Без спама, повторных упоминаний и посторонней рекламы.'],
 ['Аккаунты и ключи','Не передавайте пароли, ключи сервера и ссылки активации. Скройте личные данные на скриншотах и в логах.'],
 ['Файлы и материалы','Публикуйте только разрешённые к распространению материалы. Запрещены игровые файлы, опасные ссылки и вредоносные программы. Предупреждайте о спойлерах.'],
 ['Голосовые каналы','Не перебивайте, отключайте микрофон при шуме. Перед записью или трансляцией получите согласие всех участников.'],
 ['Нужна помощь?','Для отчёта об ошибке укажите версию, шаги и ожидаемый результат. Сообщайте о нарушениях команде. Модераторы могут удалить сообщение, ограничить чат или голос, исключить или заблокировать участника.']]
};
function drawRules(){
 const guide=$('rules-guide');
 guide.hidden=room!=='rules';
 guide.replaceChildren();
 if(!guide.hidden)guidelines[locale].forEach(([heading,body],i)=>{
   const card=el('section');card.append(el('b','0'+(i+1)+'  ·  '+heading),el('p',body));guide.append(card)
 })
}
const drafts=new Map();let draftOf='';
// Explore is the page VIceLink opens on. It also takes the place of a channel of VIceLink for who is not in it.
function awayFrom(channel,keep){
 if(state.access.includes(channel)||!channel&&fromKept)return false;
 if(channel&&inHome())return false;
 if(channel&&state.labels[channel]&&!clubIn(channel)&&keep instanceof Event)notify(w('homeOnly'));
 if(channel)history.replaceState(null,'',location.pathname+location.search+'#explore');
 return true
}
let placeLook='';
function route(keep=false){
 $('suggestions').hidden=true;lazyGif.disconnect();
 if(keep!==true)resetImage();
 if(!state)return;
 // What was being written stays with its channel.
 if(keep!==true){if(room&&draftOf){if(input.value.trim())drafts.set(draftOf,input.value);else drafts.delete(draftOf)}draftOf=''}
 const [channel,tid,...rest]=location.hash.slice(1).split('/'),was=place,toMessage=Number(/^m(\d{1,12})$/.exec(rest[0]||tid||'')?.[1])||0;
 if(channel==='web'&&webTabs&&tabs?.some(x=>x.id===Number(tid)))return webPage(Number(tid));
 if(channel==='messages')return messagesPage(/^\d{1,12}$/.test(tid)?Number(tid):0);
 // Pages of their own, before what sends somebody without the official community to Explore.
 if(channel==='library')return libraryPage(tid&&Object.hasOwn(directoryGames,tid)?tid:'',true);
 if(channel==='creations')return modsPage();
 if(channel==='play')return serversPage();
 if(channel==='ports')return portsPage();
 if(channel==='lobbies'&&state.user)return lobbiesPage();
 if(channel==='map'&&state.user)return keep===true&&exploring==='map'?rooms():mapPage(Number(tid)||0);
 if(channel==='explore'||awayFrom(channel,keep))return explorePage();
 if(channel==='clips'&&state.access.includes('clips'))return /^\d+$/.test(tid)?clipPage(Number(tid)):clipsPage();
 leaveExplore();
 room=state.access.includes(channel)?channel:state.access.includes('general')?'general':state.access[0];
 place=clubIn(room);lastRoom.set(place,room);
 if(place&&(place!==was||!clubData.has(place)))loadClub(place);
 if(place!==was)directory();
 const look=JSON.stringify([place,(place?myClub(place):state.homeCard)?.theme]);if(look!==placeLook){placeLook=look;applyLook()}
 topic=forumRoom()&&/^\d+$/.test(tid)?Number(tid):0;forumLimit=60;forumHeading();drawRules();
 if(!room){revision++;$('posts').replaceChildren();$('compose').hidden=true;$('action').hidden=false;$('action').textContent=t('Connexion');$('action').onclick=()=>auth();rooms();return}
 if(answering&&(answering.room!==room||answering.topic!==topic))answer(null);
 revision++;messages=[];if(keep!==true){draftOf=room+(topic?'/'+topic:'');input.value=drafts.get(draftOf)||''}
 const vocal=state.caps[room],readOnly=state.locked.includes(room);
 const own=clubRoom(room);
 $('topic').replaceChildren(own?.emoji?el('span',own.emoji,'room-emoji'):icon(vocal?'volume':own?.forum?'chatOn':'hash'),label(room));$('topic').style.color=own?.color?readable(own.color):'';
 const kept=!state.caps[room]&&!tiles()&&keptFeeds.get(feedKey());messages=kept?[...kept]:[];
 $('posts').replaceChildren(...(state.caps[room]?[]:kept?kept.map(message):[waiting()]));$('older').hidden=true;if(kept)$('feed').scrollTop=$('feed').scrollHeight;
 $('intro').querySelector('h1').textContent=label(room);
 barPicture();
 const club=myClub(place);
 $('subtitle').textContent=club&&own?.about?own.about:club&&!vocal?club.about||club.name:t(vocal?'Le vocal utilise le micro et une connexion directe entre participants.':room==='rules'?'Respecte les autres. Aucun spam, harcèlement ou partage de données privées.':room==='general'?'Échange avec les joueurs et les créateurs de VIceLink.':state.restricted.includes(room)?'Réservé aux membres autorisés':'Messages publics. Ne partage jamais de clé.');
 const links=$('shortcuts');links.replaceChildren();
 if(room==='servers'){const b=button(guideTitle(),hostGuidePanel);b.prepend(icon('server'));links.append(b)}
 const dest={download:'/site#download',devblog:'/site#wiki/devblog','can-you-run-it':'/site#bench',servers:'/site#servers',rules:'#rules','report-bug':'#report-bug'};
 for(const id of dest[room]?.[0]==='/'?[room]:[]){
  const a=el('a');a.href=dest[id];a.append(el('span',words('Ouvrir la page','Open the page','Seite öffnen','Abrir la página','Apri la pagina','Открыть страницу')+' ↗'));links.append(a)
 }
 links.append(ico('Copier le lien','link',async()=>{await navigator.clipboard.writeText(location.origin+'/visocial#'+room+(topic?'/'+topic:''));notify('Lien copié')}));
 if(canPaint(room))links.append(paintButton(room,label(room),bandPicture(room)));
 const staticView=room==='rules'||tiles();
 $('compose').hidden=staticView||!state.user||!!vocal||readOnly;
 if(!$('compose').hidden)input.oninput();
 input.placeholder=t('Écrire dans')+' #'+label(room);
 const action=$('action');action.hidden=!$('compose').hidden;action.disabled=false;
 if(!state.user){action.textContent=t('Rejoindre VIceLink');action.onclick=()=>auth(true)}
 else if(vocal)voiceList();
 else if(readOnly){action.textContent=t('Lecture seule');action.disabled=true}
 if(staticView&&(state.user||room==='rules'))action.hidden=true;
 $('chat').classList.toggle('as-tiles',tiles());
 drawScreens();rooms();if(!vocal){const read=refresh(false,true);if(toMessage&&keep!==true)read.then(()=>reachMessage(toMessage)).catch(()=>{})}
}
// #hosts and #guide open their window over the current channel.
function openAddress(){
 const target=location.hash,invite=/^#invite=/.test(target)&&codeFrom(target);
 if(invite||/^#invite=/.test(target)){
   history.replaceState(null,'',location.pathname+(exploring?exploring==='library'?location.hash:exploring==='mods'?'#creations':exploring==='clips'?'#clips'+(clipOpen?'/'+clipOpen:''):exploring==='lobbies'?'#lobbies':exploring==='play'?'#play':exploring==='ports'?'#ports':exploring==='map'?'#map':exploring==='messages'?'#messages':exploring==='web'?'#'+tabAddress(tabs[tabOn]):'#explore':room?'#'+room:''));
   if(invite)clubInvite(invite);else notify(w('badInvite'));
   return true
 }
 if(target!=='#hosts'&&target!=='#guide')return false;
 history.replaceState(null,'',location.pathname+(room?'#'+room:''));
 if(target==='#guide')hostGuidePanel();else hosts();
 return true
}
window.addEventListener('hashchange',e=>{if(!openAddress())route(e)});
let stream,joined,ice=[],silent=false,joining=false;
const peers=new Map(),pending=[];
let audioMeter,tick,roomPeers=new Set();
function chime(notes,volume=.055){
 const ctx=audioMeter?.state==='running'?audioMeter:alertAudio;
 if(!alertsEnabled||!ctx||ctx.state!=='running')return;
 const start=ctx.currentTime+.015;
 for(const [hz,delay] of notes){
   const tone=ctx.createOscillator(),gain=ctx.createGain(),at=start+delay;
   tone.frequency.value=hz;
   gain.gain.setValueAtTime(0,at);
   gain.gain.linearRampToValueAtTime(volume,at+.009);
   gain.gain.exponentialRampToValueAtTime(.0001,at+.17);
   tone.connect(gain).connect(ctx.destination);
   tone.start(at);tone.stop(at+.18);
   tone.onended=()=>{tone.disconnect();gain.disconnect()}
 }
}
const joinChime=()=>{if(!silent)chime([[660,0],[880,.085]])};
const leaveChime=()=>{if(!silent)chime([[620,0],[440,.095]])};   // the same two notes, going down
const muteChime=on=>chime(on?[[520,0],[700,.06]]:[[520,0],[350,.06]],.04);
function refreshSound(){
 const blocked=[...peers.values()].some(p=>p.blocked)||audioMeter?.state==='suspended';
 $('sound').replaceChildren(icon(silent||blocked?'off':'volume'),blocked&&!silent?t('Activer le son'):t('Son'))
}
async function playVoice(p){
 try{await p.audio.play();p.blocked=false}
 catch(e){if(e.name==='NotAllowedError'){p.blocked=true;notify('Activer le son')}}
 if(joined)refreshSound()
}
function voiceStatus(){
 if(!joined)return;
 const list=[...peers.values()];
 const failed=list.some(p=>p.failed);
 const connecting=list.some(p=>p.pc.connectionState!=='connected');
 const relay=ice.some(i=>[i.urls].flat().some(u=>/^turns?:/.test(u)));
 const hint=failed?(relay?tr('Audio inaccessible','Audio unreachable'):tr('Audio inaccessible · relais TURN absent','Audio unreachable · no TURN relay')):connecting?tr('Connexion audio…','Connecting audio…'):'';
 $('voiceName').textContent=label(joined)+(hint?' · '+hint:'');
 $('voiceName').title=hint
}
const sensors=new Map();
const prefs={mic:localStorage.getItem('vi-mic')||'',output:localStorage.getItem('vi-output')||'',level:Number(localStorage.getItem('vi-level')??-55),noise:localStorage.getItem('vi-noise')!=='off',volume:Math.min(1,Math.max(0,Number(localStorage.getItem('vi-volume')??1)))};
let rawMic,rawSource,gate,denoiser,cleanMic,noiseWasm;
function captureMic(deviceId){
 return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:!prefs.noise,...(deviceId?{deviceId:{exact:deviceId}}:{})},video:false})
}
// RNNoise removes keyboards, fans and the street. It needs 48 kHz and WebAssembly; without them the voice passes as is.
async function noiseNode(ctx){
 if(!prefs.noise||ctx.sampleRate!==48000)return null;
 try{
   if(!noiseWasm){
     const file=await fetch('/rnnoise.wasm');if(!file.ok)throw Error();
     noiseWasm=await file.arrayBuffer()
   }
   await WebAssembly.compile(noiseWasm);
   await ctx.audioWorklet.addModule('/noise-worklet.js');
   return new AudioWorkletNode(ctx,'@sapphi-red/web-noise-suppressor/rnnoise',{channelCount:1,channelCountMode:'explicit',outputChannelCount:[1],processorOptions:{maxChannels:1,wasmBinary:noiseWasm}})
 }catch{return null}
}
function dropNoise(){rawSource?.disconnect();denoiser?.port.postMessage('destroy');denoiser?.disconnect();rawSource=denoiser=null}
async function wireMic(){
 const ctx=audioMeter,node=await noiseNode(ctx);
 if(ctx!==audioMeter||!rawMic)throw Error();
 dropNoise();denoiser=node;rawSource=ctx.createMediaStreamSource(rawMic);
 const voice=node?rawSource.connect(node):rawSource;
 voice.connect(gate);voice.connect(cleanMic)
}
// Why there is no microphone, in words that help (31/12/2026: one sentence stood for every failure).
const micWhy=e=>({NotAllowedError:words('Le micro est bloqué. Autorise-le dans Windows : Paramètres > Confidentialité > Microphone, ou à côté de l’adresse dans ton navigateur.','The microphone is blocked. Allow it in Windows: Settings > Privacy > Microphone, or beside the address in your browser.','Das Mikrofon ist blockiert. Erlaube es in Windows: Einstellungen > Datenschutz > Mikrofon, oder neben der Adresse im Browser.','El micrófono está bloqueado. Permítelo en Windows: Configuración > Privacidad > Micrófono, o junto a la dirección en tu navegador.','Il microfono è bloccato. Consentilo in Windows: Impostazioni > Privacy > Microfono, o accanto all’indirizzo nel browser.','Микрофон заблокирован. Разреши его в Windows: Параметры > Конфиденциальность > Микрофон, или рядом с адресом в браузере.'),
 NotFoundError:words('Aucun micro trouvé sur ce PC.','No microphone found on this PC.','Kein Mikrofon an diesem PC gefunden.','No se encontró ningún micrófono en este PC.','Nessun microfono trovato su questo PC.','На этом ПК микрофон не найден.'),
 NotReadableError:words('Ton micro ne répond pas : il est peut-être pris par un autre programme, ou débranché.','Your microphone does not answer: another program may be using it, or it is unplugged.','Dein Mikrofon antwortet nicht: Vielleicht nutzt es ein anderes Programm, oder es ist nicht angeschlossen.','Tu micrófono no responde: quizá lo usa otro programa o está desconectado.','Il tuo microfono non risponde: forse lo usa un altro programma, o è scollegato.','Микрофон не отвечает: возможно, его занимает другая программа или он отключён.')})[e?.name]||words('Le micro ne marche pas','The microphone does not work','Das Mikrofon funktioniert nicht','El micrófono no funciona','Il microfono non funziona','Микрофон не работает')+(e?.name&&e.name!=='Error'?' ('+e.name+')':'')+'.';
const micHear=()=>' '+words('Tu entends quand même les autres. Clique sur Micro pour réessayer.','You still hear the others. Click Microphone to try again.','Du hörst die anderen trotzdem. Klicke auf Mikrofon, um es erneut zu versuchen.','Aun así oyes a los demás. Haz clic en Micrófono para reintentar.','Senti comunque gli altri. Clicca su Microfono per riprovare.','Ты всё равно слышишь остальных. Нажми «Микрофон», чтобы попробовать снова.');
async function openMic(){
 try{return await captureMic(prefs.mic)}catch(e){
   // The one that was chosen is gone or taken: the one of Windows.
   if(!prefs.mic||e.name==='NotAllowedError')throw e;
   const other=await captureMic('');prefs.mic='';return other
 }
}
// With "listen", a call goes on without a microphone: what is wrong is given back.
async function prepareMic(listen=false){
 let wrong;
 try{if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(Error(),{name:'NotAllowedError'});rawMic=await openMic()}catch(e){if(!listen||!audioMeter)throw e;wrong=e}
 if(!audioMeter){rawMic.getTracks().forEach(x=>x.stop());throw Error()}
 await audioMeter.audioWorklet.addModule('/voice-gate.js?v=2');
 gate=new AudioWorkletNode(audioMeter,'vi-gate',{outputChannelCount:[1]});
 gate.port.postMessage(prefs.level);
 const out=audioMeter.createMediaStreamDestination();
 cleanMic=audioMeter.createMediaStreamDestination();
 gate.connect(out);if(rawMic)await wireMic();stream=out.stream;if(wrong)stream.getAudioTracks()[0].enabled=false;return wrong
}
$('audio-settings').onclick=()=>settingsPanel('voice');
function monitor(id,media){
 if(!audioMeter||!media?.getAudioTracks().length)return;
 sensors.get(id)?.source.disconnect();
 const source=audioMeter.createMediaStreamSource(media),meter=audioMeter.createAnalyser();
 meter.fftSize=2048;source.connect(meter);
 sensors.set(id,{source,meter,buffer:new Float32Array(meter.fftSize),until:0,media})
}
let lastTalk=0,idleTold=false;
function showLevels(){
 const now=performance.now();
 showScreenSound(now);measureShare(now);
 for(const [id,s] of sensors){
   const track=s.media.getAudioTracks()[0];
   const active=track?.enabled&&!track.muted&&track.readyState==='live'&&(id===peer||!state.voice.find(v=>v.id===id)?.muted);
   s.meter.getFloatTimeDomainData(s.buffer);
   let sum=0;for(const x of s.buffer)sum+=x*x;
   const db=10*Math.log10(sum/s.buffer.length||1e-10);
   if(id===peer&&$('mic-level'))$('mic-level').value=db;
   if(!active)s.until=0;
   else if(db>(id===peer?Math.max(-70,prefs.level):-58))s.until=now+260;
   const speaking=now<s.until;
   document.querySelectorAll('[data-speaker]').forEach(row=>{
     if(row.dataset.speaker!==id)return;
     row.classList.toggle('speaking',speaking);
     row.lastChild.textContent=speaking?t('Parle'):''
   });
   document.querySelectorAll('[data-seat]').forEach(seat=>{if(seat.dataset.seat===id)seat.classList.toggle('speaking',speaking)});
   if(id===peer){
     if(speaking)lastTalk=Date.now();
     const still=Date.now()-lastTalk>1800000;if(still!==idleTold){idleTold=still;api('idle',{peer,on:still}).catch(()=>{idleTold=!still})}
     $('mic').classList.toggle('speaking',speaking);tellTalk(speaking);
     $('mic').title=t(speaking?'Parle':'Micro')
   }
 }
}
function voiceMember(v){
 const row=person(v.name,v.muted?' · 🔇':'');
 row.dataset.speaker=v.id;if(v.idle)row.append(idleFace());if(v.held){const h=el('small',heldWord(),'held-word');row.append(h)}
 row.append(el('small','','speech-label'));return row
}
let display=null,sharingRequest=0;
const shareTitle=()=>display?words('Arrêter le partage','Stop sharing','Teilen beenden','Dejar de compartir','Interrompi condivisione','Остановить показ'):words('Partager mon écran','Share screen','Bildschirm teilen','Compartir pantalla','Condividi schermo','Показать экран');
// Says on each shared screen whether its sound really arrives: measured, not guessed.
const screenSound=new Map();
function hearScreen(id,media){
 const track=media.getAudioTracks()[0],old=screenSound.get(id);
 if(old?.track===track&&old)return;
 old?.source?.disconnect();screenSound.delete(id);
 if(!track||!audioMeter)return;
 const source=audioMeter.createMediaStreamSource(new MediaStream([track])),meter=audioMeter.createAnalyser();
 meter.fftSize=2048;source.connect(meter);
 screenSound.set(id,{track,source,meter,buffer:new Float32Array(2048),heard:0})
}
const soundReason={
 off:()=>words('audio pas coché au moment du partage','audio not ticked when sharing','Audio beim Teilen nicht aktiviert','audio sin marcar al compartir','audio non spuntato alla condivisione','звук не отмечен при показе'),
 voices:()=>words('ce navigateur ne sait pas retirer les voix','this browser cannot remove the voices','dieser Browser kann die Stimmen nicht entfernen','este navegador no puede quitar las voces','questo browser non può togliere le voci','этот браузер не умеет убирать голоса'),
 monitor:()=>words('écran entier : le son du navigateur est exclu','whole screen: the browser’s own sound is left out','ganzer Bildschirm: Ton des Browsers ausgeschlossen','pantalla completa: se excluye el sonido del navegador','schermo intero: audio del browser escluso','весь экран: звук браузера исключён'),
 window:()=>words('cette fenêtre ne joue aucun son','this window plays no sound','dieses Fenster gibt keinen Ton aus','esta ventana no reproduce sonido','questa finestra non riproduce audio','это окно не издаёт звука'),
 browser:()=>words('cet onglet ne joue aucun son','this tab plays no sound','dieser Tab gibt keinen Ton aus','esta pestaña no reproduce sonido','questa scheda non riproduce audio','эта вкладка не издаёт звука')};
let shareReason='',toldReason='',shareStart=0;
function tellReason(){
 if(!display||shareReason===toldReason)return;
 toldReason=shareReason;for(const id of peers.keys())sendSignal(id,{sound:shareReason})
}
function showScreenSound(now){
 if(display&&display.getAudioTracks().length){
   const s=screenSound.get(peer);
   shareReason=s?.heard&&now-s.heard<3000?'':now-shareStart<2500?shareReason:display.getVideoTracks()[0]?.getSettings().displaySurface||'monitor'
 }
 tellReason();
 for(const tile of $('screens').children){
   const s=screenSound.get(tile.dataset.id),own=tile.dataset.id===peer,note=tile.querySelector('small');
   if(s){s.meter.getFloatTimeDomainData(s.buffer);if(s.buffer.some(x=>Math.abs(x)>.001))s.heard=now}
   const text=s?.heard&&now-s.heard<3000?(own?words('🔊 son envoyé','🔊 sound sent','🔊 Ton gesendet','🔊 sonido enviado','🔊 audio inviato','🔊 звук передаётся'):words('🔊 son reçu','🔊 sound received','🔊 Ton empfangen','🔊 sonido recibido','🔊 audio ricevuto','🔊 звук получен')):
     words('🔇 aucun son','🔇 no sound','🔇 kein Ton','🔇 sin sonido','🔇 nessun audio','🔇 нет звука');
   const why=text.startsWith('🔇')?soundReason[own?shareReason:peers.get(tile.dataset.id)?.reason]?.():'';
   const full=text+(why?' · '+why:'');
   if(note.textContent!==full)note.textContent=full;
   // The bars of the music follow what is really heard.
   if(tile.classList.contains('music'))tile.style.setProperty('--beat',s?Math.min(1,Math.max(0,...s.buffer)*1.8).toFixed(2):0)
 }
}
// Music has no picture: our own bar takes the place of the browser's player.
function musicBar(tile,id,music){
 const video=tile.querySelector('video'),old=tile.querySelector('.music-bar');video.controls=!music;
 if(!music)return old?.remove();if(old)return;
 const bar=el('div','','music-bar'),bars=el('span','','music-beat');for(let i=0;i<5;i++)bars.append(el('i'));bar.append(bars);
 if(id===peer){const stop=button('',()=>stopScreen(),'music-stop');stop.append(icon('stopShare'),el('span',words('Arrêter','Stop','Beenden','Detener','Ferma','Остановить')));bar.append(stop)}
 else{
   const cut=button('',()=>{video.muted=!video.muted;if(!video.muted){if(!video.volume)video.volume=.5;video.play().catch(()=>{})}}),level=el('input'),name=words('Volume de la musique','Music volume','Musiklautstärke','Volumen de la música','Volume della musica','Громкость музыки');
   level.type='range';level.min=0;level.max=100;level.setAttribute('aria-label',name);level.title=name;level.oninput=()=>{video.volume=level.value/100;video.muted=!video.volume;if(!video.muted)video.play().catch(()=>{})};
   const paint=()=>{const off=video.muted||!video.volume,label=off?words('Remettre la musique','Unmute the music','Musik einschalten','Activar la música','Riattiva la musica','Включить музыку'):words('Couper la musique','Mute the music','Musik stummschalten','Silenciar la música','Silenzia la musica','Выключить музыку');cut.replaceChildren(icon('volume'));cut.classList.toggle('cut',off);cut.title=label;cut.setAttribute('aria-label',label);cut.setAttribute('aria-pressed',String(off));level.value=off?0:Math.round(video.volume*100);level.style.setProperty('--on',level.value+'%')};
   video.addEventListener('volumechange',paint);paint();bar.append(cut,level)
 }
 tile.append(bar)
}
function drawScreens(){
 if(!hold&&$('ping').dataset.hold){delete $('ping').dataset.hold;$('ping').hidden=true}
 const grid=$('screens'),live=new Map();
 if(display)live.set(peer,[state.user.name,hold?hold.media:display,!!display.music]);
 for(const v of state.voice)if(joined&&v.room===joined&&v.sharing&&peers.get(v.id)?.remoteScreen)
   live.set(v.id,[v.name,peers.get(v.id).remoteScreen,!!v.music]);
 for(const item of [...grid.children])if(!live.has(item.dataset.id)){if(document.pictureInPictureElement===item.querySelector('video'))document.exitPictureInPicture().catch(()=>{});item.querySelector('video').srcObject=null;screenSound.get(item.dataset.id)?.source.disconnect();screenSound.delete(item.dataset.id);item.remove()}
 for(const [id,[name,whole,music]] of live){
   // Music has no picture: without the empty video line, the player does not wait for one.
   const heard=music&&whole.getAudioTracks()[0],media=heard?(heard.alone??=new MediaStream([heard])):whole;
   let tile=[...grid.children].find(x=>x.dataset.id===id);
   if(!tile){
     tile=el('figure');tile.dataset.id=id;
     const video=el('video');video.autoplay=true;video.playsInline=true;video.muted=true;video.controls=true;
     if(id!==peer&&prefs.output&&video.setSinkId)video.setSinkId(prefs.output).catch(()=>{});
     const caption=el('figcaption');caption.append(el('span'),el('small'),el('small','','rate'));tile.append(video,caption);
     let change=null;if(id===peer){change=button('',()=>display?.music?musicPage():startShare(true),'share-change');change.append(icon('screen'),el('span',words('Changer','Change','Wechseln','Cambiar','Cambia','Сменить')))}
     if(id!==peer){change=button('',()=>askWheel(id),'ask-wheel');change.dataset.id=id}
     grid.append(tile);stageActs(tile,video,change);paintWheel()
   }
   tile.classList.toggle('music',music);musicBar(tile,id,music);if(music&&wheel?.id===id)wheelEnd();
   const video=tile.firstChild,quiet=String(id===peer||silent);
   tile.querySelector('figcaption').firstChild.textContent=music?'🎵 '+name:name;hearScreen(id,id===peer?display:media);
   if(video.srcObject!==media)video.srcObject=media;
   // Only follow the sound button when it changes, so the volume chosen on the video itself stays.
   if(tile.dataset.quiet!==quiet){
     tile.dataset.quiet=quiet;video.muted=quiet==='true';
     video.play().catch(e=>{if(e.name==='NotAllowedError'){video.muted=true;video.play().catch(()=>{})}})
   }
 }
 const inCall=seatScreens();grid.hidden=!live.size||!inCall&&room!==joined;
 const btn=$('share');btn.title=shareTitle();btn.setAttribute('aria-label',btn.title);
 btn.classList.toggle('danger',!!display);btn.replaceChildren(icon(display?'stopShare':'screen'))
}
// The Windows application takes the sound itself (sound.inc): no box to tick, never the voices of the call.
const appSound=/ VIceLinkApp\/(\d+)\.(\d+)\.(\d+)/.exec(navigator.userAgent),takesSound=()=>!!desktopApp&&!!appSound&&(+appSound[1]*1e6+ +appSound[2]*1e3+ +appSound[3]>=1004016);
let pcm=null,soundSays=null;
function closeSound(){if(!pcm)return;pcm.disconnect();pcm=null;desktopApp?.postMessage('SOUND\tstop')}
async function openSound(order){
 closeSound();const node=pcm=new AudioWorkletNode(audioMeter,'vl-pcm',{numberOfInputs:0,outputChannelCount:[2]}),out=audioMeter.createMediaStreamDestination();node.connect(out);
 const ok=await new Promise(done=>{const end=setTimeout(()=>done(false),5000);soundSays=on=>{clearTimeout(end);done(on)};desktopApp.postMessage('SOUND\tstart\t'+order)});
 if(!ok||pcm!==node){if(pcm===node)closeSound();return null}
 return out.stream.getAudioTracks()[0]
}
function soundPacket(text){
 if(!pcm)return;const raw=atob(text),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
 const data=new Int16Array(bytes.buffer,0,bytes.length>>1);pcm.port.postMessage(data,[data.buffer])
}
// What the others see while the shared window is closed or minimised: a card, never a grey picture. The call and the sharing go on.
let hold=null;
const picture=()=>hold?.track||display?.getVideoTracks()[0]||null;
function holdOn(){
 if(hold||!display)return;
 const c=el('canvas'),pen=c.getContext('2d');c.width=1280;c.height=720;
 const draw=()=>{
   const g=pen.createLinearGradient(0,0,1280,720);g.addColorStop(0,'#2a1240');g.addColorStop(1,'#7a2f6e');pen.fillStyle=g;pen.fillRect(0,0,1280,720);
   pen.fillStyle='#ffffff';pen.textAlign='center';pen.font='700 54px "Barlow Condensed",Inter,sans-serif';pen.fillText(state.user.name,640,340);
   pen.fillStyle='#ffd0e8';pen.font='500 30px Inter,sans-serif';pen.fillText(words('Le partage reprend dans un instant','Sharing resumes in a moment','Die Übertragung geht gleich weiter','La transmisión vuelve enseguida','La condivisione riprende tra poco','Показ скоро продолжится'),640,400)};
 draw();const media=c.captureStream(4),tick=setInterval(draw,400);hold={track:media.getVideoTracks()[0],media,tick};
 for(const p of peers.values())p.sender?.replaceTrack(hold.track).catch(()=>{});drawScreens()
}
function holdOff(){
 if(!hold)return;clearInterval(hold.tick);hold.track.stop();hold=null;clearTimeout(holdEnd);
 if(display)for(const p of peers.values())p.sender?.replaceTrack(picture()).catch(()=>{});drawScreens()
}
let holdEnd=0;
// The shared window was closed: another one is chosen without leaving anything. After three minutes the sharing stops.
function windowGone(){
 holdOn();clearTimeout(holdEnd);holdEnd=setTimeout(()=>hold&&stopScreen(),180000);
 const box=$('ping'),line=el('div'),shut=button('×',()=>box.hidden=true);box.dataset.hold='1';shut.setAttribute('aria-label',t('Fermer'));
 line.append(button(words('Choisir une fenêtre','Choose a window','Fenster auswählen','Elegir una ventana','Scegli una finestra','Выбрать окно'),()=>{box.hidden=true;return startShare(true)},'primary'),button(shareTitle(),()=>{box.hidden=true;return stopScreen()}));
 box.replaceChildren(shut,el('b',words('La fenêtre partagée est fermée','The shared window was closed','Das geteilte Fenster wurde geschlossen','La ventana compartida se cerró','La finestra condivisa è stata chiusa','Показываемое окно закрыто')),el('p',words('Les autres voient un écran d’attente.','The others see a waiting screen.','Die anderen sehen ein Wartebild.','Los demás ven una pantalla de espera.','Gli altri vedono una schermata di attesa.','Остальные видят заставку.')),line);box.hidden=false
}
async function stopScreen(){
 sharingRequest++;closeSound();
 if(!display)return;
 guestEnd();
 if(hold){clearInterval(hold.tick);hold.track.stop();hold=null}clearTimeout(holdEnd);
 display.getTracks().forEach(x=>x.stop());display=null;
 for(const p of peers.values())for(const s of [p.sender,p.soundSender])s?.replaceTrack(null).catch(()=>{});
 drawScreens();
 if(joined)await api('share',{peer,sharing:false}).catch(()=>{})
}
// Windows 10 cannot leave the voices out of the sound of a whole screen, and asking for it breaks the sound.
let oldWindows=false;
navigator.userAgentData?.getHighEntropyValues?.(['platformVersion']).then(v=>oldWindows=v.platform==='Windows'&&parseInt(v.platformVersion)<13).catch(()=>{});
// --- Quality of a shared screen
// The person who shares chooses. The numbers are what is asked for: the screen, the graphics card and the connection
// decide what really arrives, and every shared screen shows it.
const shareSizes={720:[1280,720],1080:[1920,1080],1440:[2560,1440],2160:[3840,2160]};
const shareWish={size:1080,fps:30,sound:true};
try{const saved=JSON.parse(localStorage.getItem('vi-share'));if(shareSizes[saved.size]&&[30,60,120].includes(saved.fps))Object.assign(shareWish,saved)}catch{}
// 6 Mb/s for 1080p at 30 images per second. More pixels or images need more, but less than in proportion.
const shareRate=(height,fps)=>6e6*((height/1080)**2)**.85*(fps/30)**.7;
function shareOptions(){
 const page=el('div','','share-page'),need=el('p'),hint=el('p','','club-note'),go=button('',()=>{try{localStorage.setItem('vi-share',JSON.stringify(shareWish))}catch{}$('modal').close();return startShare()},'primary');
 const row=(title,list,key)=>{
   const box=el('div','','account-field'),line=el('div','','choices');box.append(el('b',title),line);
   for(const [value,text] of list){const b=button('',()=>{shareWish[key]=value;for(const o of line.children)o.setAttribute('aria-pressed',String(o===b));tell()});b.textContent=text;b.setAttribute('aria-pressed',String(shareWish[key]===value));line.append(b)}
   return box
 };
 const ips=words('i/s','fps','FPS','fps','fps','к/с');
 function tell(){
   const {size,fps}=shareWish,rate=Math.round(shareRate(size,fps)/1e6);
   need.textContent=words('Envoi : environ {0} Mb/s par spectateur.','Upload: about {0} Mb/s per viewer.','Upload: etwa {0} Mbit/s pro Zuschauer.','Subida: unos {0} Mb/s por espectador.','Upload: circa {0} Mb/s per spettatore.','Отправка: около {0} Мбит/с на зрителя.').replace('{0}',rate);
   const tall=Math.round(Math.min(screen.width,screen.height)*devicePixelRatio),wide=Math.round(Math.max(screen.width,screen.height)*devicePixelRatio);
   // A picture is never larger than what is shared.
   hint.textContent=size>tall+8?words('Ton écran fait {0} : l’image partagée ne sera pas plus grande.','Your screen is {0}: the shared picture will not be larger.','Dein Bildschirm hat {0}: Das geteilte Bild wird nicht größer.','Tu pantalla es de {0}: la imagen compartida no será mayor.','Il tuo schermo è {0}: l’immagine condivisa non sarà più grande.','Твой экран — {0}: изображение не будет больше.').replace('{0}',wide+' × '+tall)
     :fps===120?words('120 i/s demandent un écran d’au moins 120 Hz. Si le PC, le navigateur ou la connexion ne suit pas, le partage baisse tout seul.','120 fps needs a screen of at least 120 Hz. If the PC, the browser or the connection cannot follow, sharing lowers itself.','120 FPS brauchen einen Bildschirm mit mindestens 120 Hz. Wenn PC, Browser oder Verbindung nicht mitkommen, sinkt die Qualität von selbst.','120 fps necesitan una pantalla de al menos 120 Hz. Si el PC, el navegador o la conexión no pueden, la calidad baja sola.','120 fps richiedono uno schermo da almeno 120 Hz. Se PC, browser o connessione non reggono, la qualità scende da sola.','Для 120 к/с нужен экран от 120 Гц. Если ПК, браузер или сеть не справляются, качество снизится само.')
     :size>1080||fps>30?words('Si le PC ou la connexion ne suit pas, le partage baisse tout seul. À plus de deux spectateurs, l’image est réduite.','If the PC or the connection cannot follow, sharing lowers itself. With more than two viewers, the picture is reduced.','Wenn PC oder Verbindung nicht mitkommen, sinkt die Qualität von selbst. Ab drei Zuschauern wird das Bild verkleinert.','Si el PC o la conexión no pueden, la calidad baja sola. Con más de dos espectadores, la imagen se reduce.','Se PC o connessione non reggono, la qualità scende da sola. Con più di due spettatori l’immagine viene ridotta.','Если ПК или сеть не справляются, качество снизится само. Если зрителей больше двух, картинка уменьшается.')
     :words('Convient à presque toutes les connexions.','Fits almost every connection.','Passt für fast jede Verbindung.','Sirve para casi cualquier conexión.','Va bene per quasi tutte le connessioni.','Подходит почти для любого соединения.')
 }
 const music=button('',()=>musicPage());music.append(icon('volume'),words('Écouter de la musique ensemble','Listen to music together','Zusammen Musik hören','Escuchar música juntos','Ascoltare musica insieme','Слушать музыку вместе'));
 const sound=toggleLine(words('Partager aussi le son','Share the sound too','Auch den Ton teilen','Compartir también el sonido','Condividi anche l’audio','Передавать и звук'),shareWish.sound,on=>{shareWish.sound=on},takesSound()?words('Le son du jeu ou de la fenêtre, jamais les voix de l’appel.','The sound of the game or the window, never the voices of the call.','Der Ton des Spiels oder Fensters, nie die Stimmen des Gesprächs.','El sonido del juego o de la ventana, nunca las voces de la llamada.','L’audio del gioco o della finestra, mai le voci della chiamata.','Звук игры или окна, но не голоса звонка.'):words('Dans la fenêtre qui s’ouvre, coche « Partager l’audio ». L’application VIceLink le fait toute seule.','In the window that opens, tick “Share audio”. The VIceLink app does it by itself.','Aktiviere im Fenster „Audio teilen“. Die VIceLink-App macht das von selbst.','En la ventana que se abre, marca «Compartir audio». La aplicación VIceLink lo hace sola.','Nella finestra che si apre spunta «Condividi audio». L’app VIceLink lo fa da sola.','В открывшемся окне отметь «Передавать звук». Приложение VIceLink делает это само.'));
 go.append(icon('screen'),words('Choisir quoi partager','Choose what to share','Auswählen, was geteilt wird','Elegir qué compartir','Scegli cosa condividere','Выбрать, что показать'));
 page.append(row(words('Résolution','Resolution','Auflösung','Resolución','Risoluzione','Разрешение'),[[720,'720p'],[1080,'1080p'],[1440,'1440p'],[2160,'4K']],'size'),row(words('Fluidité','Smoothness','Bildrate','Fluidez','Fluidità','Плавность'),[30,60,120].map(n=>[n,n+' '+ips]),'fps'),sound,need,hint,go,music);
 tell();show(shareTitle(),page);go.focus()
}
// Shared without its sound, in a browser: said on a card that offers to start again, not on a line that goes away.
function soundAsk(){
 const box=$('ping'),line=el('div'),shut=button('×',()=>box.hidden=true);shut.setAttribute('aria-label',t('Fermer'));
 line.append(button(words('Recommencer avec le son','Start again with sound','Mit Ton neu starten','Empezar de nuevo con sonido','Ricomincia con l’audio','Начать заново со звуком'),()=>{box.hidden=true;return startShare(true)},'primary'),button(words('Continuer sans','Go on without','Ohne fortfahren','Seguir sin sonido','Continua senza','Продолжить без него'),()=>box.hidden=true));
 box.replaceChildren(shut,el('b',words('Personne n’entend ton écran','Nobody hears your screen','Niemand hört deinen Bildschirm','Nadie oye tu pantalla','Nessuno sente il tuo schermo','Никто не слышит твой экран')),el('p',words('Coche « Partager l’audio » dans la fenêtre du navigateur.','Tick “Share audio” in the browser window.','Aktiviere „Audio teilen“ im Browserfenster.','Marca «Compartir audio» en la ventana del navegador.','Spunta «Condividi audio» nella finestra del browser.','Отметь «Передавать звук» в окне браузера.')),line);box.hidden=false
}
// The sound of one program or one tab, without any picture.
function musicPage(){
 const title=words('Écouter de la musique ensemble','Listen to music together','Zusammen Musik hören','Escuchar música juntos','Ascoltare musica insieme','Слушать музыку вместе'),page=el('div','','share-page');
 if(takesSound()){
   const list=el('div','','music-list');list.id='music-list';list.append(loading());
   const again=button('',()=>desktopApp.postMessage('SOUND\tlist'));again.append(icon('search'),words('Chercher de nouveau','Look again','Erneut suchen','Buscar de nuevo','Cerca di nuovo','Искать снова'));
   list.fill=rows=>{
     list.replaceChildren(...rows.map(r=>{const [pid,name,about,on]=r.split('|'),b=button('',()=>startMusic(pid)),text=el('span');text.append(el('b',name.slice(0,1).toUpperCase()+name.slice(1)),el('small',about));b.append(icon('volume'),text);if(on==='1')b.append(el('i',words('joue','playing','spielt','suena','in riproduzione','играет')));return b}));
     if(!rows.length)list.append(el('p',words('Aucun programme ne joue de son. Lance ta musique, puis cherche de nouveau.','No program plays a sound. Start your music, then look again.','Kein Programm spielt Ton. Starte deine Musik und suche erneut.','Ningún programa suena. Pon tu música y busca de nuevo.','Nessun programma riproduce audio. Avvia la musica e cerca di nuovo.','Ни одна программа не играет звук. Включи музыку и поищи снова.'),'club-note'))
   };
   page.append(el('p',words('Choisis le programme qui joue ta musique. Les autres entendent seulement son son, sans image.','Choose the program that plays your music. The others only hear its sound, no picture.','Wähle das Programm, das deine Musik spielt. Die anderen hören nur den Ton, ohne Bild.','Elige el programa que pone tu música. Los demás solo oyen su sonido, sin imagen.','Scegli il programma che riproduce la musica. Gli altri sentono solo l’audio, senza immagine.','Выбери программу с музыкой. Остальные услышат только звук, без картинки.'),'club-note'),list,again);show(title,page);desktopApp.postMessage('SOUND\tlist')
 }else{
   const go=button('',()=>startMusic(),'primary');go.append(icon('volume'),words('Choisir l’onglet','Choose the tab','Tab auswählen','Elegir la pestaña','Scegli la scheda','Выбрать вкладку'));
   page.append(el('p',words('Choisis l’onglet qui joue ta musique et coche « Partager l’audio ». Les autres entendent seulement le son, sans image. Avec l’application VIceLink, tu peux choisir n’importe quel programme.','Choose the tab that plays your music and tick “Share audio”. The others only hear the sound, no picture. With the VIceLink app you can choose any program.','Wähle den Tab mit deiner Musik und aktiviere „Audio teilen“. Die anderen hören nur den Ton. Mit der VIceLink-App kannst du jedes Programm wählen.','Elige la pestaña con tu música y marca «Compartir audio». Los demás solo oyen el sonido. Con la aplicación VIceLink puedes elegir cualquier programa.','Scegli la scheda con la musica e spunta «Condividi audio». Gli altri sentono solo l’audio. Con l’app VIceLink puoi scegliere qualsiasi programma.','Выбери вкладку с музыкой и отметь «Передавать звук». Остальные услышат только звук. В приложении VIceLink можно выбрать любую программу.'),'club-note'),go);show(title,page);go.focus()
 }
}
async function startMusic(pid){
 const before=display;let sound,media;
 try{
   if(pid!==undefined){if(before)await stopScreen();sound=await openSound(pid)}
   else{
     media=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:'browser'},audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false},systemAudio:'exclude',windowAudio:'window',selfBrowserSurface:'exclude'});
     sound=media.getAudioTracks()[0];media.getVideoTracks()[0].stop();if(sound&&before)await stopScreen()
   }
 }catch(e){if(e.name==='NotAllowedError')return;throw e}
 if(!joined){sound?.stop();closeSound();return}
 if(!sound){media?.getTracks().forEach(x=>x.stop());return notify(words('Aucun son reçu. Coche « Partager l’audio », ou choisis un autre programme.','No sound received. Tick “Share audio”, or choose another program.','Kein Ton empfangen. Aktiviere „Audio teilen“ oder wähle ein anderes Programm.','No llega sonido. Marca «Compartir audio» o elige otro programa.','Nessun audio ricevuto. Spunta «Condividi audio» o scegli un altro programma.','Звука нет. Отметь «Передавать звук» или выбери другую программу.'))}
 $('modal').close();const mine=display=new MediaStream([sound]);display.music=true;sound.contentHint='music';sound.onended=()=>{if(display===mine)stopScreen()};
 shareReason=toldReason='';shareStart=performance.now();drawScreens();await Promise.all([...peers.values()].map(sendScreen));tuneShare();await api('share',{peer,sharing:true,music:true})
}
// Above 1080p at 30, the picture must be made by the graphics card: the first codec it handles is chosen.
async function hardCodec(sender,width,height,bitrate,framerate){
 if(!navigator.mediaCapabilities?.encodingInfo)return;
 const known=sender.getParameters().codecs||[];
 for(const type of ['video/H265','video/H264','video/AV1','video/VP9'])for(const codec of known.filter(c=>c.mimeType===type)){
   const info=await navigator.mediaCapabilities.encodingInfo({type:'webrtc',video:{contentType:type+(codec.sdpFmtpLine?';'+codec.sdpFmtpLine:''),width,height,bitrate,framerate}}).catch(()=>null);
   if(info?.supported&&info.powerEfficient)return codec
 }
}
// Without these limits the browser treats a shared screen as a still document: sharp text, about one image per second.
async function limitSender(sender,limits,keep){
 for(const all of [limits,{...limits,codec:undefined}])try{
   const q=sender.getParameters();if(!q.encodings?.length)return;
   Object.assign(q.encodings[0],all);if(!q.encodings[0].codec)delete q.encodings[0].codec;
   if(keep)q.degradationPreference=keep;
   return await sender.setParameters(q)
 }catch{}
}
function tuneShare(){
 if(!display)return;
 const viewers=Math.max(1,peers.size),real=display.getVideoTracks()[0]?.getSettings()||{},height=real.height||1080,width=real.width||1920;
 for(const p of peers.values()){
   // Three viewers or more, or a call that goes through the relay of the site: a smaller picture for everybody.
   let tall=Math.min(height,shareWish.size),fps=shareWish.fps;
   if(viewers>2){tall=Math.min(tall,Math.max(720,shareWish.size/2));fps=Math.min(fps,60)}
   if(p.relayed){tall=Math.min(tall,1080);fps=Math.min(fps,60)}
   const most=Math.max(1500000,Math.round(Math.min(shareRate(tall,fps)*(viewers>2?1.35:1),2*shareRate(shareWish.size,shareWish.fps)/viewers,p.relayed?6e6:Infinity)));
   const down=Math.max(1,height/tall),limits={maxFramerate:fps,maxBitrate:most,scaleResolutionDownBy:down,codec:undefined};
   if(p.sender)(async()=>{
     if(tall*fps>1080*30)limits.codec=await hardCodec(p.sender,Math.round(width/down),Math.round(height/down),most,fps).catch(()=>{});
     if(display)await limitSender(p.sender,limits,'maintain-framerate')
   })();
   if(p.soundSender)limitSender(p.soundSender,{maxBitrate:128000})
 }
}
// What really goes out and really arrives, read from the connection itself.
let measured=0;
async function measureShare(now){
 if(now-measured<1500||!$('screens').children.length)return;
 measured=now;
 const text=(w,h,fps)=>w?w+' × '+h+' · '+Math.round(fps||0)+' '+words('i/s','fps','FPS','fps','fps','к/с'):'';
 let sent,held='';
 for(const [id,p] of peers){
   const all=[...(await p.pc.getStats().catch(()=>new Map())).values()],pair=all.find(x=>x.type==='candidate-pair'&&x.nominated&&x.state==='succeeded');
   const relayed=!!pair&&all.some(x=>(x.id===pair.localCandidateId||x.id===pair.remoteCandidateId)&&x.candidateType==='relay');
   if(relayed!==!!p.relayed){p.relayed=relayed;tuneShare()}
   const tile=[...$('screens').children].find(x=>x.dataset.id===id),got=all.find(x=>x.type==='inbound-rtp'&&x.kind==='video');
   if(tile)tile.querySelector('.rate').textContent=got?text(got.frameWidth,got.frameHeight,got.framesPerSecond):'';
   const out=all.find(x=>x.type==='outbound-rtp'&&x.kind==='video'&&x.frameWidth);
   if(out&&(!sent||out.frameWidth>sent.frameWidth))sent=out;
   if(out&&['cpu','bandwidth'].includes(out.qualityLimitationReason))held=out.qualityLimitationReason
 }
 const own=[...$('screens').children].find(x=>x.dataset.id===peer);if(!own||!display)return;
 const real=display.getVideoTracks()[0]?.getSettings()||{};
 own.querySelector('.rate').textContent=(sent?text(sent.frameWidth,sent.frameHeight,sent.framesPerSecond):text(real.width,real.height,real.frameRate))+
   (held==='cpu'?' · '+words('limité par le PC','limited by the PC','durch den PC begrenzt','limitado por el PC','limitato dal PC','ограничено ПК'):held?' · '+words('limité par la connexion','limited by the connection','durch die Verbindung begrenzt','limitado por la conexión','limitato dalla connessione','ограничено сетью'):'')
}
async function sendScreen(p){
 await p.sender?.replaceTrack(picture());
 await p.soundSender?.replaceTrack(display?.getAudioTracks()[0]||null)
}
$('share').onclick=()=>{
 if(display)return stopScreen();
 if(!joined||!navigator.mediaDevices?.getDisplayMedia)return notify(words('Partage indisponible','Sharing unavailable','Teilen nicht verfügbar','No disponible','Non disponibile','Показ недоступен'));
 shareOptions()
};
async function startShare(swap=false){
 const before=swap&&display,request=++sharingRequest,[width,height]=shareSizes[shareWish.size];shareReason=toldReason='';shareStart=performance.now();
 try{
   const capture=await navigator.mediaDevices.getDisplayMedia({
     video:{width:{ideal:width},height:{ideal:height},frameRate:{ideal:shareWish.fps,max:shareWish.fps}},
     audio:takesSound()?false:{echoCancellation:false,noiseSuppression:false,autoGainControl:false,...(oldWindows?{}:{restrictOwnAudio:true})},
     systemAudio:'include',windowAudio:'window',selfBrowserSurface:'exclude',surfaceSwitching:'include'});
   if(request!==sharingRequest||!joined){capture.getTracks().forEach(x=>x.stop());return}
   const track=capture.getVideoTracks()[0];let sound=capture.getAudioTracks()[0];
   // A window: its own program. A whole screen: everything but VIceLink.
   if(takesSound()&&shareWish.sound){sound=await openSound(/^window:(\d+)/.exec(track.label)?.[1]?'window:'+/^window:(\d+)/.exec(track.label)[1]:'0');if(sound)capture.addTrack(sound);if(request!==sharingRequest||!joined){capture.getTracks().forEach(x=>x.stop());closeSound();return}}
   if(before)before.getTracks().forEach(x=>{x.onended=null;x.stop()});
   display=capture;holdOff();
   // The sound of a whole screen holds the voices of the call. If the browser cannot take them out, it is not sent:
   // nobody must hear themselves.
   const voices=sound&&!takesSound()&&track.getSettings().displaySurface==='monitor'&&(!navigator.mediaDevices.getSupportedConstraints().restrictOwnAudio||oldWindows||sound.getSettings().restrictOwnAudio===false);
   if(voices){sound.stop();capture.removeTrack(sound);sound=null}
   track.onended=()=>{if(display===capture)windowGone()};
   // Minimised: no more pictures come. They come back by themselves.
   track.onmute=()=>setTimeout(()=>{if(display===capture&&track.muted&&track.readyState==='live')holdOn()},900);
   track.onunmute=()=>{if(display===capture&&track.readyState==='live')holdOff()};
   track.contentHint='motion';if(sound)sound.contentHint='music';
   drawScreens();
   const seen=track.getSettings();
   if(seen.height&&seen.height<400)notify(words('Tu partages une petite fenêtre ({0}). Agrandis-la, ou partage l’écran entier.','You are sharing a small window ({0}). Make it larger, or share the whole screen.','Du teilst ein kleines Fenster ({0}). Vergrößere es oder teile den ganzen Bildschirm.','Compartes una ventana pequeña ({0}). Agrándala o comparte la pantalla entera.','Stai condividendo una finestra piccola ({0}). Ingrandiscila o condividi tutto lo schermo.','Ты показываешь маленькое окно ({0}). Увеличь его или покажи весь экран.').replace('{0}',seen.width+' × '+seen.height));
   await Promise.all([...peers.values()].map(sendScreen));tuneShare();
   shareStart=performance.now();shareReason=voices?'voices':sound?'':'off';
   if(sound)setTimeout(()=>{
     if(display===capture&&!screenSound.get(peer)?.heard)notify(words('Aucun son capté. Pour une vidéo du navigateur, partage son onglet. Pour un jeu, partage sa fenêtre.','No sound captured. For a video in the browser, share its tab. For a game, share its window.','Kein Ton erfasst. Für ein Video im Browser teile den Tab, für ein Spiel das Fenster.','No se capta sonido. Para un vídeo del navegador, comparte su pestaña. Para un juego, su ventana.','Nessun audio rilevato. Per un video del browser condividi la scheda, per un gioco la finestra.','Звук не найден. Для видео в браузере покажи вкладку, для игры — её окно.'))
   },8000);
   if(voices)notify(words('Ce navigateur renverrait la voix des autres : écran partagé sans le son. Partage un onglet, ou utilise l’application VIceLink.','This browser would send the others their own voice: screen shared without sound. Share a tab, or use the VIceLink app.','Dieser Browser würde die Stimmen der anderen zurücksenden: ohne Ton geteilt. Teile einen Tab oder nutze die VIceLink-App.','Este navegador devolvería la voz de los demás: pantalla sin sonido. Comparte una pestaña o usa la app VIceLink.','Questo browser rimanderebbe la voce degli altri: schermo senza audio. Condividi una scheda o usa l’app VIceLink.','Этот браузер вернул бы другим их голос: экран без звука. Покажи вкладку или открой приложение VIceLink.'));
   else if(!sound&&shareWish.sound)soundAsk();
   if(display===capture)await api('share',{peer,sharing:true})
 }catch(e){if(before&&display===before&&e.name==='NotAllowedError'){if(hold)windowGone();return}if(request===sharingRequest){await stopScreen();if(e.name!=='NotAllowedError')notify('Service indisponible')}}
}
// Music and games in two channels: only on the line of the shared sound, the last one of the call. The voice stays as it is.
function stereo(d){
 const parts=d.sdp.split(/(?=^m=)/m),last=parts.length-1,opus=/^a=rtpmap:(\d+) opus\/48000/m.exec(parts[last])?.[1];
 if(last<3||!parts[last].startsWith('m=audio')||!opus)return d;
 parts[last]=parts[last].replace(new RegExp('^a=fmtp:'+opus+' (?!.*stereo=1)','m'),'$&stereo=1;sprop-stereo=1;');return {type:d.type,sdp:parts.join('')}
}
async function videoSender(p,offering){
 // Order of the call: voice, screen, sound of the screen. A page opened before this version has no third line.
 const all=p.pc.getTransceivers(),group=new MediaStream(),kind=x=>x.receiver.track.kind;
 const video=offering?p.pc.addTransceiver('video',{direction:'sendrecv',streams:[group]}):all.find(x=>kind(x)==='video');
 const sound=offering?p.pc.addTransceiver('audio',{direction:'sendrecv',streams:[group]}):all.filter(x=>kind(x)==='audio')[1];
 for(const x of [video,sound])if(x&&!offering){x.direction='sendrecv';x.sender.setStreams?.(group)}
 p.sender=video?.sender;p.soundSender=sound?.sender;
 if(display)await sendScreen(p)
}
function voiceList(){
 $('posts').replaceChildren(...state.voice.filter(v=>v.room===room).map(voiceMember));
 if(!state.user)return;
 const action=$('action');if(state.locked.includes(room)){action.disabled=true;action.textContent=t('Lecture seule');return}action.disabled=false;action.textContent=t(joined===room?'Quitter':joined?'Changer de salon':'Rejoindre le vocal');
 action.onclick=()=>joined===room?leave():join(room)
}
function forget(id){
 const p=peers.get(id);if(!p)return;
 if(guest?.id===id)guestEnd();if(wheel?.id===id)wheelEnd();
 sensors.get(id)?.source.disconnect();sensors.delete(id);
 clearTimeout(p.retry);clearTimeout(p.deadline);p.pc.onconnectionstatechange=null;p.pc.close();p.audio.srcObject=null;p.audio.remove();peers.delete(id)
}
function sendSignal(to,signal){return api('signal',{peer,to,signal}).catch(()=>{if(joined&&peers.has(to))notify('Connexion audio impossible.')})}
// --- Help on the other PC (31/12/2026, the user): during a call, somebody who watches a friend's whole screen asks for the mouse and the
// keyboard. The wishes go straight from one PC to the other, encrypted, beside the voice. The yes is given in a window of the Windows
// application, each time (control.inc); this page alone can move nothing.
const hw=k=>({ask:words('Demander le contrôle','Ask for control','Steuerung anfragen','Pedir el control','Chiedi il controllo','Попросить управление'),
 stop:words('Rendre le contrôle','Give control back','Steuerung zurückgeben','Devolver el control','Restituisci il controllo','Вернуть управление'),
 wait:words('Demande envoyée. À ton ami d’accepter sur son PC.','Request sent. Your friend has to accept on their PC.','Anfrage gesendet. Dein Freund muss sie auf seinem PC annehmen.','Solicitud enviada. Tu amigo debe aceptar en su PC.','Richiesta inviata. Il tuo amico deve accettare sul suo PC.','Запрос отправлен. Друг должен принять его на своём ПК.'),
 yes:words('Tu contrôles son PC : clique dans l’image, puis souris et clavier vont là-bas.','You control their PC: click in the picture, then mouse and keyboard go there.','Du steuerst seinen PC: Klicke ins Bild, dann gehen Maus und Tastatur dorthin.','Controlas su PC: haz clic en la imagen y el ratón y el teclado irán allí.','Controlli il suo PC: clicca nell’immagine, poi mouse e tastiera vanno lì.','Ты управляешь его ПК: нажми на картинку, и мышь с клавиатурой будут там.'),
 no:words('Demande refusée','Request refused','Anfrage abgelehnt','Solicitud rechazada','Richiesta rifiutata','Запрос отклонён'),
 off:words('Le contrôle est terminé','Control has ended','Die Steuerung ist beendet','El control ha terminado','Il controllo è terminato','Управление завершено'),
 app:words('Ton ami doit utiliser l’application VIceLink pour Windows, à jour.','Your friend needs the up-to-date VIceLink app for Windows.','Dein Freund braucht die aktuelle VIceLink-App für Windows.','Tu amigo necesita la aplicación VIceLink para Windows actualizada.','Il tuo amico deve usare l’app VIceLink per Windows aggiornata.','Другу нужна свежая версия приложения VIceLink для Windows.'),
 screen:words('Ton ami doit partager un écran entier, pas une fenêtre.','Your friend must share a whole screen, not a window.','Dein Freund muss einen ganzen Bildschirm teilen, kein Fenster.','Tu amigo debe compartir una pantalla completa, no una ventana.','Il tuo amico deve condividere uno schermo intero, non una finestra.','Друг должен показывать весь экран, а не окно.'),
 busy:words('Attends un peu avant de redemander.','Wait a little before asking again.','Warte kurz, bevor du erneut fragst.','Espera un poco antes de volver a pedirlo.','Aspetta un po’ prima di chiedere di nuovo.','Подожди немного, прежде чем просить снова.'),
 old:words('La liaison n’est pas prête, ou la version de ton ami est trop ancienne.','The link is not ready, or your friend’s version is too old.','Die Verbindung ist nicht bereit oder die Version deines Freundes ist zu alt.','La conexión no está lista o la versión de tu amigo es antigua.','Il collegamento non è pronto o la versione del tuo amico è vecchia.','Связь не готова, или у друга старая версия.')})[k];
// "guest": who controls this PC, or asks to. "wheel": the PC this page controls, or asked for.
let guest=null,wheel=null;const askedAt=new Map();
const friendIn=id=>{const name=state.voice.find(v=>v.id===id)?.name;return (state.friends||[]).find(f=>f.ok&&f.name===name)};
const tellWheel=(id,what)=>{const c=peers.get(id)?.control;if(c?.readyState!=='open')return false;try{c.send(JSON.stringify(what));return true}catch{return false}};
function guestEnd(tell=true){if(!guest)return;const g=guest;guest=null;clearInterval(g.tick);if(tell)tellWheel(g.id,{q:'off'});desktopApp?.postMessage('CONTROL\tstop')}
function wheelEnd(tell=true){if(!wheel)return;const old=wheel;wheel=null;clearTimeout(old.late);old.free?.();if(tell)tellWheel(old.id,{q:'off'});paintWheel()}
function askWheel(id){
 if(wheel?.id===id)return wheelEnd();
 wheelEnd();if(!tellWheel(id,{q:'ask'}))return notify(hw('old'));
 wheel={id,on:false};wheel.late=setTimeout(()=>{if(wheel?.id===id&&!wheel.on){wheelEnd();notify(hw('no'))}},36000);paintWheel();notify(hw('wait'))
}
// The answer of the Windows application of this PC.
function guestSays(what){
 if(!guest)return what==='yes'&&desktopApp.postMessage('CONTROL\tstop');
 if(what==='yes'){
   // The call or the sharing may have ended while the question was on the screen.
   if(!display||!peers.has(guest.id))return guestEnd();
   guest.on=true;tellWheel(guest.id,{q:'yes'});guest.tick=setInterval(()=>{if(!display||picture()!==guest?.track||peers.get(guest.id)?.control?.readyState!=='open')guestEnd();else desktopApp.postMessage('CONTROL\tlive')},2000)
 }else{const id=guest.id,on=guest.on;clearInterval(guest.tick);guest=null;tellWheel(id,{q:on?'off':'no'});if(on)notify(hw('off'))}
}
const whole=n=>Number.isInteger(n)&&Math.abs(n)<=65535;
function wheelWord(id,text){
 if(text.length>300)return;let m;try{m=JSON.parse(text)}catch{return}
 if(Array.isArray(m)){
   if(!guest?.on||guest.id!==id)return;const [k,a,b]=m;
   if(k==='t'){if(typeof a==='string'&&a.length&&a.length<5&&!/[\x00-\x1f]/.test(a))desktopApp.postMessage('CONTROL\tt\t'+a)}
   else if(['m','b','w','k'].includes(k)&&whole(a)&&whole(b))desktopApp.postMessage('CONTROL\t'+k+'\t'+a+'\t'+b);
   return
 }
 const q=m?.q;
 if(q==='ask'){
   const f=friendIn(id),name=state.voice.find(v=>v.id===id)?.name,shot=display?.getVideoTracks()[0];
   if(!f)return tellWheel(id,{q:'no'});
   if(!appSince(1,5,2))return tellWheel(id,{q:'app'});
   if(!shot||hold||shot.getSettings().displaySurface!=='monitor')return tellWheel(id,{q:'screen'});
   if(guest||Date.now()-(askedAt.get(name)||0)<15000)return tellWheel(id,{q:'busy'});
   askedAt.set(name,Date.now());guest={id,on:false,track:picture()};if(disturbed())joinChime();
   desktopApp.postMessage('CONTROL\task\t'+(/^screen:(\d+)/.exec(shot.label)?.[1]??-1)+'\t'+name)
 }else if(q==='off'&&guest?.id===id)guestEnd(false);
 else if(wheel?.id===id&&['yes','no','off','app','screen','busy'].includes(q)){
   if(q==='yes'){if(wheel.on)return;clearTimeout(wheel.late);wheel.on=true;paintWheel();takeWheel()}else wheelEnd(false);
   notify(hw(q))
 }
}
function paintWheel(){
 for(const b of document.querySelectorAll('.ask-wheel')){const mine=wheel?.id===b.dataset.id;b.hidden=!friendIn(b.dataset.id);b.classList.toggle('on',mine);b.replaceChildren(icon('mouse'),el('span',hw(mine?'stop':'ask')));b.title=hw(mine?'stop':'ask')}
 for(const x of $('screens').children)x.classList.toggle('driven',!!wheel?.on&&wheel.id===x.dataset.id)
}
// The mouse and the keyboard over the picture go to the other PC. Outside of it they stay here.
function takeWheel(){
 const id=wheel.id,tile=[...$('screens').children].find(x=>x.dataset.id===id),video=tile?.querySelector('video');if(!video)return wheelEnd();
 const pad=el('div','','wheel-pad'),down=new Set(),pressed=new Set(),send=(...m)=>tellWheel(id,m);pad.tabIndex=0;pad.setAttribute('role','application');pad.setAttribute('aria-label',hw('yes'));tile.append(pad);
 let next=null,frame=0;
 const at=(e,edge)=>{
   // The picture stands in the middle of the player: its black borders are not the screen.
   const r=video.getBoundingClientRect(),w=video.videoWidth||16,h=video.videoHeight||9,k=Math.min(r.width/w,r.height/h),x=(e.clientX-r.left-(r.width-w*k)/2)/(w*k),y=(e.clientY-r.top-(r.height-h*k)/2)/(h*k);
   if(!edge&&(x<0||y<0||x>1||y>1))return null;return [x,y].map(n=>Math.round(Math.min(1,Math.max(0,n))*65535))
 };
 const flush=()=>{cancelAnimationFrame(frame);frame=0;if(next){send('m',...next);next=null}};
 const let_go=()=>{flush();for(const b of down)send('b',b,0);for(const k of pressed)send('k',k,0);down.clear();pressed.clear()};
 pad.onpointermove=e=>{const p=at(e,down.size);if(p){next=p;frame||=requestAnimationFrame(flush)}};
 pad.onpointerdown=e=>{pad.focus();const p=at(e);if(!p)return;pad.setPointerCapture(e.pointerId);next=p;flush();down.add(e.button);send('b',e.button,1)};
 // With a second button already down, the browser only says that the pointer moved.
 pad.onmousedown=e=>{e.preventDefault();if(!down.has(e.button)&&at(e)){flush();down.add(e.button);send('b',e.button,1)}};
 pad.onmouseup=e=>{e.preventDefault();if(down.delete(e.button)){const p=at(e,true);next=p;flush();send('b',e.button,0)}};
 pad.onpointercancel=let_go;pad.oncontextmenu=e=>e.preventDefault();pad.onauxclick=e=>e.preventDefault();
 pad.addEventListener('wheel',e=>{e.preventDefault();const k=e.deltaMode===1?40:e.deltaMode===2?800:1.2;flush();send('w',...[e.deltaX,e.deltaY].map(n=>Math.round(Math.max(-1200,Math.min(1200,n*k)))))},{passive:false});
 pad.onkeydown=e=>{
   e.preventDefault();e.stopPropagation();if(e.isComposing)return;
   const alt=e.getModifierState('AltGraph');if(e.key==='AltGraph'){if(pressed.delete(17))send('k',17,0);return}
   if([...e.key].length===1&&(alt||!e.ctrlKey&&!e.altKey&&!e.metaKey))return send('t',e.key);
   const vk=e.keyCode;if(vk>7&&vk<255&&vk!==229){pressed.add(vk);send('k',vk,1)}
 };
 pad.onkeyup=e=>{e.preventDefault();e.stopPropagation();if(pressed.delete(e.keyCode))send('k',e.keyCode,0)};
 pad.onblur=let_go;
 wheel.free=()=>{let_go();cancelAnimationFrame(frame);pad.remove()};pad.focus()
}
function connect(id){
 if(peers.has(id))return peers.get(id);
 const pc=new RTCPeerConnection({iceServers:ice}),audio=el('audio'),p={pc,audio,queue:[]};
 p.control=pc.createDataChannel('control',{negotiated:true,id:7});p.control.onmessage=e=>{if(peers.get(id)===p&&typeof e.data==='string')wheelWord(id,e.data)};
 p.control.onclose=()=>{if(guest?.id===id)guestEnd(false);if(wheel?.id===id)wheelEnd(false)};
 if(prefs.output&&audio.setSinkId)audio.setSinkId(prefs.output).catch(()=>notify('Connexion audio impossible.'));
 audio.autoplay=true;audio.muted=silent;audio.volume=prefs.volume;$('audio').append(audio);peers.set(id,p);
 pc.ontrack=e=>{
   if(e.track.kind==='video'||e.transceiver!==pc.getTransceivers().find(x=>x.receiver.track.kind==='audio')){
     (p.remoteScreen??=new MediaStream()).addTrack(e.track);drawScreens();
     // Pictures again after a pause, or from another window: the player starts anew instead of staying grey.
     if(e.track.kind==='video')e.track.onunmute=()=>{const v=[...$('screens').children].find(x=>x.dataset.id===id)?.querySelector('video');if(v&&(v.paused||v.readyState<2)){v.srcObject=null;v.srcObject=p.remoteScreen;v.play().catch(()=>{})}};
     return}
   // Somebody who may not speak here is not heard, whatever their page does.
   if(state.voice.find(v=>v.id===id)?.quiet)e.track.enabled=false;
   audio.srcObject=new MediaStream([e.track]);monitor(id,audio.srcObject);playVoice(p);e.track.onunmute=()=>{if(peers.get(id)===p)playVoice(p)}};
 pc.onicecandidate=e=>{if(e.candidate)sendSignal(id,{candidate:e.candidate})};
 const recover=async()=>{
   if(peers.get(id)!==p||pc.connectionState==='connected')return;
   if(peer<id&&!p.restarted&&pc.signalingState==='stable'){
     p.restarted=true;
     try{
       await pc.setLocalDescription(stereo(await pc.createOffer({iceRestart:true})));
       await sendSignal(id,{description:pc.localDescription})
     }catch{}
   }
   if(peers.get(id)===p&&pc.connectionState!=='connected'){p.failed=true;voiceStatus()}
 };
 p.deadline=setTimeout(recover,12000);
 pc.onconnectionstatechange=()=>{
   clearTimeout(p.retry);
   if(pc.connectionState==='connected'){
     clearTimeout(p.deadline);p.failed=false;p.restarted=false;tuneShare();
     if(display&&shareReason)sendSignal(id,{sound:shareReason});
     if(audio.srcObject)playVoice(p)
   }else if(['failed','disconnected'].includes(pc.connectionState)){
     p.retry=setTimeout(recover,pc.connectionState==='failed'?100:3500)
   }
   voiceStatus()
 };
 voiceStatus();
 for(const track of stream.getAudioTracks())pc.addTrack(track,stream);
 return p
}
async function syncPeers(){
 if(!joined||!stream)return;
 const others=state.voice.filter(v=>v.room===joined&&v.id!==peer).map(v=>v.id);
 if(others.some(id=>!roomPeers.has(id)))joinChime();else if([...roomPeers].some(id=>!others.includes(id)))leaveChime();
 roomPeers=new Set(others);
 for(const id of peers.keys())if(!others.includes(id))forget(id);
 voiceStatus();
 for(const id of others)if(peer<id&&!peers.has(id)){
  const p=connect(id),{pc}=p;await videoSender(p,true);
  await pc.setLocalDescription(stereo(await pc.createOffer()));await sendSignal(id,{description:pc.localDescription})
 }
}
async function signal({from,signal}){
 if(joining){pending.push({from,signal});return}
 if(!joined||!state.voice.some(v=>v.room===joined&&v.id===from))return;
 const {pc,queue}=connect(from);
 if(signal.description){
  await pc.setRemoteDescription(stereo(signal.description));
  for(const candidate of queue.splice(0))await pc.addIceCandidate(candidate);
  if(signal.description.type==='offer'){
   await videoSender(peers.get(from),false);
   await pc.setLocalDescription(stereo(await pc.createAnswer()));await sendSignal(from,{description:pc.localDescription})
  }
 }else if(typeof signal.sound==='string')peers.get(from).reason=signal.sound;
 else if(signal.candidate){
  if(pc.remoteDescription)await pc.addIceCandidate(signal.candidate);else queue.push(signal.candidate)
 }
}
function controls(){
 tellKeys();
 drawScreens();$('voice').hidden=!joined;$('dmThread')?.heading?.();
 if(joined){
  // The name of the voice room leads back to it, from any page.
  const back=$('voiceName');back.tabIndex=0;back.setAttribute('role','link');back.onclick=()=>{if(!joined)return;drawer();if(callWith(joined))return void(location.hash='messages/'+callWith(joined));if(location.hash.slice(1)===joined)route(true);else location.hash=joined};back.onkeydown=e=>{if(e.key==='Enter')back.onclick()};
  $('audio-settings').title='Audio';$('voiceName').textContent=(clubIn(joined)&&clubIn(joined)!==place?myClub(clubIn(joined))?.name+' · ':'')+label(joined);
  $('mic').replaceChildren(icon(stream.getAudioTracks()[0].enabled?'mic':'off'),t('Micro'));
  refreshSound();voiceStatus();
  $('leave').replaceChildren(icon('leave'),t('Quitter'));$('mic').disabled=false;$('mic').classList.toggle('is-off',!mayIn('speak',joined));$('share').hidden=!mayIn('share',joined)
 }
 if(state?.caps[room])voiceList();
 if(state)rooms()
}
async function leave(send=true){
 const had=joined;if(send&&had&&!joining)try{localStorage.removeItem('vl-call')}catch{}
 joined=null;testing=false;roomPeers.clear();stopScreen();
 rawMic?.getTracks().forEach(x=>x.stop());rawMic=null;dropNoise();gate?.disconnect();gate=null;cleanMic=null;
 clearInterval(tick);sensors.clear();audioMeter?.close().catch(()=>{});audioMeter=null;
 $('mic').classList.remove('speaking');
 stream?.getTracks().forEach(x=>x.stop());stream=null;pending.length=0;
 for(const id of peers.keys())forget(id);
 if(had&&!joining)leaveChime();
 controls();
 if(send&&had)await api('leave',{peer}).catch(()=>{})
}
let cutCall=null,heldTold=false;
const outWord=()=>words('La modération t’a sorti de ce vocal. Attends une minute avant de revenir.','The staff put you out of this voice room. Wait a minute before coming back.','Die Moderation hat dich aus diesem Sprachkanal entfernt. Warte eine Minute, bevor du zurückkommst.','La moderación te ha sacado de esta sala de voz. Espera un minuto antes de volver.','La moderazione ti ha fatto uscire da questa stanza vocale. Aspetta un minuto prima di rientrare.','Модерация вывела тебя из этого канала. Подожди минуту, прежде чем вернуться.');
// Cut by the staff, or given back: this page stops its own microphone, and nobody plays the sound of somebody who is cut.
function heldNow(){
 for(const [id,p] of peers){const quiet=!!state.voice.find(v=>v.id===id)?.quiet;for(const x of p.audio.srcObject?.getAudioTracks()||[])if(x.enabled===quiet)x.enabled=!quiet}
 if(!joined||joining)return;const me=state.voice.find(v=>v.id===peer);if(!me)return;const held=!!me.held;if(held===heldTold)return;heldTold=held;
 if(held){for(const x of stream?.getAudioTracks()||[])x.enabled=false;notify(heldWord())}
 else notify(words('Tu peux de nouveau parler : clique sur Micro.','You can speak again: click Microphone.','Du kannst wieder sprechen: Klicke auf Mikrofon.','Puedes volver a hablar: haz clic en Micrófono.','Puoi parlare di nuovo: clicca su Microfono.','Ты снова можешь говорить: нажми «Микрофон».'));
 controls()
}
// The call this device was in, written while it lasts: after a crash, VIceLink offers to go back (30 minutes, if the room still exists).
const keepCall=()=>{if(joined)try{localStorage.setItem('vl-call',JSON.stringify({room:joined,uid:state.user.id,at:Date.now()}))}catch{}};
setInterval(keepCall,20000);
function offerCall(){
 const c=saved('vl-call',null);if(!c||joined||cutCall)return;try{localStorage.removeItem('vl-call')}catch{}
 if(c.uid!==state.user?.id||Date.now()-c.at>1800000||!callWith(c.room)&&(!state.caps[c.room]||!state.access.includes(c.room)))return;
 const box=$('ping'),line=el('div'),club=myClub(clubIn(c.room)),there=state.voice.filter(v=>v.room===c.room&&v.name!==state.user.name).map(v=>v.name),shut=button('×',()=>box.hidden=true);shut.setAttribute('aria-label',words('Fermer','Close','Schließen','Cerrar','Chiudi','Закрыть'));
 line.append(button(words('Rejoindre','Rejoin','Wieder beitreten','Volver','Rientra','Вернуться'),()=>{box.hidden=true;location.hash=c.room;join(c.room).catch(e=>notify(e.message))},'primary'),button(words('Non merci','No thanks','Nein danke','No, gracias','No, grazie','Нет, спасибо'),()=>box.hidden=true));
 box.replaceChildren(shut,el('b',words('Tu étais en vocal','You were in a call','Du warst im Gespräch','Estabas en una llamada','Eri in chiamata','Ты был в звонке')),el('p',(club?club.name+' · ':'')+label(c.room)+(there.length?' · '+there.slice(0,3).join(', '):'')),line);box.hidden=false
}
async function resumeCall(tries=0){
 const c=cutCall;if(!c||joined||Date.now()-c.at>120000||!callWith(c.room)&&!state.access.includes(c.room)){cutCall=null;return}
 await new Promise(done=>setTimeout(done,tries?2000:300+Math.random()*900));if(cutCall!==c||joined||!peer)return;
 try{await join(c.room,true)}catch{}
 if(joined){cutCall=null;if(c.muted&&stream?.getAudioTracks()[0]?.enabled)$('mic').click()}else if(tries<12)resumeCall(tries+1);else cutCall=null
}
async function join(target,again=false){
 if(joining||!peer)return notify('Réessaie dans un instant');
 joining=true;
 try{
  await leave();
  try{audioMeter=new AudioContext('mozInnerScreenX' in window?{}:{sampleRate:48000});audioMeter.resume().catch(()=>{})}catch{}
  let wrong;try{wrong=await prepareMic(true)}
  catch(e){await leave(false);return notify(micWhy(e))}
  const result=await api('join',{peer,room:target}).catch(e=>{throw e.status===423?Error(outWord()):e});
  if(!stream||!peer)return;
  if(audioMeter.setSinkId&&prefs.output)await audioMeter.setSinkId(prefs.output).catch(()=>{});
  if(audioMeter.state==='suspended')audioMeter.resume().catch(()=>{});
  ice=result.ice;joined=target;lastTalk=Date.now();idleTold=false;heldTold=!!(result.voice||[]).find(v=>v.id===peer)?.held;
  if(heldTold){for(const x of stream.getAudioTracks())x.enabled=false;notify(heldWord())}
  else if(!mayIn('speak',target)){for(const x of stream.getAudioTracks())x.enabled=false;for(const x of rawMic?.getAudioTracks()||[])x.enabled=false;notify(words('Ici, tu peux écouter mais pas parler.','Here you can listen but not speak.','Hier kannst du zuhören, aber nicht sprechen.','Aquí puedes escuchar pero no hablar.','Qui puoi ascoltare ma non parlare.','Здесь можно слушать, но не говорить.'))}
  roomPeers=new Set((result.voice||state.voice).filter(v=>v.room===joined&&v.id!==peer).map(v=>v.id));
  keepCall();joinChime();monitor(peer,cleanMic.stream);tick=setInterval(showLevels,65);joining=false;controls();
  if(wrong){notify(micWhy(wrong)+micHear());api('mute',{peer,muted:true}).catch(()=>{})}
  await syncPeers();for(const data of pending.splice(0))await signal(data)
 }catch(e){await leave();throw e}finally{joining=false}
}
// In a call that began without a microphone: it is asked for again.
async function lateMic(){
 const call=joined;let mic;
 try{mic=await openMic()}catch(e){return notify(micWhy(e)+micHear())}
 if(call!==joined||!gate||rawMic)return mic.getTracks().forEach(x=>x.stop());
 rawMic=mic;await wireMic();stream.getAudioTracks()[0].enabled=true;muteChime(true);controls();api('mute',{peer,muted:false}).catch(()=>{})
}
$('mic').onclick=()=>{if(joined&&heldTold)return notify(heldWord());if(joined&&!mayIn('speak',joined))return notify(words('Ici, tu peux écouter mais pas parler.','Here you can listen but not speak.','Hier kannst du zuhören, aber nicht sprechen.','Aquí puedes escuchar pero no hablar.','Qui puoi ascoltare ma non parlare.','Здесь можно слушать, но не говорить.'));if(!stream)return;if(!rawMic)return lateMic();const track=stream.getAudioTracks()[0];track.enabled=!track.enabled;rawMic.getAudioTracks()[0].enabled=track.enabled;muteChime(track.enabled);controls();api('mute',{peer,muted:!track.enabled})};
$('sound').onclick=()=>{
 const blocked=audioMeter?.state==='suspended'||[...peers.values()].some(p=>p.blocked);
 silent=blocked?false:!silent;
 muteChime(!silent);
 if(!silent)audioMeter?.resume().then(refreshSound).catch(()=>{});
 for(const p of peers.values()){p.audio.muted=silent;if(!silent)playVoice(p)}
 controls()
};
$('leave').onclick=()=>leave();
window.addEventListener('pagehide',()=>{leave(false);live?.close()});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
// Streamer mode of the launcher: names and IDs of the account, private messages and server keys are covered.
function streamer(on){document.documentElement.classList.toggle('streamer',on)}
// The VIceLink window for Windows already allows its notifications: no question to ask.
if(/ VIceLinkApp\//.test(navigator.userAgent)&&'Notification' in window&&Notification.permission==='default')Notification.requestPermission().catch(()=>{});
function notifyPrivate(from,peer){
 toast(from||'VIceLink',words('Nouveau message privé','New private message','Neue private Nachricht','Nuevo mensaje privado','Nuovo messaggio privato','Новое личное сообщение'),peer?'messages/'+peer:'messages','private')
}
// New version of the site: the page reloads by itself, never during a call or while something is being written.
const desktopApp=/ VIceLinkApp\//.test(navigator.userAgent)&&window.chrome?.webview;
const versions=html=>[...html.matchAll(/\/(?:visocial\.(?:js|css)|host-guide\.js)\?v=[\w-]+/g)].map(x=>x[0]).sort().join(' ');
const mine=versions(document.head.innerHTML);
let newer='';
function busyPage(){return joined||joining||$('modal').open||[...document.querySelectorAll('textarea,#compose input')].some(x=>x.value)}
function applyVersion(){
 if(!newer||busyPage())return;
 try{if(sessionStorage.getItem('vi-version')===newer)return;sessionStorage.setItem('vi-version',newer)}catch{return}
 location.reload()
}
async function checkVersion(){
 try{
   const res=await fetch('/visocial',{cache:'no-store'});if(!res.ok)return;
   const found=versions((await res.text()).split('</head>')[0]);
   newer=found&&found!==mine?found:'';applyVersion()
 }catch{}
}
setInterval(checkVersion,180000);setInterval(applyVersion,10000);
// A newer version of the Windows app: said at the top, on the taskbar and once in a card. It is only installed by a click.
let appNew='';
const takeUpdate=()=>joined?notify(words('Quitte d’abord le vocal.','Leave the call first.','Verlasse zuerst das Gespräch.','Sal primero de la llamada.','Esci prima dalla chiamata.','Сначала выйди из звонка.')):desktopApp.postMessage('RESTART');
function updateReady(version){
 if(navigator.userAgent.includes('VIceLinkApp/'+version))return;   // it runs already
 const first=appNew!==version;appNew=version;const update=words('Mettre à jour','Update','Aktualisieren','Actualizar','Aggiorna','Обновить');
 $('app-update')?.remove();const top=button('',takeUpdate,'primary');top.id='app-update';top.title='VIceLink '+version;top.append(icon('download'),el('span',update),el('i','1'));$('mine').prepend(top);titleCount();if(!first)return;
 const box=$('ping'),line=el('div'),later=button('×',()=>box.hidden=true);later.setAttribute('aria-label',words('Fermer','Close','Schließen','Cerrar','Chiudi','Закрыть'));line.append(button(update,takeUpdate,'primary'),button(words('Plus tard','Later','Später','Más tarde','Più tardi','Позже'),()=>box.hidden=true));
 box.replaceChildren(later,el('b',words('Nouvelle version','New version','Neue Version','Nueva versión','Nuova versione','Новая версия')+' · VIceLink '+version),el('p',words('Ça prend quelques secondes, puis VIceLink se rouvre.','It takes a few seconds, then VIceLink opens again.','Es dauert ein paar Sekunden, dann öffnet sich VIceLink wieder.','Tarda unos segundos y VIceLink se vuelve a abrir.','Bastano pochi secondi, poi VIceLink si riapre.','Это займёт несколько секунд, потом VIceLink откроется снова.')),line);box.hidden=false
}
if(desktopApp){
 let told;setInterval(()=>{const now=!!(joined||joining);if(now!==told){told=now;desktopApp.postMessage('CALL\t'+Number(now));talkTold='';tellTalk(false)}},1000);
 desktopApp.addEventListener('message',e=>{const parts=String(e.data).split('\t');if(parts[0]==='UPDATE'&&/^[\d.]{5,12}$/.test(parts[1]))updateReady(parts[1]);else appMessage(parts)});
 desktopApp.postMessage('SETTINGS')
}
// --- Options: this device --------------------------------------------------------------------------
// The account keeps the profile and the colours. What follows belongs to this PC: microphone, sounds, keys, effects.
const keep=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
const saved=(key,first)=>{try{return JSON.parse(localStorage.getItem(key))??first}catch{return first}};
let effects=saved('vi-effects',true);applyLook();
// The light under the mouse, as on the cards of the site: each panel only gets the place of the pointer.
let lightFrame=0;
document.addEventListener('pointermove',e=>{
 if(!effects||lightFrame||e.pointerType==='touch')return;
 lightFrame=requestAnimationFrame(()=>{
   lightFrame=0;
   for(let node=e.target.closest?.('.neon,.zone,.vcard,.club-card,.club-top,.club-hero,dialog');node;node=node.parentElement?.closest('.neon,dialog')){
     const box=node.getBoundingClientRect();node.style.setProperty('--x',e.clientX-box.left+'px');node.style.setProperty('--y',e.clientY-box.top+'px')
   }
 })
},{passive:true});
// A key is kept with its Windows number: the application gives the same number to Windows, whatever the keyboard.
const keyActions={mic:()=>$('mic').click(),sound:()=>$('sound').click(),leave:()=>leave()};
const keys={overlay:{vk:86,name:'V',alt:true},mic:{vk:77,name:'M',ctrl:true,shift:true},sound:{vk:68,name:'D',ctrl:true,shift:true},leave:null,...saved('vi-keys',{})};
// Alt + 6, the first key of the overlay, was nobody's choice: Alt + V takes its place (31/12/2026, the user).
if(keys.overlay?.vk===54&&keys.overlay.alt&&!keys.overlay.ctrl&&!keys.overlay.shift)keys.overlay={vk:86,name:'V',alt:true};
const aloneKeys=vk=>vk>=112&&vk<=135||[19,145,45].includes(vk);
const keyText=k=>k?[k.ctrl&&'Ctrl',k.alt&&'Alt',k.shift&&words('Maj','Shift','Umschalt','Mayús','Maiusc','Shift'),k.name].filter(Boolean).join(' + '):words('Aucun','None','Keine','Ninguno','Nessuno','Нет');
const keyRefused=new Set();
let recording=null;
document.addEventListener('keydown',e=>{
 if(recording){
   e.preventDefault();e.stopPropagation();
   if(!e.repeat&&![16,17,18,91,92].includes(e.keyCode))recording(e);
   return
 }
 if(!joined||e.repeat)return;
 for(const [name,k] of Object.entries(keys))if(name!=='overlay'&&k&&e.keyCode===k.vk&&e.ctrlKey===!!k.ctrl&&e.altKey===!!k.alt&&e.shiftKey===!!k.shift){e.preventDefault();keyActions[name]();return}
},true);
// In the application the keys also work while a game is in front. Windows only reserves them during a call.
let keysTold='';
function tellKeys(){
 if(!desktopApp)return;
 desktopApp.postMessage('LANG\t'+locale);   // the app's own notices, in the page's language
 const now=Object.keys(keyActions).map((name,i)=>{const k=joined?keys[name]:null;return ['HOTKEY',i+1,k?(k.alt?1:0)+(k.ctrl?2:0)+(k.shift?4:0):0,k?.vk||0].join('\t')});
 const over=keys.overlay;now.push(['HOTKEY',4,over?(over.alt?1:0)+(over.ctrl?2:0)+(over.shift?4:0):0,over?.vk||0].join('\t'));
 if(now.join()===keysTold)return;
 keysTold=now.join();for(const line of now)desktopApp.postMessage(line)
}
const appSettings={};if(desktopApp)tellKeys();
// The light near the clock (Windows app): bright while I speak.
let talkTold='';
function tellTalk(on){const now=joined?on?'2':'1':'0';if(desktopApp&&now!==talkTold){talkTold=now;desktopApp.postMessage('TALK\t'+now)}}
function appMessage(all){
 const [action,a,b,c,d,e,f]=all;
 if(action==='DEVICE'){if(/^[0-9a-f]{64}$/.test(a)){device=a;try{localStorage.setItem('vl-device',a)}catch{}if(state?.user)api('away',{peer:'',on:false}).catch(()=>{})}return}
 if(action==='GO'){if(a==='update')return takeUpdate();if(isPage(a)&&state?.user){$('modal').close();location.hash=a}return}
 if(action==='WEB')return webMessage([a,b,c,d,e,f]);
 if(action==='TABKEY'&&state?.user&&tabs)return tabKeys[a]?.();
 if(action==='PCM')return soundPacket(a);
 if(action==='CONTROL')return guestSays(a);
 if(action==='SOUND')return soundSays?.(a==='1');
 if(action==='SOUNDS')return $('music-list')?.fill(all.slice(1).filter(Boolean));
 if(action==='KEY'&&joined)Object.values(keyActions)[a-1]?.();
 if(action==='HOTKEY'){const name=a==='4'?'overlay':Object.keys(keyActions)[a-1];if(b==='1')keyRefused.delete(name);else{keyRefused.add(name);notify(words('Raccourci déjà pris par un autre programme : ','Shortcut already used by another program: ','Tastenkürzel wird schon von einem anderen Programm benutzt: ','Atajo ya usado por otro programa: ','Scorciatoia già usata da un altro programma: ','Сочетание уже занято другой программой: ')+keyText(keys[name]))}}
 if(action==='LIBRARY'){libraryResult(all.slice(1));return}
 if(action==='LIBFAIL'){notify(words('Lancement impossible','Could not launch','Start fehlgeschlagen','Error al iniciar','Avvio non riuscito','Ошибка запуска'));return}
 if(action==='LIBOK'){$('modal').close();return}
 if(action==='RUNNERS'){runners.told=true;setTimeout(()=>{runners.asked?.();document.querySelector('.port-need')?.draw?.()});runners.now=a||'';runners.list=all.slice(2).map(x=>x.split('|')).filter(x=>x.length===2).map(([id,file])=>({id,file}));document.querySelector('[data-runners]')?.draw();document.querySelector('.play-box')?.draw();if(exploring==='play')serversDraw();if(exploring==='library')libraryAgain();const go=$('playNow');if(go){go.hidden=directoryGame!=='gta6'||!runners.now;go.lastChild.textContent=rw('play')+' · '+runnerName(runners.list.find(r=>r.id===runners.now))}return}
 if(action==='RUNNERSFOUND'){runners.looking=false;document.querySelector('.play-box')?.draw();return}
 if(action==='PLAYING'){if(a!=='1')notify(rw('failed'));return}
 if(action==='SETTINGS'){Object.assign(appSettings,{start:a==='1',stay:b==='1',version:c,over:all[4]!==undefined?all[4]==='1':null});$('app-options')?.redraw()}
}
// --- Microphone and sound. Works during a call, or alone with a test where one hears oneself.
let testing=false;
function stopTest(){if(testing){testing=false;leave(false)}}
async function testMic(){
 if(joined||joining||testing)return;
 testing=true;
 try{
   try{audioMeter=new AudioContext('mozInnerScreenX' in window?{}:{sampleRate:48000});await audioMeter.resume()}catch{}
   if(audioMeter?.setSinkId&&prefs.output)await audioMeter.setSinkId(prefs.output).catch(()=>{});
   await prepareMic();if(!testing)return leave(false);
   gate.connect(audioMeter.destination);monitor(peer,cleanMic.stream);clearInterval(tick);tick=setInterval(showLevels,65)
 }catch(e){stopTest();notify(micWhy(e))}
}
async function useMic(source,noise){
 const before={...prefs};Object.assign(prefs,{mic:source,noise});
 if(rawMic)try{
   const current=rawMic,next=await captureMic(source);
   if(current!==rawMic){next.getTracks().forEach(x=>x.stop());return}
   next.getAudioTracks()[0].enabled=current.getAudioTracks()[0].enabled;
   rawMic=next;await wireMic();current.getTracks().forEach(x=>x.stop());
   if(noise&&!denoiser)notify(words('Réduction de bruit indisponible sur ce navigateur','Noise reduction unavailable in this browser','Rauschunterdrückung in diesem Browser nicht verfügbar','Reducción de ruido no disponible en este navegador','Riduzione del rumore non disponibile in questo browser','Шумоподавление недоступно в этом браузере'))
 }catch(e){Object.assign(prefs,before);throw e}
 keep('vi-mic',source);keep('vi-noise',noise?'on':'off');if(joined&&!rawMic)await lateMic()
}
async function useOutput(target){
 const audio=[...Array.from(peers.values(),p=>p.audio),...document.querySelectorAll('#screens video')];
 try{await Promise.all([...audio,new Audio()].map(x=>x.setSinkId(target)))}
 catch(e){await Promise.allSettled(audio.map(x=>x.setSinkId(prefs.output)));throw e}
 if(audioMeter?.setSinkId)await audioMeter.setSinkId(target).catch(()=>{});
 prefs.output=target;keep('vi-output',target)
}
async function voiceOptions(page,field){
 const box=el('div','','account-page');page.append(box);
 async function draw(){
   const devices=await navigator.mediaDevices?.enumerateDevices().catch(()=>[])||[];
   if(!box.isConnected&&box.childElementCount)return;
   const refused=e=>{notify('Connexion audio impossible.');draw()};
   const select=(kind,title,value,fn)=>{
     const list=el('select');list.name=kind;list.setAttribute('aria-label',title);
     list.append(new Option(words('Par défaut','Default','Standard','Predeterminado','Predefinito','По умолчанию'),''));
     for(const d of devices.filter(d=>d.kind===kind&&d.deviceId&&d.deviceId!=='default'))list.append(new Option(d.label||title+' '+list.length,d.deviceId));
     list.value=value;if(list.selectedIndex<0)list.value='';list.onchange=()=>fn(list.value).catch(refused);return list
   };
   const micTitle=t('Micro'),outTitle=words('Sortie audio','Audio output','Audioausgabe','Salida de audio','Uscita audio','Аудиовыход');
   const mic=select('audioinput',micTitle,prefs.mic,v=>useMic(v,prefs.noise)),sink=select('audiooutput',outTitle,prefs.output,useOutput);sink.disabled=!HTMLMediaElement.prototype.setSinkId;
   const range=el('input'),bar=el('meter'),caption=el('b'),level=el('div','','account-field');
   range.type='range';range.min=-80;range.max=0;range.value=prefs.level;bar.min=-80;bar.max=0;bar.value=-80;bar.id='mic-level';
   range.oninput=()=>{prefs.level=Number(range.value);keep('vi-level',range.value);caption.textContent=words('Seuil du micro','Mic threshold','Mikrofonschwelle','Umbral del micro','Soglia microfono','Порог микрофона')+' · '+range.value+' dB';range.setAttribute('aria-label',caption.textContent);gate?.port.postMessage(prefs.level)};range.oninput();
   level.append(caption,range,bar,el('p',words('En dessous de ce niveau, ton micro n’envoie rien.','Below this level, your mic sends nothing.','Unterhalb dieses Pegels sendet dein Mikro nichts.','Por debajo de este nivel tu micro no envía nada.','Sotto questo livello il microfono non invia nulla.','Ниже этого уровня микрофон ничего не передаёт.')));
   const noise=toggleLine(words('Réduire les bruits de fond','Reduce background noise','Hintergrundgeräusche reduzieren','Reducir el ruido de fondo','Riduci i rumori di fondo','Убирать фоновый шум'),prefs.noise,on=>useMic(prefs.mic,on).catch(refused));noise.lastChild.id='noise';
   const volume=el('input');volume.type='range';volume.min=0;volume.max=100;volume.value=Math.round(prefs.volume*100);
   const volumeBox=field('',volume),said=volumeBox.firstChild;
   volume.oninput=()=>{prefs.volume=volume.value/100;keep('vi-volume',prefs.volume);said.textContent=words('Volume des voix','Voice volume','Lautstärke der Stimmen','Volumen de las voces','Volume delle voci','Громкость голосов')+' · '+volume.value+' %';volume.setAttribute('aria-label',said.textContent);for(const p of peers.values())p.audio.volume=prefs.volume};volume.oninput();
   const nodes=[field(micTitle,mic),field(outTitle,sink),volumeBox,noise,level];
   if(!joined){
     const test=button('',async()=>{if(testing)stopTest();else await testMic();draw()},testing?'danger':'primary');
     test.append(icon(testing?'off':'mic'),testing?words('Arrêter le test','Stop the test','Test beenden','Detener la prueba','Ferma il test','Остановить проверку'):words('Tester mon micro','Test my mic','Mikro testen','Probar mi micro','Prova il microfono','Проверить микрофон'));
     nodes.push(field(words('Test','Test','Test','Prueba','Test','Проверка'),test,el('p',words('Tu t’entends parler. Mets un casque pour éviter l’écho.','You hear yourself. Wear headphones to avoid echo.','Du hörst dich selbst. Mit Kopfhörern gibt es kein Echo.','Te oyes hablar. Usa auriculares para evitar el eco.','Senti la tua voce. Usa le cuffie per evitare l’eco.','Ты слышишь себя. Надень наушники, чтобы не было эха.'))))
   }
   box.replaceChildren(...nodes)
 }
 await draw()
}
function toggleLine(title,on,fn,note){
 const l=el('label','','switch'),text=el('span'),i=el('input');text.append(el('b',title));if(note)text.append(el('small',note));
 i.type='checkbox';i.setAttribute('role','switch');i.checked=on;i.onchange=()=>fn(i.checked);l.append(text,i);return l
}
function noticeOptions(page,field){
 const can='Notification' in window,state=can?Notification.permission:'denied';
 page.append(toggleLine(words('Sons de VIceLink','VIceLink sounds','VIceLink-Töne','Sonidos de VIceLink','Suoni di VIceLink','Звуки VIceLink'),alertsEnabled,()=>{$('alerts').click();if(alertsEnabled)setTimeout(joinChime,60)},words('Message reçu, arrivée et départ dans un vocal, micro coupé ou rétabli.','New message, people joining and leaving voice, mic muted or back.','Neue Nachricht, Beitritt und Verlassen im Sprachraum, Mikro aus oder an.','Mensaje nuevo, entradas y salidas de voz, micro silenciado o activo.','Nuovo messaggio, ingressi e uscite dal vocale, microfono muto o attivo.','Новое сообщение, вход и выход из голосового, микрофон выключен или включён.')));
 const text=state==='granted'?words('Activées. Elles arrivent quand la fenêtre n’est pas devant toi.','On. They come when the window is not in front of you.','An. Sie kommen, wenn das Fenster nicht vor dir ist.','Activadas. Llegan cuando la ventana no está delante.','Attive. Arrivano quando la finestra non è in primo piano.','Включены. Приходят, когда окно не перед тобой.')
   :state==='denied'?words('Bloquées dans les réglages de ton navigateur.','Blocked in your browser settings.','In den Browser-Einstellungen blockiert.','Bloqueadas en los ajustes del navegador.','Bloccate nelle impostazioni del browser.','Заблокированы в настройках браузера.')
   :words('Pas encore autorisées.','Not allowed yet.','Noch nicht erlaubt.','Aún no permitidas.','Non ancora consentite.','Пока не разрешены.');
 const box=field(words('Notifications Windows','Windows notifications','Windows-Benachrichtigungen','Notificaciones de Windows','Notifiche di Windows','Уведомления Windows'),el('p',text));
 if(state==='default'){const b=button('',async()=>{await Notification.requestPermission();settingsPanel('notices')},'primary');b.textContent=words('Autoriser','Allow','Erlauben','Permitir','Consenti','Разрешить');box.append(b)}
 page.append(box)
}
function keyOptions(page){
 const list=el('div','','club-rows');
 for(const [name,title] of [...(appSince(1,4,33)?[['overlay','Overlay VIceLink']]:[]),['mic',words('Couper ou rétablir mon micro','Mute or unmute my mic','Mikro stummschalten oder einschalten','Silenciar o activar mi micro','Muto o attivo il microfono','Выключить или включить микрофон')],['sound',words('Couper ou rétablir le son','Deafen or undeafen','Ton aus- oder einschalten','Silenciar o activar el sonido','Audio muto o attivo','Выключить или включить звук')],['leave',words('Quitter le vocal','Leave voice','Sprachraum verlassen','Salir de la voz','Lascia il vocale','Выйти из голосового')]]){
   const row=el('div','','club-row key-row'),b=button('',()=>{
     b.textContent=words('Appuie sur les touches…','Press the keys…','Tasten drücken…','Pulsa las teclas…','Premi i tasti…','Нажми клавиши…');b.classList.add('recording');
     const stop=()=>{recording=null;b.classList.remove('recording');b.textContent=keyText(keys[name])};b.onblur=stop;
     recording=e=>{
       if(e.keyCode===27)return stop();
       if(!e.ctrlKey&&!e.altKey&&!aloneKeys(e.keyCode))return notify(words('Ajoute Ctrl, Alt ou Maj, ou choisis une touche F1 à F24.','Add Ctrl, Alt or Shift, or choose a key from F1 to F24.','Nimm Strg, Alt oder Umschalt dazu, oder eine Taste von F1 bis F24.','Añade Ctrl, Alt o Mayús, o elige una tecla de F1 a F24.','Aggiungi Ctrl, Alt o Maiusc, oppure scegli un tasto da F1 a F24.','Добавь Ctrl, Alt или Shift либо выбери клавишу F1–F24.'));
       const k={vk:e.keyCode,name:e.key.length===1?e.key.toUpperCase():e.key,ctrl:e.ctrlKey,alt:e.altKey,shift:e.shiftKey};
       for(const other in keys)if(other!==name&&keys[other]&&keyText(keys[other])===keyText(k))keys[other]=null;
       keys[name]=k;keep('vi-keys',JSON.stringify(keys));stop();tellKeys();settingsPanel('keys')
     }
   },'key');
   b.textContent=keyText(keys[name]);b.setAttribute('aria-label',title+' · '+keyText(keys[name]));
   row.append(el('b',title),b,ico('Supprimer','remove',()=>{keys[name]=null;keep('vi-keys',JSON.stringify(keys));tellKeys();settingsPanel('keys')}));list.append(row)
 }
 page.append(list,el('p',desktopApp?words('Pendant un vocal, ils marchent aussi quand un jeu ou un autre programme est devant.','During a call they also work while a game or another program is in front.','Im Sprachraum funktionieren sie auch, wenn ein Spiel oder ein anderes Programm vorn ist.','Durante la voz también funcionan con un juego u otro programa delante.','Durante il vocale funzionano anche con un gioco o un altro programma in primo piano.','Во время разговора они работают и поверх игры или другой программы.')
   :words('Dans le navigateur, ils marchent quand la page VIceLink est devant. Avec l’application Windows, ils marchent aussi en jeu.','In the browser they work while the VIceLink page is in front. With the Windows app they also work in game.','Im Browser funktionieren sie, wenn die VIceLink-Seite vorn ist. Mit der Windows-App auch im Spiel.','En el navegador funcionan con la página VIceLink delante. Con la aplicación de Windows, también en el juego.','Nel browser funzionano con la pagina VIceLink in primo piano. Con l’app Windows anche in gioco.','В браузере они работают, когда страница VIceLink перед тобой. В приложении для Windows — и в игре.')));
}
function appOptions(page){
 const box=el('div','','account-page');box.id='app-options';page.append(box);
 box.redraw=()=>{
   if(!desktopApp){const a=link('','/Vimp/Download/VIceLink-Setup.exe','primary');a.textContent=words('Télécharger l’application','Download the app','App herunterladen','Descargar la aplicación','Scarica l’app','Скачать приложение');
     return box.replaceChildren(el('p',words('Avec l’application, VIceLink a sa propre fenêtre, démarre avec Windows et tes raccourcis marchent aussi en jeu.','With the app, VIceLink has its own window, starts with Windows, and your shortcuts also work in game.','Mit der App hat VIceLink ein eigenes Fenster, startet mit Windows, und deine Tastenkürzel gehen auch im Spiel.','Con la aplicación, VIceLink tiene su ventana, arranca con Windows y tus atajos funcionan también en el juego.','Con l’app, VIceLink ha una sua finestra, parte con Windows e le scorciatoie funzionano anche in gioco.','В приложении у VIceLink своё окно, запуск вместе с Windows, а сочетания клавиш работают и в игре.')),a)}
   if(!appSettings.version)return box.replaceChildren(el('p',words('Ces réglages arrivent avec la prochaine version de l’application. Elle s’installe toute seule.','These settings come with the next version of the app. It installs by itself.','Diese Einstellungen kommen mit der nächsten Version der App. Sie installiert sich selbst.','Estos ajustes llegan con la próxima versión de la aplicación. Se instala sola.','Queste impostazioni arrivano con la prossima versione dell’app. Si installa da sola.','Эти настройки появятся в следующей версии приложения. Она установится сама.')));
   box.replaceChildren(
     toggleLine(words('Démarrer avec Windows','Start with Windows','Mit Windows starten','Iniciar con Windows','Avvia con Windows','Запускать вместе с Windows'),appSettings.start,on=>desktopApp.postMessage('OPTION\tstart\t'+Number(on)),words('VIceLink s’ouvre en silence, à côté de l’horloge.','VIceLink opens quietly, next to the clock.','VIceLink öffnet sich leise neben der Uhr.','VIceLink se abre en silencio, junto al reloj.','VIceLink si apre in silenzio, vicino all’orologio.','VIceLink тихо откроется рядом с часами.')),
     toggleLine(words('Rester ouvert quand je ferme la fenêtre','Stay open when I close the window','Geöffnet bleiben, wenn ich das Fenster schließe','Seguir abierto al cerrar la ventana','Resta aperto quando chiudo la finestra','Оставаться открытым после закрытия окна'),appSettings.stay,on=>desktopApp.postMessage('OPTION\tstay\t'+Number(on)),words('Tu continues à recevoir les messages et le vocal n’est pas coupé.','You keep getting messages and voice is not cut.','Du bekommst weiter Nachrichten und der Sprachraum bleibt aktiv.','Sigues recibiendo mensajes y la voz no se corta.','Continui a ricevere messaggi e il vocale non si interrompe.','Сообщения продолжат приходить, голос не прервётся.')),
     ...(appSettings.over===null||appSettings.over===undefined?[]:[toggleLine(words('VIceLink par-dessus le jeu','VIceLink over the game','VIceLink über dem Spiel','VIceLink encima del juego','VIceLink sopra il gioco','VIceLink поверх игры'),appSettings.over,on=>desktopApp.postMessage('OPTION\toverlay\t'+Number(on)),words('Pour tous les jeux en mode sans bordure. Choisis la touche dans les options de raccourcis. Avec VI-Engine, c’est la touche choisie dans son launcher.','Works with every port, with the game in borderless full screen. Nothing is added to the game. With VI-Engine, it is the key chosen in its launcher.','Funktioniert mit jedem Port, Spiel im randlosen Vollbild. Am Spiel wird nichts geändert. Mit VI-Engine gilt die Taste aus dessen Launcher.','Funciona con todos los ports, con el juego en pantalla completa sin bordes. No se añade nada al juego. Con VI-Engine, es la tecla elegida en su launcher.','Funziona con tutti i port, con il gioco a schermo intero senza bordi. Non si aggiunge nulla al gioco. Con VI-Engine vale il tasto scelto nel suo launcher.','Работает с любым портом, если игра в окне без рамок. К игре ничего не добавляется. С VI-Engine действует клавиша из его лаунчера.'))]),
     ...(webTabs?[toggleLine(tw('inside'),localStorage.getItem('vl-links')==='inside',on=>localStorage.setItem('vl-links',on?'inside':'outside'),tw('insideNote'))]:[]),
     el('p','VIceLink '+appSettings.version+' · '+words('les mises à jour te sont proposées à l’ouverture','updates are offered when it opens','Updates installieren sich selbst','las actualizaciones se instalan solas','gli aggiornamenti si installano da soli','обновления ставятся сами')),(()=>{const a=link(words('Mentions légales et confidentialité','Legal notice and privacy','Impressum und Datenschutz','Aviso legal y privacidad','Note legali e privacy','Правовая информация и конфиденциальность'),'/legal.html');a.target='_blank';return a})())
 };
 box.redraw();if(desktopApp)desktopApp.postMessage('SETTINGS')
}
// --- Communities ----------------------------------------------------------------------------------
// The band under the menu holds VIceLink itself and the communities of the account. The channels of a community
// ("c12-abcdefgh") go through the same chat and the same voice as the others: only the lists around them change.
const clubWords={
 explore:['Communautés','Communities','Communitys','Comunidades','Community','Сообщества'],
 pinned:['Épinglée','Pinned','Angeheftet','Fijada','In evidenza','Закреплено'],official:['Officielle','Official','Offiziell','Oficial','Ufficiale','Официальное'],
 homeText:['La communauté officielle de VI-Engine et VIceLink : annonces, aide, mods, captures et vocaux. Tu y entres et tu en sors quand tu veux.','The official community of VI-Engine and VIceLink: news, help, mods, screenshots and voice rooms. Come in and leave whenever you like.','Die offizielle Community von VI-Engine und VIceLink: Neuigkeiten, Hilfe, Mods, Screenshots und Sprachkanäle. Komm und geh, wann du willst.','La comunidad oficial de VI-Engine y VIceLink: novedades, ayuda, mods, capturas y voz. Entra y sal cuando quieras.','La community ufficiale di VI-Engine e VIceLink: novità, aiuto, mod, schermate e canali vocali. Entri ed esci quando vuoi.','Официальное сообщество VI-Engine и VIceLink: новости, помощь, моды, скриншоты и голосовые каналы. Входи и выходи, когда захочешь.'],
 homeOnly:['Rejoins la communauté VIceLink pour voir ce salon.','Join the VIceLink community to see this channel.','Tritt der VIceLink-Community bei, um diesen Kanal zu sehen.','Únete a la comunidad VIceLink para ver este canal.','Entra nella community VIceLink per vedere questo canale.','Вступи в сообщество VIceLink, чтобы увидеть этот канал.'],
 create:['Créer','Create','Erstellen','Crear','Crea','Создать'],
 heroTitle:['Trouve ta communauté','Find your community','Finde deine Community','Encuentra tu comunidad','Trova la tua community','Найди своё сообщество'],
 heroText:['Rejoins celles qui te plaisent, ou ouvre la tienne en une minute.','Join the ones you like, or open your own in a minute.','Tritt denen bei, die dir gefallen, oder eröffne in einer Minute deine eigene.','Únete a las que te gusten o abre la tuya en un minuto.','Entra in quelle che ti piacciono o apri la tua in un minuto.','Вступай в те, что нравятся, или открой своё за минуту.'],
 createLong:['Créer ma communauté','Create my community','Meine Community erstellen','Crear mi comunidad','Crea la mia community','Создать сообщество'],
 search:['Rechercher une communauté','Search communities','Community suchen','Buscar una comunidad','Cerca una community','Найти сообщество'],
 haveCode:['ID ou lien d’invitation','Invite ID or link','Einladungs-ID oder Link','ID o enlace de invitación','ID o link d’invito','ID или ссылка-приглашение'],
 join:['Rejoindre','Join','Beitreten','Unirme','Entra','Вступить'],
 open:['Ouvrir','Open','Öffnen','Abrir','Apri','Открыть'],
 popular:['Les plus suivies','Most popular','Beliebteste','Más populares','Più popolari','Популярные'],
 recent:['Les plus récentes','Newest','Neueste','Más recientes','Più recenti','Новые'],
 all:['Toutes','All','Alle','Todas','Tutte','Все'],
 more:['Voir plus','Show more','Mehr anzeigen','Ver más','Mostra altre','Показать ещё'],
 none:['Aucune communauté ici pour l’instant. Ouvre la première !','No community here yet. Open the first one!','Hier gibt es noch keine Community. Eröffne die erste!','Aún no hay comunidades aquí. ¡Abre la primera!','Ancora nessuna community qui. Apri la prima!','Здесь пока нет сообществ. Открой первое!'],
 members:['membres','members','Mitglieder','miembros','membri','участников'],
 member1:['membre','member','Mitglied','miembro','membro','участник'],
 online:['en ligne','online','online','en línea','online','в сети'],
 name:['Nom','Name','Name','Nombre','Nome','Название'],
 namePlace:['Les Pilotes de Vice City','Vice City Drivers','Vice City Fahrer','Pilotos de Vice City','Piloti di Vice City','Гонщики Вайс-Сити'],
 about:['Description','Description','Beschreibung','Descripción','Descrizione','Описание'],
 aboutPlace:['Dis en une ou deux phrases ce qu’on y fait.','Say in a sentence or two what happens there.','Sag in ein, zwei Sätzen, worum es geht.','Di en una o dos frases qué se hace allí.','Di’ in una o due frasi cosa si fa.','Расскажи в двух фразах, чем вы занимаетесь.'],
 kind:['Thème','Topic','Thema','Tema','Tema','Тема'],
 who:['Qui peut entrer ?','Who can come in?','Wer darf rein?','¿Quién puede entrar?','Chi può entrare?','Кто может войти?'],
 public:['Publique','Public','Öffentlich','Pública','Pubblica','Открытое'],
 publicText:['Visible dans la page Communautés. Tout le monde peut entrer.','Listed on the Communities page. Anyone can come in.','Auf der Seite Communitys sichtbar. Jeder kann beitreten.','Visible en la página Comunidades. Cualquiera puede entrar.','Visibile nella pagina Community. Chiunque può entrare.','Видно на странице «Сообщества». Войти может любой.'],
 private:['Privée','Private','Privat','Privada','Privata','Закрытое'],
 privateText:['Invisible dans la page Communautés. On entre avec ton ID ou ton lien.','Not listed on the Communities page. People need your ID or link.','Nicht auf der Seite Communitys. Nur mit deiner ID oder deinem Link.','No aparece en la página Comunidades. Se entra con tu ID o enlace.','Non appare nella pagina Community. Si entra con il tuo ID o link.','Нет на странице «Сообщества». Войти можно по твоему ID или ссылке.'],
 colour:['Couleur','Color','Farbe','Color','Colore','Цвет'],
 pictures:['Images','Pictures','Bilder','Imágenes','Immagini','Изображения'],
 icon:['Choisir un logo','Choose a logo','Logo wählen','Elegir un logo','Scegli un logo','Выбрать логотип'],
 banner:['Choisir une bannière','Choose a cover','Banner wählen','Elegir una portada','Scegli una copertina','Выбрать обложку'],
 clear:['Retirer','Remove','Entfernen','Quitar','Rimuovi','Убрать'],
 preview:['Aperçu','Preview','Vorschau','Vista previa','Anteprima','Предпросмотр'],
 rooms3:['général|annonces|Vocal|Salons|Modérateur','general|announcements|Voice|Channels|Moderator','allgemein|ankündigungen|Sprache|Kanäle|Moderator','general|anuncios|Voz|Canales|Moderador','generale|annunci|Voce|Canali|Moderatore','общий|объявления|Голос|Каналы|Модератор'],
 starts:['Elle s’ouvre avec un salon écrit, un salon d’annonces et un vocal. Tu en ajoutes d’autres ensuite.','It opens with a text channel, an announcements channel and a voice room. You can add more later.','Sie startet mit einem Textkanal, einem Ankündigungskanal und einem Sprachraum. Weitere kannst du später hinzufügen.','Se abre con un canal de texto, uno de anuncios y uno de voz. Luego puedes añadir más.','Si apre con un canale testuale, uno per gli annunci e uno vocale. Potrai aggiungerne altri.','Сначала есть текстовый канал, канал объявлений и голосовой. Потом можно добавить другие.'],
 ready:['Ta communauté est ouverte','Your community is open','Deine Community ist offen','Tu comunidad está abierta','La tua community è aperta','Твоё сообщество открыто'],
 readyText:['Partage l’ID ou le lien pour faire entrer tes amis.','Share the ID or the link to bring your friends in.','Teile die ID oder den Link, um Freunde einzuladen.','Comparte el ID o el enlace para invitar a tus amigos.','Condividi l’ID o il link per far entrare i tuoi amici.','Поделись ID или ссылкой, чтобы позвать друзей.'],
 enter:['Entrer','Go in','Hinein','Entrar','Entra','Войти'],
 invite:['Inviter','Invite','Einladen','Invitar','Invita','Пригласить'],
 invitation:['Invitation','Invite','Einladung','Invitación','Invito','Приглашение'],
 centre:['Gérer {0}','Manage {0}','{0} verwalten','Gestionar {0}','Gestisci {0}','Управление: {0}'],changeBanner:['Changer la bannière','Change the banner','Banner ändern','Cambiar el banner','Cambia banner','Сменить баннер'],changeLogo:['Changer le logo','Change the logo','Logo ändern','Cambiar el logo','Cambia logo','Сменить логотип'],
 newGroup:['Nouvelle catégorie…','New category…','Neue Kategorie…','Nueva categoría…','Nuova categoria…','Новая категория…'],picHint:['Clique sur une image pour la changer.','Click a picture to change it.','Klicke auf ein Bild, um es zu ändern.','Haz clic en una imagen para cambiarla.','Clicca su un’immagine per cambiarla.','Нажми на картинку, чтобы сменить её.'],
 homeLook:['Cette bannière apparaît en haut de la page Communautés.','This banner appears at the top of the Communities page.','Dieses Banner erscheint oben auf der Seite Communitys.','Este banner aparece arriba en la página Comunidades.','Questo banner appare in cima alla pagina Community.','Этот баннер виден вверху страницы «Сообщества».'],
 manage:['Gérer','Manage','Verwalten','Gestionar','Gestisci','Управление'],
 infos:['Infos','Info','Infos','Info','Info','Инфо'],
 id:['ID de la communauté','Community ID','Community-ID','ID de la comunidad','ID della community','ID сообщества'],
 link:['Lien d’invitation','Invite link','Einladungslink','Enlace de invitación','Link d’invito','Ссылка-приглашение'],
 newId:['Changer l’ID','Change the ID','ID ändern','Cambiar el ID','Cambia ID','Сменить ID'],
 newIdAsk:['L’ancien ID et l’ancien lien ne marcheront plus. Continuer ?','The old ID and link will stop working. Continue?','Die alte ID und der alte Link funktionieren dann nicht mehr. Fortfahren?','El ID y el enlace antiguos dejarán de funcionar. ¿Continuar?','Il vecchio ID e il vecchio link non funzioneranno più. Continuare?','Старые ID и ссылка перестанут работать. Продолжить?'],
 temp:['Invitation limitée','Limited invite','Begrenzte Einladung','Invitación limitada','Invito limitato','Ограниченное приглашение'],
 tempText:['Pour une seule personne, ou pour une soirée.','For one person, or for one evening.','Für eine Person oder einen Abend.','Para una sola persona o para una noche.','Per una sola persona o per una serata.','Для одного человека или на один вечер.'],
 lasts:['Durée','Lasts','Dauer','Duración','Durata','Срок'],uses:['Utilisations','Uses','Nutzungen','Usos','Utilizzi','Использований'],
 forever:['Sans limite','No limit','Unbegrenzt','Sin límite','Senza limiti','Без ограничений'],
 hour:['1 heure','1 hour','1 Stunde','1 hora','1 ora','1 час'],day:['1 jour','1 day','1 Tag','1 día','1 giorno','1 день'],week:['7 jours','7 days','7 Tage','7 días','7 giorni','7 дней'],month:['30 jours','30 days','30 Tage','30 días','30 giorni','30 дней'],
 makeInvite:['Créer l’invitation','Create the invite','Einladung erstellen','Crear la invitación','Crea l’invito','Создать приглашение'],
 anyInvite:['Tous les membres peuvent inviter','All members can invite','Alle Mitglieder dürfen einladen','Todos los miembros pueden invitar','Tutti i membri possono invitare','Приглашать могут все участники'],
 used:['utilisée','used','genutzt','usada','usato','использовано'],
 until:['jusqu’au','until','bis','hasta el','fino al','до'],
 tabBots:['Bots','Bots','Bots','Bots','Bot','Боты'],tabSmiles:['Emojis et stickers','Emojis and stickers','Emojis und Sticker','Emojis y stickers','Emoji e sticker','Эмодзи и стикеры'],tabLook:['Apparence','Look','Aussehen','Aspecto','Aspetto','Вид'],tabRooms:['Salons','Channels','Kanäle','Canales','Canali','Каналы'],tabPeople:['Membres','Members','Mitglieder','Miembros','Membri','Участники'],tabInvites:['Invitations','Invites','Einladungen','Invitaciones','Inviti','Приглашения'],tabMore:['Plus','More','Mehr','Más','Altro','Ещё'],
 addRoom:['Ajouter un salon','Add a channel','Kanal hinzufügen','Añadir un canal','Aggiungi un canale','Добавить канал'],
 text:['Écrit','Text','Text','Texto','Testo','Текст'],voice:['Vocal','Voice','Sprache','Voz','Voce','Голос'],
 seats:['Places','Seats','Plätze','Plazas','Posti','Мест'],
 locked:['Salon d’annonces : seuls les rôles autorisés écrivent','Announcements: only allowed roles can write','Ankündigungen: nur erlaubte Rollen schreiben','Anuncios: solo escriben los roles autorizados','Annunci: scrivono solo i ruoli autorizzati','Объявления: пишут только разрешённые роли'],
 group:['Catégorie','Category','Kategorie','Categoría','Categoria','Категория'],addGroup:['Ajouter une catégorie','Add a category','Kategorie hinzufügen','Añadir una categoría','Aggiungi una categoria','Добавить категорию'],
 fullGroup:['Déplace ou supprime d’abord ses salons.','Move or delete its channels first.','Verschiebe oder lösche zuerst ihre Kanäle.','Mueve o elimina antes sus canales.','Prima sposta o elimina i suoi canali.','Сначала перенеси или удали её каналы.'],
 sees:['Qui voit ce salon ?','Who sees this channel?','Wer sieht diesen Kanal?','¿Quién ve este canal?','Chi vede questo canale?','Кто видит этот канал?'],
 picture:['Changer l’image','Change the picture','Bild ändern','Cambiar la imagen','Cambia immagine','Сменить картинку'],choosePic:['Choisir une image','Choose a picture','Bild wählen','Elegir una imagen','Scegli un’immagine','Выбрать картинку'],
 firstPic:['Remettre l’image d’origine','Back to the original picture','Originalbild wiederherstellen','Volver a la imagen original','Ripristina l’immagine originale','Вернуть исходную картинку'],
 picSmall:['JPG, PNG, WebP ou GIF. Les GIF animés restent animés jusqu’à 2 Mo.','JPG, PNG, WebP or GIF. Animated GIFs keep moving up to 2 MB.','JPG, PNG, WebP oder GIF. Animierte GIFs bleiben bis 2 MB animiert.','JPG, PNG, WebP o GIF. Los GIF animados siguen animados hasta 2 MB.','JPG, PNG, WebP o GIF. Le GIF animate restano animate fino a 2 MB.','JPG, PNG, WebP или GIF. Анимация GIF сохраняется до 2 МБ.'],
 picNote:['JPG, PNG, WebP, GIF (100 Mo) ou vidéo MP4, MOV, WebM (150 Mo). Une vidéo tourne en boucle, sans le son.','JPG, PNG, WebP, GIF (100 MB) or MP4, MOV, WebM video (150 MB). A video loops without sound.','JPG, PNG, WebP, GIF (100 MB) oder Video als MP4, MOV, WebM (150 MB). Ein Video läuft in Schleife ohne Ton.','JPG, PNG, WebP, GIF (100 MB) o vídeo MP4, MOV, WebM (150 MB). El vídeo se repite sin sonido.','JPG, PNG, WebP, GIF (100 MB) o video MP4, MOV, WebM (150 MB). Il video va in loop senza audio.','JPG, PNG, WebP, GIF (100 МБ) или видео MP4, MOV, WebM (150 МБ). Видео идёт по кругу без звука.'],
 editRooms:['Modifier les salons','Edit the channels','Kanäle bearbeiten','Modificar los canales','Modifica i canali','Изменить каналы'],
 tabRoles:['Rôles','Roles','Rollen','Roles','Ruoli','Роли'],role:['Rôle','Role','Rolle','Rol','Ruolo','Роль'],addRole:['Créer un rôle','Create a role','Rolle erstellen','Crear un rol','Crea un ruolo','Создать роль'],
 rolePlace:['Pilote, VIP, Staff…','Driver, VIP, Staff…','Fahrer, VIP, Team…','Piloto, VIP, Staff…','Pilota, VIP, Staff…','Гонщик, VIP, Стафф…'],
 rightsOf:['Ce rôle peut','This role can','Diese Rolle darf','Este rol puede','Questo ruolo può','Эта роль может'],
 moderate:['Supprimer des messages, exclure et bannir','Delete messages, kick and ban','Nachrichten löschen, entfernen und bannen','Eliminar mensajes, expulsar y banear','Eliminare messaggi, espellere e bannare','Удалять сообщения, исключать и банить'],
 rooms:['Gérer les salons, les catégories et leurs images','Manage channels, categories and their pictures','Kanäle, Kategorien und ihre Bilder verwalten','Gestionar canales, categorías y sus imágenes','Gestire canali, categorie e immagini','Управлять каналами, категориями и картинками'],
 look:['Changer le nom, la description et les images','Change the name, description and pictures','Name, Beschreibung und Bilder ändern','Cambiar el nombre, la descripción y las imágenes','Cambiare nome, descrizione e immagini','Менять название, описание и картинки'],
 inviting:['Créer et retirer des invitations','Create and remove invites','Einladungen erstellen und entfernen','Crear y quitar invitaciones','Creare e rimuovere inviti','Создавать и удалять приглашения'],
 announce:['Écrire dans les salons d’annonces','Write in announcement channels','In Ankündigungskanälen schreiben','Escribir en los canales de anuncios','Scrivere nei canali di annunci','Писать в каналах объявлений'],
 dropRole:['Supprimer ce rôle ?','Delete this role?','Diese Rolle löschen?','¿Eliminar este rol?','Eliminare questo ruolo?','Удалить эту роль?'],
 founderAll:['Tu as tous les droits. Les rôles se donnent dans l’onglet Membres.','You have every right. Give roles in the Members tab.','Du hast alle Rechte. Rollen vergibst du im Tab Mitglieder.','Tienes todos los derechos. Los roles se dan en Miembros.','Hai tutti i permessi. I ruoli si assegnano in Membri.','У тебя все права. Роли выдаются на вкладке участников.'],
 up:['Monter','Move up','Nach oben','Subir','Sposta su','Выше'],down:['Descendre','Move down','Nach unten','Bajar','Sposta giù','Ниже'],
 dropRoom:['Supprimer ce salon et tous ses messages ?','Delete this channel and all its messages?','Diesen Kanal mit allen Nachrichten löschen?','¿Eliminar este canal y todos sus mensajes?','Eliminare questo canale e tutti i messaggi?','Удалить канал и все сообщения?'],
 owner:['Créateur','Founder','Gründer','Fundador','Fondatore','Основатель'],
 kick:['Exclure','Kick','Entfernen','Expulsar','Espelli','Исключить'],ban:['Bannir','Ban','Bannen','Banear','Banna','Забанить'],unban:['Débannir','Unban','Entbannen','Desbanear','Togli il ban','Разбанить'],
 give:['Donner la communauté','Hand over the community','Community übergeben','Ceder la comunidad','Cedi la community','Передать сообщество'],banned:['Bannis','Banned','Gebannt','Baneados','Bannati','Забанены'],
 leave:['Quitter la communauté','Leave the community','Community verlassen','Salir de la comunidad','Lascia la community','Покинуть сообщество'],
 ownerLeaves:['Tu peux supprimer la communauté quand tu veux, sans la donner à personne. Ses salons et ses messages sont effacés pour tout le monde. Pour partir sans l’effacer, donne-la à un membre dans l’onglet Membres.','You can delete the community whenever you want, without handing it over. Its channels and messages are erased for everyone. To leave without erasing it, give it to a member in the Members tab.','Du kannst die Community jederzeit löschen, ohne sie zu übergeben. Ihre Kanäle und Nachrichten werden für alle gelöscht. Um zu gehen, ohne sie zu löschen, übergib sie im Tab Mitglieder.','Puedes eliminar la comunidad cuando quieras, sin cederla a nadie. Sus canales y mensajes se borran para todos. Para salir sin borrarla, cédela a un miembro en la pestaña Miembros.','Puoi eliminare la community quando vuoi, senza cederla a nessuno. I suoi canali e messaggi vengono cancellati per tutti. Per uscire senza cancellarla, cedila a un membro nella scheda Membri.','Ты можешь удалить сообщество в любой момент, никому его не передавая. Его каналы и сообщения исчезнут для всех. Чтобы уйти, не удаляя его, передай сообщество участнику на вкладке участников.'],
 report:['Signaler à VIceLink','Report to VIceLink','An VIceLink melden','Denunciar a VIceLink','Segnala a VIceLink','Пожаловаться в VIceLink'],reason:['Que se passe-t-il ?','What is going on?','Was ist los?','¿Qué ocurre?','Che cosa succede?','Что случилось?'],reported:['Merci, le signalement est envoyé.','Thanks, the report was sent.','Danke, die Meldung wurde gesendet.','Gracias, la denuncia se ha enviado.','Grazie, segnalazione inviata.','Спасибо, жалоба отправлена.'],
 remove:['Supprimer la communauté','Delete the community','Community löschen','Eliminar la comunidad','Elimina la community','Удалить сообщество'],removeAsk:['Tout sera effacé pour toujours. Écris son nom pour confirmer :','Everything will be erased for good. Type its name to confirm:','Alles wird endgültig gelöscht. Gib zur Bestätigung den Namen ein:','Todo se borrará para siempre. Escribe su nombre para confirmar:','Tutto sarà cancellato per sempre. Scrivi il nome per confermare:','Всё будет удалено навсегда. Введи название для подтверждения:'],
 invited:['Tu es invité par {0} à rejoindre','{0} invites you to join','{0} lädt dich ein zu','{0} te invita a unirte a','{0} ti invita a entrare in','{0} приглашает тебя в'],
 badInvite:['Cette invitation n’existe pas ou n’est plus valable.','This invite does not exist or is no longer valid.','Diese Einladung gibt es nicht oder sie ist abgelaufen.','Esta invitación no existe o ya no es válida.','Questo invito non esiste o non è più valido.','Это приглашение не существует или устарело.'],
 cannotJoin:['Tu ne peux pas entrer dans cette communauté.','You cannot join this community.','Du kannst dieser Community nicht beitreten.','No puedes entrar en esta comunidad.','Non puoi entrare in questa community.','Ты не можешь вступить в это сообщество.'],
 tooMany:['Limite atteinte : 5 communautés créées par compte.','Limit reached: 5 communities per account.','Limit erreicht: 5 Communitys pro Konto.','Límite alcanzado: 5 comunidades por cuenta.','Limite raggiunto: 5 community per account.','Лимит: 5 сообществ на аккаунт.'],
 signIn:['Se connecter pour entrer','Sign in to join','Anmelden und beitreten','Iniciar sesión para entrar','Accedi per entrare','Войти, чтобы вступить'],
 copyId:['Copier l’ID','Copy the ID','ID kopieren','Copiar el ID','Copia ID','Скопировать ID'],copied:['Copié','Copied','Kopiert','Copiado','Copiato','Скопировано'],
 orderUndo:['Annuler le déplacement','Undo the move','Verschieben rückgängig machen','Deshacer el movimiento','Annulla lo spostamento','Отменить перемещение'],
 orderHint:['Glisse pour déplacer. Au clavier : Alt + flèches.','Drag to move. With the keyboard: Alt + arrows.','Zum Verschieben ziehen. Tastatur: Alt + Pfeiltasten.','Arrastra para mover. Con el teclado: Alt + flechas.','Trascina per spostare. Da tastiera: Alt + frecce.','Перетащи, чтобы переместить. С клавиатуры: Alt + стрелки.'],
 orderMoved:['{0} : place {1}','{0}: position {1}','{0}: Position {1}','{0}: posición {1}','{0}: posizione {1}','{0}: место {1}'],
 barOff:['Retirer de la page Communautés','Take off the Communities page','Von der Seite Communitys entfernen','Quitar de la página Comunidades','Togli dalla pagina Community','Убрать со страницы «Сообщества»'],barOn:['Autoriser de nouveau','Allow again','Wieder erlauben','Permitir de nuevo','Riammetti','Разрешить снова'],everything:['Tout voir (propriétaire)','See everything (owner)','Alles sehen (Inhaber)','Ver todo (propietario)','Vedi tutto (proprietario)','Показать всё (владелец)']
};
const w=(key,value,other)=>clubWords[key][Object.keys(locales).indexOf(locale)].replace('{0}',value??'').replace('{1}',other??'');
const clubKinds={play:['🎮',['Jeu','Gaming','Gaming','Juego','Gioco','Игры']],rp:['🎭',['Roleplay','Roleplay','Roleplay','Roleplay','Roleplay','Ролевая игра']],create:['🎨',['Création','Creative','Kreatives','Creación','Creatività','Творчество']],
 mods:['🔧',['Mods et maps','Mods and maps','Mods und Maps','Mods y mapas','Mod e mappe','Моды и карты']],tech:['💻',['Technique','Tech','Technik','Tecnología','Tecnica','Техника']],chat:['💬',['Discussion','Chatting','Plaudern','Charla','Chiacchiere','Общение']],other:['🌴',['Autre','Other','Anderes','Otro','Altro','Другое']]};
const kindName=id=>clubKinds[id][0]+' '+words(...clubKinds[id][1]);
const screensGrid=$('screens');
// The line under the shared screens: pulled up or down, it gives its room to the messages. Kept on this device; a double click puts it back.
const stageGrip=el('div');stageGrip.id='stageGrip';stageGrip.tabIndex=0;stageGrip.setAttribute('role','separator');stageGrip.setAttribute('aria-orientation','horizontal');
const stageWord=k=>({grip:words('Tire pour agrandir ou réduire la vidéo. Double-clic : taille d’origine.','Drag to resize the video. Double-click: original size.','Ziehen, um das Video zu vergrößern oder zu verkleinern. Doppelklick: ursprüngliche Größe.','Arrastra para cambiar el tamaño del vídeo. Doble clic: tamaño original.','Trascina per ridimensionare il video. Doppio clic: dimensione originale.','Потяни, чтобы изменить размер видео. Двойной щелчок: исходный размер.'),
 out:words('Ouvrir dans une fenêtre à part','Open in its own window','In eigenem Fenster öffnen','Abrir en otra ventana','Apri in una finestra a parte','Открыть в отдельном окне'),back:words('Ramener ici','Bring it back','Zurückholen','Traer aquí','Riporta qui','Вернуть сюда'),away:words('Dans une fenêtre à part','In its own window','In eigenem Fenster','En otra ventana','In una finestra a parte','В отдельном окне'),
 small:words('Réduire','Make smaller','Verkleinern','Reducir','Riduci','Уменьшить'),large:words('Agrandir','Make larger','Vergrößern','Ampliar','Ingrandisci','Увеличить')}[k]);
const stageMost=()=>Math.max(160,innerHeight-360),stageNow=()=>[...screensGrid.querySelectorAll('figure:not(.music,.away) video')][0]?.clientHeight||240;
function stageSize(px,store=true){
 if(px)px=Math.round(Math.min(stageMost(),Math.max(90,px)));
 px?screensGrid.style.setProperty('--stage',px+'px'):screensGrid.style.removeProperty('--stage');if(store)keep('vl-stage',String(px||0));
 const small=!!px&&px<=130;for(const b of screensGrid.querySelectorAll('.stage-size')){b.replaceChildren(icon(small?'grow':'shrink'));b.title=stageWord(small?'large':'small');b.setAttribute('aria-label',b.title)}
}
stageGrip.onpointerdown=e=>{
 if(e.button)return;e.preventDefault();stageGrip.setPointerCapture(e.pointerId);const from=e.clientY,high=stageNow();stageGrip.classList.add('held');
 stageGrip.onpointermove=m=>stageSize(high+m.clientY-from,false);
 stageGrip.onpointerup=stageGrip.onpointercancel=()=>{stageGrip.onpointermove=stageGrip.onpointerup=stageGrip.onpointercancel=null;stageGrip.classList.remove('held');stageSize(stageNow())}
};
stageGrip.ondblclick=()=>stageSize(0);
stageGrip.onkeydown=e=>{const by={ArrowUp:-40,ArrowDown:40}[e.key];if(by){e.preventDefault();stageSize(stageNow()+by)}else if(e.key==='Home'){e.preventDefault();stageSize(0)}};
// Moved without a cut where the browser can: the video goes on, and its own window stays open.
function putStage(before){for(const node of [screensGrid,stageGrip]){const box=before.parentNode;if(box.moveBefore&&node.isConnected)try{box.moveBefore(node,before);continue}catch{}before.before(node)}}
screensGrid.after(stageGrip);
// The buttons of a shared screen: smaller, and its own window over the games and the other programs.
function stageActs(tile,video,extra){
 const acts=el('div','','stage-acts');if(extra)acts.append(extra);
 const size=button('',()=>{const small=stageNow()<=130;stageSize(small?saved('vl-stage-large',0):(keep('vl-stage-large',String(saved('vl-stage',0))),110))},'stage-size');acts.append(size);
 if(document.pictureInPictureEnabled){
   const out=button('',()=>document.pictureInPictureElement===video?document.exitPictureInPicture():video.requestPictureInPicture().catch(()=>notify('Action impossible ou nom déjà pris')),'stage-out');
   const paint=()=>{const away=document.pictureInPictureElement===video;tile.classList.toggle('away',away);out.replaceChildren(icon(away?'popin':'popout'),...(away?[el('span',stageWord('back'))]:[]));out.title=stageWord(away?'back':'out');out.setAttribute('aria-label',out.title);tile.dataset.away=away?stageWord('away'):''};
   video.addEventListener('enterpictureinpicture',paint);video.addEventListener('leavepictureinpicture',()=>{paint();video.play().catch(()=>{})});paint();acts.append(out)
 }
 tile.append(acts);stageGrip.title=stageWord('grip');stageGrip.setAttribute('aria-label',stageGrip.title);stageSize(saved('vl-stage',0),false)
}
const voiceBar=$('voice');   // moves to the top of these pages during a call
let place=0,exploring=false,bandDrawn='';
const lastRoom=new Map(),clubData=new Map();let clubTimer;
// The official community is joined and left like the others. A visitor without an account can read its public channels.
const inHome=()=>state.home!==false||!state.user,homeHash=()=>inHome()?'general':'explore';
const homePeople=()=>(state.members||[]).filter(m=>m.home!==0);
const clubIn=id=>Number(/^c(\d+)-/.exec(id||'')?.[1]||0);
const myClub=id=>state?.clubs?.find(c=>c.id===id);
const moderates=()=>ordinary()&&(place?!!myClub(place)?.can.includes('moderate'):state.moderate);
const clubRoleOf=role=>myClub(place)?.roles.find(r=>r.id===role);
const roleTitle=role=>role==='owner'?w('owner'):place?clubRoleOf(role)?.name||t('Member'):t(state.titles[role]||role);
const plural=n=>n.toLocaleString(locale)+' '+w(n===1?'member1':'members');
const showCode=code=>code.slice(0,5)+'-'+code.slice(5);
const inviteLink=code=>location.origin+'/visocial#invite='+code;
const codeFrom=value=>{const s=(/invite=([\w-]+)/.exec(value)?.[1]||value).toUpperCase().replace(/[^A-Z0-9]/g,'');return s.length===10?s:null};
const clubSrc=(c,kind,code)=>mediaBase+'club-'+kind+'?id='+c.id+'&v='+c.version+(code?'&code='+code:'');
async function copy(text){try{await navigator.clipboard.writeText(text);notify(w('copied'))}catch{notify('Service indisponible')}}
function clubIcon(c,code){
 const box=el('span',[...c.name.trim()].slice(0,2).join('').toUpperCase(),'club-icon');box.style.setProperty('--tint',c.color);
 const src=c.iconUrl||(c.icon?clubSrc(c,'icon',code):'');
 if(src){const img=new Image();img.alt='';img.src=src;img.onerror=()=>img.remove();box.append(img)}
 return box
}
const clubPicture=(c,code)=>'url("'+(c.bannerUrl||(c.banner?clubSrc(c,'banner',code)+(c.banner==='video'?'&film':''):picFile(c.drawing||clubDrawing(c))))+'")';
// Two neighbouring numbers never have the same drawing.
const clubDrawing=c=>c.id?pictures[c.id*7%pictures.length]:pictureOf(c.name||'VIceLink');
// The flags of a community, three at most. Windows draws no flag of its own: they come from one picture, 16 a row (flag-icons, MIT).
const flagCodes='WW EU AD AE AF AG AI AL AM AO AR AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BM BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CK CL CM CN CO CR CU CV CW CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NG NI NL NO NP NR NZ OM PA PE PF PG PH PK PL PM PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'.split(' ');
const flw=k=>({title:words('Drapeaux','Flags','Flaggen','Banderas','Bandiere','Флаги'),add:words('Ajouter un drapeau','Add a flag','Flagge hinzufügen','Añadir una bandera','Aggiungi una bandiera','Добавить флаг'),
 hint:words('Le pays ou la langue de ta communauté, 3 au plus. Ils s’affichent sur sa carte.','The country or language of your community, 3 at most. They show on its card.','Das Land oder die Sprache deiner Community, höchstens 3. Sie erscheinen auf ihrer Karte.','El país o el idioma de tu comunidad, 3 como máximo. Se ven en su tarjeta.','Il paese o la lingua della tua community, 3 al massimo. Si vedono sulla sua scheda.','Страна или язык сообщества, не больше 3. Они видны на его карточке.'),
 every:words('Tous les pays','All countries','Alle Länder','Todos los países','Tutti i paesi','Все страны'),world:words('Monde entier','Worldwide','Weltweit','Todo el mundo','Tutto il mondo','Весь мир')})[k];
const flagName=code=>{if(code==='WW')return flw('world');try{return new Intl.DisplayNames([locale],{type:'region'}).of(code)}catch{return code}};
function clubFlag(code){
 const at=flagCodes.indexOf(code),i=el('i','','club-flag');if(at<0)return i;
 i.style.backgroundPosition=(at%16)*100/15+'% '+Math.floor(at/16)*100/(Math.ceil(flagCodes.length/16)-1)+'%';i.title=flagName(code);i.setAttribute('role','img');i.setAttribute('aria-label',i.title);return i
}
const flagsSorted=codes=>[...codes].sort((a,b)=>(b==='WW')-(a==='WW')||(b==='EU')-(a==='EU')||flagName(a).localeCompare(flagName(b),locale));
// One game scope for discovery. Global communities have no game dependency.
const directoryGames={gta6:'Grand Theft Auto VI',minecraft:'Minecraft',rust:'Rust',valheim:'Valheim',terraria:'Terraria',cs2:'Counter-Strike 2',gmod:"Garry’s Mod",palworld:'Palworld',ark:'ARK: Survival Evolved',zomboid:'Project Zomboid'};
const gameCovers={gta6:'/vl-cover-gta6.jpeg',minecraft:'/vl-cover-minecraft.jpeg',rust:'/vl-cover-rust.jpeg',valheim:'/vl-cover-valheim.jpeg',terraria:'/vl-cover-terraria.jpeg',cs2:'/vl-cover-cs2.jpeg',gmod:'/vl-cover-gmod.jpeg',palworld:'/vl-cover-palworld.jpeg',ark:'/vl-cover-ark.jpeg',zomboid:'/vl-cover-zomboid.jpeg'};
const featuredGames=Object.keys(directoryGames);
const titleKey=s=>s.normalize('NFKC').toLowerCase().replace(/[™®©]/g,'').replace(/[^\p{L}\p{N}+]/gu,'');
const gameKeys=new Map(featuredGames.map(id=>[titleKey(directoryGames[id]),id])),bySteam=new Map(),catalogArt=new Map();
for(const [id,title,steam,gog] of globalThis.vlCatalogue||[]){
 directoryGames[id]=title;gameKeys.set(titleKey(title),id);catalogArt.set(id,{steam,gog});if(steam)bySteam.set(String(steam),id)
}
const gameRows=Object.entries(directoryGames).map(([id,title])=>[id,title,id==='gta6'?'grandtheftautovi gtavi gta6 grandtheftauto6':titleKey(title)]).sort((a,b)=>Number(/^\d+$/.test(a[1]))-Number(/^\d+$/.test(b[1])));
const quickGames=gameRows.slice(0,48).map(row=>row[0]);
const searchGame=()=>words('Rechercher un jeu','Search games','Spiel suchen','Buscar un juego','Cerca un gioco','Найти игру');
function gameGallery(){
 const box=el('div','','vl-gallery'),bar=el('div','','vl-catalog-search'),q=el('input'),count=el('small'),all=button('',()=>select(''));
 const select=id=>{$('modal').close();changeDirectory(id)};
 all.textContent=gameAll();q.type='search';q.placeholder=searchGame();bar.append(q,count,all);
 function draw(){
   const term=titleKey(q.value);let matches=term?gameRows.filter(r=>r[2].includes(term)):gameRows;
   if(term)matches.sort((a,b)=>a[2].indexOf(term)-b[2].indexOf(term)||a[2].length-b[2].length);
   count.textContent=matches.length.toLocaleString(locale);box.replaceChildren();box.scrollTop=0;
   let at=0;
   function more(){
     for(const [id,title] of matches.slice(at,at+36)){
       const tile=button('',()=>select(id)),pic=new Image();pic.alt='';setArtwork(pic,{name:title,key:id,id:'catalog-'+id});
       tile.append(pic,el('b',title));tile.setAttribute('aria-pressed',String(directoryGame===id));box.append(tile)
     }
     at+=36
   }
   more();box.onscroll=()=>{if(at<matches.length&&box.scrollTop+box.clientHeight>box.scrollHeight-400)more()};
   if(!matches.length)box.append(el('p',t('Aucun résultat')))
 }
 q.oninput=draw;show(gameAll(),bar,box);draw();q.focus()
}
// Match only unambiguous exact titles across storefronts.
const storeKey=name=>name.normalize('NFC').replace(/[™®©]/g,'').trim().toLowerCase();
const storeIds=new Map();
for(const [id,title] of Object.entries({"400":"Portal","440":"Team Fortress 2","550":"Left 4 Dead 2","570":"Dota 2","620":"Portal 2","730":"Counter-Strike 2","4000":"Garry's Mod","7670":"BioShock™ (2007)","7940":"Call of Duty® 4: Modern Warfare® (2007)","8500":"EVE Online","8850":"BioShock® 2","8870":"BioShock Infinite: Legacy Edition","8930":"Sid Meier's Civilization® V","10090":"Call of Duty: World at War","12210":"Grand Theft Auto IV: The Complete Edition","20920":"The Witcher 2: Assassins of Kings Enhanced Edition","21690":"Resident Evil 5","21970":"R.U.S.E.™","22370":"Fallout 3: Game of the Year Edition","22380":"Fallout: New Vegas","24010":"Train Simulator Classic","24200":"DC Universe™ Online","29720":"Guild Wars® Reforged","39210":"FINAL FANTASY XIV Online","42680":"Call of Duty®: Modern Warfare® 3 (2011)","42700":"Call of Duty®: Black Ops","47780":"Dead Space™ 2","47890":"The Sims™ 3","48700":"Mount & Blade: Warband","49520":"Borderlands 2","105600":"Terraria","107410":"Arma 3","108600":"Project Zomboid","108710":"Alan Wake","115320":"Prototype 2","201810":"Wolfenstein: The New Order","202970":"Call of Duty®: Black Ops II","203160":"Tomb Raider Game of the Year","206480":"Dungeons & Dragons Online®","208650":"Batman™: Arkham Knight","209160":"Call of Duty®: Ghosts","210970":"The Witness","211500":"RaceRoom Racing Experience","212500":"The Lord of the Rings Online™","213670":"South Park™: The Stick of Truth™","214490":"Alien: Isolation","214510":"LEGO® The Lord of the Rings™","214950":"Total War: ROME II - Emperor Edition","218620":"PAYDAY 2","219990":"Grim Dawn","220200":"Kerbal Space Program","220240":"Far Cry 3","221040":"Resident Evil 6","221100":"DayZ","223750":"DCS World Steam Edition","227300":"Euro Truck Simulator 2","228280":"Baldur's Gate: Enhanced Edition","230410":"Warframe","233450":"Prison Architect","233860":"Kenshi","236390":"War Thunder","236850":"Europa Universalis IV","238320":"Outlast","239030":"Papers, Please","239140":"Dying Light","242760":"The Forest","244210":"Assetto Corsa","244850":"Space Engineers","249130":"LEGO® Marvel™ Super Heroes","250760":"Shovel Knight: Treasure Trove","250900":"The Binding of Isaac: Rebirth","251570":"7 Days to Die","252490":"Rust","252530":"OMSI 2: Steam Edition","253230":"A Hat in Time","254700":"Resident Evil 4 (2005)","255710":"Cities: Skylines","261550":"Mount & Blade II: Bannerlord","262060":"Darkest Dungeon®","264710":"Subnautica","266410":"iRacing","268500":"XCOM® 2","268910":"Cuphead","270880":"American Truck Simulator","275850":"No Man's Sky","281990":"Stellaris","284160":"BeamNG.drive","285160":"LEGO® The Hobbit™","285900":"Gang Beasts","286160":"Tabletop Simulator","287700":"METAL GEAR SOLID V: THE PHANTOM PAIN","288470":"Fable Anniversary","289070":"Sid Meier’s Civilization® VI","289650":"Assassin's Creed® Unity","291550":"Brawlhalla","292000":"No More Room in Hell 2","292030":"The Witcher 3: Wild Hunt — Remastered","292120":"FINAL FANTASY® XIII","292730":"Call of Duty®: Infinite Warfare","294100":"RimWorld","298110":"Far Cry® 4","304240":"Resident Evil","304390":"FOR HONOR™","305620":"The Long Dark","306130":"The Elder Scrolls® Online","307960":"IL-2 Sturmovik: Battle of Stalingrad","311210":"Call of Duty®: Black Ops III","311770":"LEGO® Pirates of the Caribbean: The Video Game","312520":"Rain World","312660":"Sniper Elite 4","322170":"Geometry Dash","322330":"Don't Starve Together","323190":"Frostpunk","325610":"Total War: ATTILA","327030":"Worms W.M.D","333420":"Cossacks 3","333640":"Caves of Qud","335070":"VRC PRO","339340":"Resident Evil 0","346110":"ARK: Survival Evolved","349040":"NARUTO SHIPPUDEN: Ultimate Ninja STORM 4","350080":"Wolfenstein: The Old Blood","356190":"Middle-earth™: Shadow of War™","359320":"Elite Dangerous","359550":"Tom Clancy's Rainbow Six Siege","359870":"FINAL FANTASY X/X-2 HD Remaster","361420":"ASTRONEER","362890":"Black Mesa","364360":"Total War: WARHAMMER","367520":"Hollow Knight","368260":"Marvel's Midnight Suns","373420":"Divinity: Original Sin - Enhanced Edition","376210":"The Isle","377160":"Fallout 4","377840":"FINAL FANTASY IX","379430":"Kingdom Come: Deliverance","379720":"DOOM","380600":"Fishing Planet","381210":"Dead by Daylight","386180":"Crossout Remastered","387990":"Scrap Mechanic","391220":"Rise of the Tomb Raider™","391540":"Undertale","392110":"ENDLESS Space™ 2","392160":"X4: Foundations","393380":"Squad","394360":"Hearts of Iron IV","397540":"Borderlands 3","400750":"Call to Arms - Gates of Hell: Ostfront","405310":"LEGO® MARVEL's Avengers","410340":"Liftoff®: FPV Drone Racing","412020":"Metro Exodus","413150":"Stardew Valley","414700":"Outlast 2","418370":"Resident Evil 7 Biohazard","420530":"OneShot","427100":"Fernbus Simulator","427410":"Abiotic Factor","427520":"Factorio","431240":"Golf With Your Friends","433340":"Slime Rancher","435150":"Divinity: Original Sin 2 - Definitive Edition","436150":"Governor of Poker","437920":"Tricky Towers","438100":"VRChat","440900":"Conan Exiles Enhanced","444200":"World of Tanks Blitz","447040":"Watch_Dogs® 2","454650":"DRAGON BALL XENOVERSE 2","457140":"Oxygen Not Included","460790":"Bayonetta","460930":"Tom Clancy's Ghost Recon® Wildlands","466560":"Northgard: Definitive Edition","475150":"Titan Quest Anniversary Edition","476600":"Call of Duty®: WWII","477160":"Human Fall Flat","488790":"South Park™: The Fractured But Whole™","489630":"Warhammer 40,000: Gladius - Relics of War","489830":"The Elder Scrolls V: Skyrim Special Edition","491540":"The Bus","492720":"Tropico 6","494840":"UBOAT","495420":"State of Decay 2: Juggernaut Edition","499170":"Order of the Sinking Star","502280":"BERSERK and the Band of the Hawk","504230":"Celeste","505460":"Foxhole","513710":"SCUM","517630":"Just Cause 4 Reloaded","518790":"theHunter: Call of the Wild™","521890":"Hello Neighbor","524220":"NieR:Automata™","526870":"Satisfactory","529340":"Victoria 3","532790":"Vampire: The Masquerade® - Bloodlines™ 2","534380":"Dying Light 2 Stay Human: Reloaded Edition","535930":"Two Point Hospital","546560":"Half-Life: Alyx","548430":"Deep Rock Galactic","552520":"Far Cry® 5","552990":"World of Warships","553420":"TUNIC","553850":"HELLDIVERS™ 2","560130":"Pillars of Eternity II: Deadfire","567640":"Danganronpa V3: Killing Harmony","568220":"Lobotomy Corporation | Monster Management Simulation","573090":"Stormworks: Build and Rescue","578080":"PUBG: BATTLEGROUNDS","581320":"Insurgency: Sandstorm","582010":"Monster Hunter: World","582160":"Assassin's Creed® Origins","582660":"Black Desert","585420":"Trailmakers","588030":"Derail Valley","588650":"Dead Cells","594570":"Total War: WARHAMMER II","594650":"Hunt: Showdown 1896","595520":"FINAL FANTASY XII THE ZODIAC AGE","599140":"Graveyard Keeper","601150":"Devil May Cry 5","602960":"Barotrauma","606160":"ROUTINE","611670":"The Elder Scrolls V: Skyrim VR","611790":"House Party","612880":"Wolfenstein II: The New Colossus","613100":"House Flipper","614570":"Dishonored®: Death of the Outsider™","620980":"Beat Saber","621060":"PC Building Simulator","629730":"Blade and Sorcery","631510":"Devil May Cry HD Collection","632360":"Risk of Rain 2","632470":"Disco Elysium - The Final Cut","633230":"NARUTO TO BORUTO: SHINOBI STRIKER","635260":"CarX Drift Racing Online","637650":"FINAL FANTASY XV WINDOWS EDITION","638230":"Journey","641990":"The Escapists 2","646570":"Slay the Spire","646910":"The Crew™ 2","647830":"LEGO® Marvel Super Heroes 2","648800":"Raft","653530":"Return of the Obra Dinn","655500":"MX Bikes","666150":"Prehistoric Kingdom","667970":"VTOL VR","668580":"Atomic Heart","678950":"DRAGON BALL FighterZ","683320":"GRIS","686060":"Mewgenics","690790":"DiRT Rally 2.0","690830":"Foundation","692890":"Roboquest","699130":"World War Z","701160":"Kingdom Two Crowns","702320":"March of Empires","703080":"Planet Zoo","714010":"Aimlabs","728880":"Overcooked! 2","731490":"Crash Bandicoot™ N. Sane Trilogy","736260":"Baba Is You","739630":"Phasmophobia","740130":"Tales of ARISE","747660":"Five Nights at Freddy's: Security Breach","750920":"Shadow of the Tomb Raider: Definitive Edition","752590":"A Plague Tale: Innocence","753640":"Outer Wilds","761890":"Albion Online","766570":"Russian Fishing 4","767560":"War Robots","774361":"Blasphemous","779340":"Total War: THREE KINGDOMS","780310":"The Riftbreaker","782330":"DOOM Eternal","784080":"MechWarrior 5: Mercenaries","784150":"Workers & Resources: Soviet Republic","787480":"Phoenix Wright: Ace Attorney Trilogy","800270":"Terraforming Mars","801800":"Atomfall","805550":"Assetto Corsa Competizione","812140":"Assassin's Creed® Odyssey","813230":"ANIMAL WELL","813780":"Age of Empires II: Definitive Edition","814380":"Sekiro™: Shadows Die Twice - GOTY Edition","835570":"Conqueror's Blade","848450":"Subnautica: Below Zero","850190":"Goat Simulator 3","865360":"We Were Here Together","868360":"Project Hospital","870780":"CONTROL Ultimate Edition","880940":"Pummel Party","881020":"Granblue Fantasy: Relink","881100":"Noita","883710":"Resident Evil 2","892970":"Valheim","894020":"Death's Door","895620":"Spellcaster University","897450":"The Survivalists","899770":"Last Epoch","911400":"Assassin's Creed® III Remastered","916440":"Anno 1800","919640":"Steel Division 2","920210":"LEGO® Star Wars™: The Skywalker Saga","924970":"Back 4 Blood","933110":"Age of Empires III: Definitive Edition","934700":"Dead Island 2","936720":"Wrench","940230":"Geoplanetical","945360":"Among Us","949230":"Cities: Skylines II","951240":"Obenseuer","952060":"Resident Evil 3","960170":"DJMAX RESPECT V","960910":"Heavy Rain","960990":"Beyond: Two Souls","962130":"Grounded","965580":"Root","970830":"The Dungeon Of Naheulbeuk: The Amulet Of Chaos","974480":"Echoes of Mystralia","975370":"Dwarf Fortress","976730":"Halo: The Master Chief Collection","977400":"Cell to Singularity - Evolution Never Ends","983870":"FOUNDRY","985890":"Streets of Rage 4","990080":"Hogwarts Legacy","996580":"Spyro™ Reignited Trilogy","997010":"Police Simulator: Patrol Officers","1004640":"FINAL FANTASY TACTICS - The Ivalice Chronicles","1013320":"Firestone – Idle Clicker Online RPG","1017900":"Age of Empires: Definitive Edition","1020790":"NARUTO X BORUTO Ultimate Ninja STORM CONNECTIONS","1029690":"Sniper Elite 5","1030300":"Hollow Knight: Silksong","1040200":"Crime Scene Cleaner","1041720":"Kingdoms of Amalur: Re-Reckoning","1044720":"Farthest Frontier","1054490":"Wingspan","1056960":"Wolfenstein: Youngblood","1057090":"Ori and the Will of the Wisps","1062090":"Timberborn","1063420":"Void Crew","1066890":"Automobilista 2","1067360":"Pax Autocratica","1085660":"Destiny 2","1086940":"Baldur's Gate 3","1088710":"Yakuza 3 Remastered","1089090":"ONE PIECE: PIRATE WARRIORS 4","1091500":"Cyberpunk 2077","1092790":"Inscryption","1097430":"Book of Yog Idle RPG","1097840":"Gears 5","1101190":"Dungeon Defenders: Awakened","1105420":"Game of Thrones Winter is Coming","1105500":"Yakuza 4 Remastered","1105510":"Yakuza 5 Remastered","1113120":"IXION","1113560":"NieR Replicant™ ver.1.22474487139...","1114150":"CarX Street","1116050":"Starminer","1118520":"Paralives","1119730":"Ranch Simulator: Build, Hunt, Farm","1124300":"HUMANKIND™","1128920":"EVERSPACE™ 2","1129580":"Medieval Dynasty","1133870":"Space Engineers 2","1139980":"Travellers Rest","1140620":"CosmicBreak Universal","1142710":"Total War: WARHAMMER III","1144200":"Ready or Not","1145350":"Hades II","1145360":"Hades","1149460":"ICARUS","1150690":"OMORI","1151340":"Fallout 76","1151640":"Horizon Zero Dawn™ Complete Edition","1153410":"JDM: Japanese Drift Master","1154030":"Titan Quest II","1158160":"Coral Island","1158310":"Crusader Kings III","1162750":"Songs of Syx","1167630":"Teardown","1172380":"STAR WARS Jedi: Fallen Order™","1172470":"Apex Legends™","1172620":"Sea of Thieves: 2026 Edition","1172710":"Dune: Awakening","1174180":"Red Dead Redemption 2","1177980":"Little Kitty, Big City","1182900":"A Plague Tale: Requiem","1184370":"Pathfinder: Wrath of the Righteous - Enhanced Edition","1190000":"Car Mechanic Simulator 2021","1190970":"House Flipper 2","1196590":"Resident Evil Village","1203190":"Wreckfest 2","1203220":"NARAKA: BLADEPOINT","1203620":"Enshrouded","1205520":"Pentiment","1209970":"Blind Descent","1210320":"Potion Craft: Alchemist Simulator","1211020":"Wobbly Life","1215940":"Forever Ago","1217060":"Gunfire Reborn","1222140":"Detroit: Become Human","1222670":"The Sims™ 4","1222680":"Need for Speed™ Heat","1222700":"A Way Out","1225570":"Unravel Two","1229490":"ULTRAKILL","1235140":"Yakuza: Like a Dragon","1236720":"Spirit Island","1237320":"Sonic Frontiers","1237950":"STAR WARS™ Battlefront™ II","1237970":"Titanfall® 2","1238000":"Mass Effect™: Andromeda Deluxe Edition","1238060":"Dead Space™ 3","1238810":"Battlefield™ V","1238840":"Battlefield™ 1","1243830":"Overcooked! All You Can Eat","1244090":"Sea of Stars: Sunset Edition","1244460":"Jurassic World Evolution 2","1245620":"ELDEN RING","1248130":"Farming Simulator 22","1249970":"Test Drive Unlimited Solar Crown","1250410":"Microsoft Flight Simulator (2020) 40th Anniversary Edition","1256670":"Library Of Ruina","1258080":"Shop Titans","1259420":"Days Gone","1260320":"Party Animals","1262350":"SIGNALIS","1265920":"Life is Strange Remastered","1272080":"PAYDAY 3","1272320":"Diplomacy is Not an Option","1273400":"Construction Simulator","1274570":"DEVOUR","1282100":"REMNANT II®","1282270":"Strinova","1284190":"The Planet Crafter","1284210":"Guild Wars 2®","1285190":"Borderlands 4","1286830":"STAR WARS™: The Old Republic™","1290000":"PowerWash Simulator","1295500":"Warhammer 40,000: Battlesector","1295510":"DRAGON QUEST® XI S: Echoes of an Elusive Age™ - Definitive Edition","1295660":"Sid Meier's Civilization VII","1297900":"Gothic 1 Remake","1304930":"The Outlast Trials","1313140":"Cult of the Lamb","1324780":"Easy Red 2","1326470":"Sons Of The Forest","1328670":"Mass Effect™ Legendary Edition","1331550":"Big Ambitions","1332010":"Stray","1335200":"Action Taimanin","1336490":"Against the Storm","1341290":"We Were Here Forever","1343070":"Call to Arms: Panzer Elite","1348390":"I am an Air Traffic Controller 4","1351080":"Pharaoh™: A New Era","1353230":"Bomb Rush Cyberfunk","1356240":"Who Wants To Be A Millionaire","1358700":"STRANGER OF PARADISE FINAL FANTASY ORIGIN","1361210":"Warhammer 40,000: Darktide","1363080":"Manor Lords","1364210":"City Bus Manager","1364780":"Street Fighter™ 6","1371980":"No Rest for the Wicked","1372110":"JoJo's Bizarre Adventure: All-Star Battle R","1372280":"MELTY BLOOD: TYPE LUMINA","1374490":"RuneScape: Dragonwilds","1378990":"Crash Bandicoot™ 4: It’s About Time","1382070":"Viewfinder","1384160":"GUILTY GEAR -STRIVE-","1388590":"Yakuza 6: The Song of Life","1389990":"Oblivity - Find your perfect Sensitivity","1392860":"Little Nightmares III","1395520":"The Séance of Blake Manor","1401590":"Disney Dreamlight Valley","1407200":"World of Tanks","1419170":"My Singing Monsters","1422130":"SimRail - The Railway Simulator","1426210":"It Takes Two","1431300":"SAND: Raiders of Sophie","1435790":"Escape Simulator","1436700":"Trine 5: A Clockwork Conspiracy","1446780":"MONSTER HUNTER RISE","1449110":"The Outer Worlds 2","1449690":"The Walking Dead: The Telltale Definitive Series","1449850":"Yu-Gi-Oh! Master Duel","1451090":"Tactics Ogre: Reborn","1451190":"Undisputed","1455840":"Dorfromantik","1462040":"FINAL FANTASY VII REMAKE INTERGRADE","1465360":"SnowRunner","1465460":"Infection Free Zone","1465470":"The Crust","1466060":"Tainted Grail: The Fall of Avalon","1466640":"Road 96 🛣️","1466860":"Age of Empires IV: Anniversary Edition","1476970":"IdleOn - The Incremental MMO","1478500":"Big Walk","1479730":"Commandos: Origins","1488490":"Nivalis Nights","1493640":"Banishers: Ghosts of New Eden","1501750":"Lords of the Fallen","1511630":"TrackDayR","1522160":"Disney Epic Mickey: Rebrushed","1522820":"Orcs Must Die! 3","1527950":"Wartales","1531540":"Distant Worlds 2","1533420":"Neon White","1538550":"LEGO® Voyagers","1547000":"Grand Theft Auto: San Andreas – The Definitive Edition","1551360":"Forza Horizon 5","1551980":"Clive Barker's Hellraiser: Revival","1562430":"DREDGE","1569580":"Blue Prince","1574820":"Until Then","1577120":"The Quarry","1578650":"Citizen Sleeper","1588550":"Cairn","1592190":"BONELAB","1593030":"Terra Nil","1593500":"God of War","1594320":"Captain of Industry","1599340":"Lost Ark","1599660":"Sackboy™: A Big Adventure","1601570":"The Alters","1601580":"Frostpunk 2","1604030":"V Rising","1605220":"Dune: Spice Wars","1607250":"MY HERO ULTRA RUMBLE","1608070":"CRISIS CORE –FINAL FANTASY VII– REUNION","1611600":"WARNO","1617400":"The Bazaar","1620730":"Hell is Us","1621690":"Core Keeper","1623730":"Palworld","1627720":"Lies of P","1629520":"A Little to the Left","1631270":"StarRupture","1636440":"SILENT HILL: Townfall","1637320":"Dome Keeper","1643320":"S.T.A.L.K.E.R. 2: Heart of Chornobyl","1649240":"Returnal™","1657630":"Slime Rancher 2","1659040":"HITMAN World of Assassination","1659420":"UNCHARTED™: Legacy of Thieves Collection","1663850":"REPLACED","1665460":"eFootball™","1669000":"Age of Wonders 4","1670870":"MADiSON","1671210":"DELTARUNE","1672810":"MIO: Memories in Orbit","1672970":"Minecraft Dungeons","1676840":"For The King II","1677110":"Lightyear Frontier","1677280":"Company of Heroes 3","1677310":"In Stars And Time","1682970":"Uncrashed : FPV Drone Simulator","1684350":"The Thaumaturge","1687950":"Persona 5 Royal","1689500":"Dune: Imperium","1693980":"Dead Space","1696770":"The Mermaid Mask","1703340":"The Stanley Parable: Ultra Deluxe","1706510":"Songs of Glimmerwick","1716740":"Starfield","1721470":"Poppy Playtime","1737870":"REKA","1745510":"Lunacid","1752080":"HUNGER","1757300":"Jump Space","1761390":"Hatsune Miku: Project DIVA Mega Mix+","1771300":"Kingdom Come: Deliverance II","1774580":"STAR WARS Jedi: Survivor™","1778820":"TEKKEN 8","1782120":"ZERO Sievert","1783560":"The Last Caretaker","1790600":"DRAGON BALL: Sparking! ZERO","1794680":"Vampire Survivors","1798230":"ATMOSFAR","1799840":"Queen's Domain","1805110":"Solarpunk™","1805320":"Romestead","1808500":"ARC Raiders","1809540":"Nine Sols","1812090":"Escape Academy","1812450":"Bellwright","1817070":"Marvel’s Spider-Man Remastered","1817190":"Marvel’s Spider-Man: Miles Morales","1817230":"Hi-Fi RUSH","1818450":"STALZONE","1824220":"Chivalry 2","1826420":"CarX Drift Racing Online 2","1845250":"Rubinite","1845910":"Dragon Age™: The Veilguard","1849250":"EA SPORTS™ WRC","1850570":"DEATH STRANDING DIRECTOR'S CUT","1853440":"Tropico 7","1857950":"VEIN","1858720":"Message From Aliens","1867240":"WARDOGS","1868140":"DAVE THE DIVER","1874880":"Arma Reforger","1875580":"Mina the Hollower","1881200":"TRYP FPV: Drone Racer Simulator","1887840":"Another Crab's Treasure","1888160":"ARMORED CORE™ VI FIRES OF RUBICON™","1888930":"The Last of Us™ Part I","1895880":"Ratchet & Clank: Rift Apart","1898300":"ASKA","1902960":"Lost Records: Bloom & Rage","1903340":"Clair Obscur: Expedition 33","1904480":"Absolum","1911610":"Windblown","1912410":"Minecraft Dungeons II","1913120":"Tears of Metal","1913370":"OPERATOR","1929610":"Demonologist","1931770":"Chants of Sennaar","1934680":"Age of Mythology: Retold","1938090":"Call of Duty®","1940340":"Darkest Dungeon® II","1942280":"Brotato","1943950":"Escape the Backrooms","1954200":"Kena: Bridge of Spirits","1962663":"Call of Duty®: Warzone™","1962700":"Subnautica 2","1963610":"Road to Vostok","1963680":"GUNDAM ROGUE ORBIT","1966720":"Lethal Company","1969370":"LEGO® Party!","1971650":"OCTOPATH TRAVELER II","1973530":"Limbus Company","1984270":"Digimon Story Time Stranger","1985810":"Call of Duty®: Black Ops Cold War","1989270":"Slay the Princess — The Pristine Cut","1995520":"Pax Dei","1995890":"Aerofly FS 4 Flight Simulator","1997040":"MARVEL SNAP","2000950":"Call of Duty®: Modern Warfare®","2001120":"Split Fiction","2005160":"Naheulbeuk's Dungeon Master","2008920":"Lorelei and the Laser Eyes","2014780":"X-Plane 12","2050650":"Resident Evil 4","2054970":"Dragon's Dogma 2","2057760":"Esoteric Ebb","2058190":"Lost Judgment","2060160":"The Farmer Was Replaced","2062430":"BALL x PIT","2071280":"Ravenswatch","2072450":"Like a Dragon: Infinite Wealth","2073250":"Rift of the NecroDancer","2073620":"Arena Breakout: Infinite","2073850":"THE FINALS","2074920":"The First Descendant","2075800":"STAR WARS Zero Company™","2087540":"Escape from Playtime","2101960":"Cronos: The New Dawn","2104890":"RoadCraft","2114740":"Blasphemous 2","2116120":"Incursion Red River","2124120":"SULFUR","2124490":"SILENT HILL 2","2129530":"REANIMAL","2131680":"METAL GEAR & METAL GEAR 2: Solid Snake","2133760":"Tiny Bookshop","2138710":"Sifu","2138720":"REMATCH","2139460":"Once Human","2141730":"Backrooms: Escape Together","2141910":"Magic: The Gathering Arena","2142790":"Fields of Mistria","2146170":"Baten Kaitos I & II HD Remaster","2155180":"Pioneers of Pagonia","2157560":"Granblue Fantasy Versus: Rising","2161700":"Persona 3 Reload","2162800":"shapez 2 - Factory","2168680":"Nuclear Option","2169200":"Sniper Elite: Resistance","2172010":"Until Dawn™","2178590":"Coin Pusher Casino","2183900":"Warhammer 40,000: Space Marine 2","2185060":"Two Point Museum","2186680":"Warhammer 40,000: Rogue Trader","2186990":"Fatekeeper","2187220":"Apollo Justice: Ace Attorney Trilogy","2198150":"Tiny Glade","2203070":"Dragonheir: Silent Gods","2208570":"Dark Hours","2208920":"Assassin's Creed Valhalla","2213700":"Sintopia","2215200":"LEGO® Batman™: Legacy of the Dark Knight","2215390":"Five Nights at Freddy's: Secret of the Mimic","2215430":"Ghost of Tsushima DIRECTOR'S CUT","2221490":"Tom Clancy’s The Division® 2","2223980":"Nomad Drive","2225070":"Trackmania","2228280":"MEMORIAPOLIS","2230980":"Caribbean Legend","2231380":"Tom Clancy's Ghost Recon® Breakpoint","2239150":"Thronefall","2239670":"Glory To The Heroes™","2240620":"UNBEATABLE","2244210":"Echoes of Aincrad","2246340":"Monster Hunter Wilds","2250600":"Disgaea 7: Vows of the Virtueless","2261430":"LumenTale: Memories of Trey","2272360":"Warhammer 40,000: Dawn of War IV","2277560":"WUCHANG: Fallen Feathers","2281730":"Combat Master: Season 5","2285550":"Doloc Town","2288340":"ACE COMBAT 8: WINGS OF THEVE","2290180":"Riders Republic","2300320":"Farming Simulator 25","2305640":"Bladesong","2313700":"Constance","2315050":"We Were Here Tomorrow","2320980":"Loftia","2321470":"Deep Rock Galactic: Survivor","2322010":"God of War Ragnarök","2327720":"City Car Driving 2.0","2328760":"Pinball FX","2331020":"Tales of Berseria Remastered","2333000":"Silver Pines","2344520":"Diablo® IV","2350790":"Moonlighter 2: The Endless Vault","2357570":"Overwatch®","2358720":"Black Myth: Wukong","2362050":"MY HERO ACADEMIA: All’s Justice","2362060":"CODE VEIN II","2369390":"Far Cry® 6","2373990":"Solo Leveling: ARISE OVERDRIVE","2379780":"Balatro","2397300":"Half Sword","2397320":"Bus Simulator 27","2399420":"Le Mans Ultimate","2399830":"ARK: Survival Ascended","2401970":"Ace Attorney Investigations Collection","2406770":"Bodycam","2408820":"Luma Island","2411200":"Underkeep","2416450":"MOUSE: P.I. For Hire","2417610":"METAL GEAR SOLID Δ: SNAKE EATER","2420110":"Horizon Forbidden West™ Complete Edition","2420660":"Neva","2424420":"Avatar Legends: The Fighting Game","2426530":"Nova Roma","2426960":"Summoners War","2428810":"LEGO® Horizon Adventures™","2429190":"Amerzone - The Explorer's Legacy","2429640":"Throne and Liberty","2432860":"MENACE","2436940":"Sephiria","2437170":"SMITE 2","2440510":"Forza Motorsport","2442460":"Citizen Sleeper 2: Starward Vector","2444750":"Shape of Dreams","2447980":"Crown Gambit","2453160":"Sword of the Sea","2455360":"Cooking Simulator 2: Better Together","2455640":"Romancing SaGa 2: Revenge of the Seven","2456740":"inZOI","2457220":"Avowed","2475460":"SOS OPS!","2477010":"Ticket to Ride®","2478970":"Tomb Raider I-III Remastered Starring Lara Croft","2479810":"Gray Zone Warfare","2481240":"HavenCraft","2482760":"Hunting Simulator 3","2483190":"Forza Horizon 6","2486820":"Sonic Racing: CrossWorlds","2487190":"Main Sequence","2489330":"Whiskerwood","2492040":"FATAL FURY: City of the Wolves","2495100":"Hello Kitty Island Adventure","2499860":"DRAGON QUEST VII Reimagined","2507950":"Delta Force","2509200":"ERA ONE","2513280":"SONIC X SHADOW GENERATIONS","2515020":"FINAL FANTASY XVI","2521170":"Looking For Fael","2523720":"Gears of War: Reloaded","2523770":"The Lord of the Rings: War in the North™ - Legacy Edition","2524850":"Denshattack!","2525380":"Tomb Raider IV-VI Remastered","2527160":"Desktop Explorer","2530980":"Tales of Graces f Remastered","2531310":"The Last of Us™ Part II Remastered","2536520":"Diablo II: Resurrected – Infernal Edition","2537590":"Microsoft Flight Simulator 2024","2542020":"Duskfade","2543830":"Way of the Hunter 2","2544110":"Broken Sword - Shadow of the Templars: Reforged","2552430":"KINGDOM HEARTS -HD 1.5+2.5 ReMIX-","2561580":"Horizon Zero Dawn™ Remastered","2564910":"CRYO","2567870":"Chained Together","2572040":"Woodo","2584270":"Mortal Shell II","2590240":"METRO 2039","2592160":"Dispatch","2605790":"Deep Rock Galactic: Rogue Core","2615540":"VOID/BREAKER","2622380":"ELDEN RING NIGHTREIGN","2623190":"The Elder Scrolls IV: Oblivion Remastered","2624870":"Life is Strange: Reunion","2625420":"Drive Beyond Horizons","2627260":"NINJA GAIDEN 4","2634950":"Tokyo Xtreme Racer","2638890":"Onimusha: Way of the Sword","2644470":"PICO PARK 2","2646460":"Soulmask","2651280":"Marvel's Spider-Man 2","2658510":"Animal Shelter 2","2659460":"Blood of Rome","2660460":"Aviassembly","2661300":"Grounded 2","2668510":"Red Dead Redemption","2670630":"Supermarket Simulator","2677660":"Indiana Jones and the Great Circle","2678080":"Tides of Tomorrow 🌊","2679460":"Metaphor: ReFantazio","2680010":"The First Berserker: Khazan","2681030":"Outbound","2684630":"Endacopia","2686630":"Voyagers of Nera","2688950":"Planet Coaster 2","2694490":"Path of Exile 2","2697000":"The Legend of Khiimori","2698940":"The Crew Motorfest","2703850":"Rooftops & Alleys: The Parkour Game","2707930":"Palia","2713000":"Resonance: A Plague Tale Legacy","2716400":"The Rise of the Golden Idol","2717010":"KALPA: Cosmic Symphony","2721890":"Öoo","2737070":"Crime Simulator","2738490":"Sol Cesto","2742830":"Monster Train 2","2747330":"Species: Unknown","2749950":"Esports Manager 2026","2751000":"Prince of Persia The Lost Crown","2753900":"The King is Watching","2753970":"MARVEL Cosmic Invasion","2754380":"The Roottrees are Dead","2763740":"Revolution Idle","2767030":"Marvel Rivals","2769570":"Fable","2776900":"The Eminence in Shadow: Master of Garden","2780980":"LOCKDOWN Protocol","2784470":"9 Kings","2799860":"INAZUMA ELEVEN: Victory Road","2806050":"Halo: Campaign Evolved","2806640":"The Talos Principle: Reawakened","2807960":"Battlefield™ 6","2815070":"RIDE 6","2819520":"Viking Rise","2821610":"Echoes of the End: Enhanced Edition","2827200":"MIMESIS","2828020":"Citystate Metropolis","2828710":"Valor Mortis","2835570":"Buckshot Roulette","2840770":"Avatar: Frontiers of Pandora™","2842040":"Star Wars Outlaws","2852190":"Monster Hunter Stories 3: Twisted Reflection","2862860":"Ukrainian Fight Drone Simulator (UFDS) - FPV drone simulator","2863640":"The Midnight Walk","2863680":"ZERO PARADES: Director's Cut","2868840":"Slay the Spire 2","2870790":"Dumpster Gang","2871520":"Deep Dish Dungeon","2878450":"Master of Command","2878600":"Harry Potter: Quidditch Champions","2879840":"Escape Simulator 2","2881650":"Content Warning","2885870":"Strange Antiquities","2887580":"Active Matter","2902720":"SPAM","2904000":"The Spell Brigade","2909400":"FINAL FANTASY VII REBIRTH","2914150":"Yunyun Syndrome!? Rhythm Psychosis","2916430":"Fast Food Simulator","2916700":"Attack on Titan 3 / A.O.T. 3","2917030":"Echocalypse: The Scarlet Covenant","2928600":"Demon Slayer -Kimetsu no Yaiba- The Hinokami Chronicles 2","2929250":"over the hill","2933130":"The Lord of the Rings: Return to Moria™","2947440":"SILENT HILL f","2948190":"World of Sea Battle","2950340":"LEGO® Harry Potter™ Collection","2950790":"IRON NEST: Heavy Turret Simulator","2958130":"Jurassic World Evolution 3","2963950":"Persona 4 Revival ","2964090":"World of Warships: Legends","2968420":"PowerWash Simulator 2","2975950":"Solasta II","2988580":"Yakuza 0 Director's Cut","2989180":"Darwin's Paradox!","2993780":"FANTASY LIFE i: The Girl Who Steals Time","3008130":"Dying Light: The Beast","3008740":"Winter Burrow","3010850":"Gears of War: E-Day","3014080":"The Hundred Line -Last Defense Academy-","3014320":"OCTOPATH TRAVELER 0","3017860":"DOOM: The Dark Ages","3021100":"Five Hearts Under One Roof","3028330":"Battlefield™ REDSEC","3035570":"Assassin's Creed Mirage","3041230":"Windrose","3052450":"Morimens","3053950":"Dungeon Rampage Remastered","3058630":"Assetto Corsa EVO","3059520":"F1® 25","3061570":"Persona5: The Phantom X","3061810":"Like a Dragon: Pirate Yakuza in Hawaii","3061930":"CLUTCH","3065800":"Marathon","3065940":"Gallipoli","3070070":"TCG Card Shop Simulator","3092660":"Reverse: 1999","3097560":"Liar's Bar","3105440":"Heroes of Might and Magic: Olden Era","3115160":"Warhammer 40,000: Boltgun 2","3115220":"Town to City","3123410":"Atelier Yumia: The Alchemist of Memories & the Envisioned Land","3124340":"Demeo x Dungeons & Dragons: Battlemarked","3124540":"Far Far West","3156770":"Witchfire","3159330":"Assassin’s Creed Shadows","3161310":"Hela: of Mice & Magic","3164330":"Infinity Nikki","3164500":"Schedule I","3180070":"No, I'm not a Human","3188660":"Motocross The Game","3188960":"Use Your Words 2","3189340":"Dungeons of Eternity","3195440":"Welcome to Elderfield","3204330":"County of Fortune","3215050":"Surviving Mars: Relaunched","3216520":"Sandcastle","3218230":"ArcheAge Chronicles","3218350":"Melvor Idle 2: A RuneScape Adventure","3219030":"Planet Zoo 2","3219630":"Halloween: The Game","3224600":"Am I Nima","3224770":"Umamusume: Pretty Derby","3230960":"EXODUS","3240220":"Grand Theft Auto V Enhanced","3241660":"R.E.P.O.","3259780":"FINAL FANTASY RESONANCE","3271280":"Shroom and Gloom","3274580":"Anno 117: Pax Romana","3275210":"Pionero Capital","3280350":"DEATH STRANDING 2: ON THE BEACH","3285880":"MONOMOON","3293260":"Waterpark Simulator","3296060":"Escape Academy 2: Back 2 School","3299080":"Snow Resort Simulator","3308670":"GIRLS' FRONTLINE 2: EXILIUM","3310530":"Fairground Online","3314070":"The Sims™ 2 Legacy Collection","3314790":"CloverPit","3321460":"Crimson Desert Enhanced","3326230":"Hozy","3337380":"Tabletop Tavern","3357650":"PRAGMATA","3370870":"Berry Bury Berry","3375110":"Tiny Eden","3375780":"Trails in the Sky 1st Chapter","3384600":"Professor Layton and the New World of Steam","3393110":"AION 2","3393280":"Anime Shop Simulator ✨","3399920":"Infinite Rails","3404260":"Dead as Disco","3405340":"Megabonk","3419080":"The Regreening","3419520":"Quarantine Zone: The Last Check","3448650":"Aliens: Fireteam Elite 2","3450310":"Europa Universalis V","3489700":"Stellar Blade™","3493540":"Transport Fever 3","3498670":"Drink the Ocean","3499520":"Piano Glow","3504050":"Hillthorn","3513350":"Wuthering Waves","3527290":"PEAK","3552140":"Retro Rewind - Video Store Simulator","3556750":"Warhammer 40,000: Dawn of War - Definitive Edition","3558670":"Tomb Raider: Legacy of Atlantis","3560670":"OpenFront","3564740":"Where Winds Meet","3569420":"Chained Beasts","3581230":"Cozy Game Restoration","3585490":"Standard Procedures","3595230":"Call of Duty®: Modern Warfare® II","3595270":"Call of Duty®: Modern Warfare® III","3606480":"Call of Duty®: Black Ops 7","3624140":"Wanderburg","3629430":"DREADMOOR","3641000":"The Incident at Galley House","3669570":"Alchemy Factory","3669620":"Warhammer Survivors","3669870":"CONTROL Resonant","3672400":"Farever","3678970":"TBH: Task Bar Hero","3679080":"The Seven Deadly Sins: Origin","3681010":"Nioh 3","3687090":"Dice Hoarder","3699590":"Well Dweller","3699850":"The Devil's Due","3717070":"WWE 2K26","3717330":"Yakuza Kiwami","3717340":"Yakuza Kiwami 2","3722330":"Shift At Midnight","3727090":"Horses of Hoofprint Bay","3731020":"Five Hearts Under One Roof season2","3739580":"KORRIDOR","3751230":"Danganronpa 2x2","3751260":"The Blood of Dawnwalker","3751950":"Assassin's Creed Black Flag Resynced","3758950":"Death at Fleming Manor","3764200":"Resident Evil Requiem","3764730":"Winter Resort Simulator 3","3768760":"007 First Light","3787240":"MARVEL Tōkon: Fighting Souls","3788110":"DungeonBox","3797790":"Abyssal Lapidary","3808690":"Pathogenic","3812600":"ReStory: Chill Electronics Repairs","3834090":"YAPYAP","3844970":"Burglin' Gnomes","3858650":"Crushed In Time","3859630":"METAL GEAR SOLID: MASTER COLLECTION Vol.2","3875050":"MotoGP™26","3878090":"Pixel Survivors: Defense","3883570":"Invokyr","3884860":"The Wolf Among Us Remastered","3892270":"Gamble With Your Friends","3904850":"Approximately Up","3905450":"WheelMates","3914860":"Moss: The Forgotten Relic ","3917090":"Assetto Corsa Rally","3920610":"FATAL FRAME II: Crimson Butterfly REMAKE","3932890":"Escape from Tarkov","3934270":"How Many Dudes?","3936520":"Tour de France 2026","3936530":"Pro Cycling Manager 26","3937550":"Yakuza Kiwami 3 & Dark Ties","3940610":"EA SPORTS™ Madden NFL 27","3948120":"Scritchy Scratchy","3949040":"RV There Yet?","3960600":"Warrior Cats: Clans of the Forest","4001890":"How to Fish","4019220":"Dressmaker","4025700":"Heartopia","4032350":"EA SPORTS™ College Football 27","4078430":"STAR WARS: Galactic Racer™","4080030":"The Message from Deep Space","4080220":"EA SPORTS FC™ 27","4084710":"Rayman Legends Retold","4088360":"Funeral for the Sun","4094660":"Rivage","4096830":"S.O.N.A.R. - Submarine Operators Not Actually Ready","4108000":"Machine Party","4113940":"Sovereign Tower","4115450":"Phantom Blade Zero","4121170":"Fears to Fathom® - Scratch Creek","4126040":"Aniimo","4131730":"VHOLUME","4139890":"TROLLHEIM: GNOMES","4150720":"Drunken Goddess Reflux","4159680":"Barfender: CO-OP Bar Simulator","4160210":"The Artisan of Glimmith","4162040":"Zenless Zone Zero","4167640":"Horde of Distraction","4171850":"Trees Hate You","4183130":"WE'RE ALL IN!","4197610":"Librarian: Tidy Up the Arcane Library!","4223290":"Mega Man: Dual Override","4223760":"Foundation: Galactic Frontier","4225980":"Trails in the Sky 2nd Chapter","4231820":"Castlevania: Belmont's Curse","4245560":"Spyro™: A Realm Beyond","4251460":"Godzilla: Destroy All Monsters Melee Remastered","4253570":"Reshine","4259190":"Kingdom Rush 6: Genesis TD","4259360":"Milki Delivery","4260840":"STRANGER THAN HEAVEN","4262460":"ROB RUN","4282500":"hololive Dreams","4294490":"KOTAMON: My Sis Found A Super-Rare Card In Her Cereal Box, So I Became A Garbage Man To Find The Entire Collection And Earn $1,000,000","4304060":"SONIC PICO PARK","4312190":"CRACK","4314170":"Jibbers","4317690":"Crimson Moon","4324480":"Dirty Business","4348910":"Probably Stolen - Cyberpunk Shopkeeper Sim","4354570":"FINAL FANTASY VII REVELATION","4356430":"NBA 2K27","4358690":"Graveyard Keeper 2","4369130":"Chop Chop Inc.","4370210":"Split Brain Samsara","4380490":"Cat Mail Co.","4384550":"Call of Duty®: Black Ops 6","4411580":"Geareo","4411720":"Pro Basketball Manager 2027","4412320":"Dumb Ways to Build","4421010":"Bills Must Be Paid","4429430":"Origins Trading Card Game","4433840":"Starlit Archive: Idle Collector","4435490":"Call of Duty®: Modern Warfare® 4","4452700":"STAGE TOUR","4459590":"Slotbound","4461460":"Fantasy Blacksmith Simulator","4493130":"Ski-E-O! Ski Resort Tycoon","4508340":"NTE: Neverness to Everness","4530370":"Football Manager 27","4570720":"DragonSword : Awakening","4576490":"Casualties: Unknown","4618570":"Booster Pack Heroes","4627110":"Fell & Sell","4653750":"The Brave Few","4656000":"BOMBANANA!","4659620":"Touhou Koumakyou: New Classic - the Embodiment of Scarlet Devil","4661070":"HANDS OVER","4678800":"Train Sim World® 7 ","4704690":"MECCHA CHAMELEON","4707700":"Gold Mining Simulator - Definitive Edition","4715160":"Finals Week ✍🏻","4732690":"Arknights: Endfield","4738100":"10 Million Pixels","4738220":"NGL Biathlon 2027","4767480":"Lords of the Fallen II","4824220":"Meltdown Crew","4836540":"Company of Heroes 3: Final Stand","4876650":"Never Sort By Color","4893850":"The Serena Villa Files","4929280":"Act Normal","4935330":"The Backrooms : Threshold","4954910":"Scam With Your Friends","4981570":"Wand & Order: Tidy up the magic shop!","4984400":"Towers of Babble","4990940":"PC Store Together","4992070":"Sort Them Ducks","4992660":"Scawy Game","5019180":"Epic Seven","5037200":"just volleyball","5037510":"Playrooms","5053820":"Mimic Party","5061700":" Chill Boats: Sailing & Boat Simulator","5064170":"Go Next!","5064340":"DinoBones: Tidy Up the Museum","5066010":"Here Comes the Horde","5099290":"Dub Night Live","5117550":"Fart Together","5133900":"Can 'Em All","5138990":"Unharvest","5152560":"Quadrillion Carrots","5160800":"Find The Needle","5175310":"Worst Class Ever","5181520":"Mycelarium","5185890":"Zombies Aren't Real","5200620":"Dungeonbound","5228920":"Brick by Brick: Tidy Up the Small Town!","5246700":"Defilade","5258340":"One Million Coins","5266240":"Potato Please","5275590":"Dirt Town","5279840":"SCRAPSCRAP","5306540":"Groundwork Simulator","5335510":"Moon Sweepers","5427110":"Lost Bitcoin","5458210":"How They Built the Pyramids","5458740":"DataCenter Tycoon","5460910":"Mayday Airways","5472080":"SHRED A BILLION","5475960":"Incremental Traffic","5484940":"World League Football","5489350":"Galaxy Unwritten","5527800":"No Asteroids","5533400":"Dropnauts","5537490":"Darts Player Simulator","5575420":"Put Out The Sun","5595110":"Little Shit Farm","5608670":"Bow Before the Horde","5695060":"No More BzZz","5735060":"Auto Supply Simulator","5783200":"Boom and Bust: A Minister's Dilemma"})){
 const key=storeKey(title);storeIds.set(key,storeIds.has(key)?null:id)
}
function gameSteam(g){return /^steam-(\d+)$/.exec(g.id)?.[1]||catalogArt.get(g.key)?.steam||storeIds.get(storeKey(g.name))}
function setArtwork(img,g){
 const cache='vl-cover:'+g.id;img.loading='lazy';img.referrerPolicy='no-referrer';
 const steam=gameSteam(g),local=localStorage.getItem(cache);
 const sources=[local?.startsWith('data:image/webp;base64,')&&local,gameCovers[g.key],steam&&appSince(1,4,34)&&g.id.startsWith('steam-')&&'/app/cover?id='+steam];
 if(steam){
   const base='https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/'+steam+'/';
   sources.push(base+'library_600x900.jpg','https://cdn.akamai.steamstatic.com/steam/apps/'+steam+'/library_600x900.jpg',base+'header.jpg','https://cdn.akamai.steamstatic.com/steam/apps/'+steam+'/header.jpg')
 }
 const gid=/^gog-(\d+)$/.exec(g.id)?.[1]||catalogArt.get(g.key)?.gog;
 const hash=globalThis.vlGog?.[gid];
 if(hash)sources.splice(1,0,'https://images.gog-statics.com/'+hash+'.jpg');
 const title=({'GTA: San Andreas':'Grand Theft Auto: San Andreas','GTA: Vice City':'Grand Theft Auto: Vice City'})[directoryGames[g.key]]||directoryGames[g.key];
 if(title&&!/[\/]/.test(title))sources.push('https://static-cdn.jtvnw.net/ttv-boxart/'+encodeURIComponent(title)+'-285x380.jpg');
 const urls=sources.filter(Boolean);

 const next=()=>{const url=urls.shift();if(!url){img.hidden=true;img.parentElement?.classList.add("vl-no-art");return}img.src=url};
 img.onerror=next;img.onload=()=>{if(img.naturalWidth<70)next();else img.classList.toggle('landscape',img.naturalWidth>img.naturalHeight)};next();
}
function gameJacket(g){
 const tile=button('',()=>{},'vl-jacket'),img=new Image(),cache='vl-cover:'+g.id;
 tile.title=words('Choisir une jaquette','Choose cover','Cover wählen','Elegir portada','Scegli copertina','Выбрать обложку');
 tile.setAttribute('aria-label',tile.title+' · '+g.name);img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';
 tile.append(el('b',g.name.slice(0,1).toUpperCase()),img);setArtwork(img,g);
 tile.onclick=()=>{const choose=el('input');choose.type='file';choose.accept='image/jpeg,image/png,image/webp';choose.onchange=async()=>{
   if(!choose.files.length)return;
   try{const file=choose.files[0];if(!['image/jpeg','image/webp','image/png'].includes(file.type))throw Error('format');const photo=await shrink(file,320,480);img.hidden=false;img.src=photo.url;keep(cache,'data:image/webp;base64,'+photo.data)}catch{badPic(25)}
 };choose.click()};
 return tile
}
const gameTitle=()=>words('Jeu','Game','Spiel','Juego','Gioco','Игра');
const gameAll=()=>words('Tous les jeux','All games','Alle Spiele','Todos los juegos','Tutti i giochi','Все игры');
const gameGeneral=()=>words('Multijeux','Multigame','Spielübergreifend','Multijuego','Multigioco','Разные игры');
let directoryGame=localStorage.getItem('vl-directory-game')||'';
if(!Object.hasOwn(directoryGames,directoryGame))directoryGame='';
const hasGameMap=()=>!!directoryGame&&directoryGame!=='minecraft';
function gameSelect(value,mode){
 const pick=el('select');pick.setAttribute('aria-label',gameTitle());pick.className='vl-game';
 if(mode==='scope')pick.add(new Option(gameAll(),''));
 if(mode==='club')pick.add(new Option(gameGeneral(),'global'));
 for(const id of quickGames)pick.add(new Option(directoryGames[id],id));
 if(value&&catalogArt.has(value)&&!quickGames.includes(value))pick.add(new Option(directoryGames[value],value));
 pick.add(new Option('⌕  '+searchGame()+'…','__search'),mode?1:0);
 pick.addEventListener('change',e=>{
   if(pick.value!=='__search'){value=pick.value;return}
   e.stopImmediatePropagation();pick.value=value;
   if(mode==='scope')return gameGallery();
   const panel=el('div','','vl-inline-games'),q=el('input'),list=el('div');
   q.type='search';q.placeholder=searchGame();panel.append(q,list);pick.after(panel);pick.hidden=true;
   const close=()=>{panel.remove();pick.hidden=false;pick.focus()};
   const draw=()=>{const term=titleKey(q.value);list.replaceChildren();
     for(const [id,title] of gameRows.filter(r=>(r[0]!=='gta6'||pick.querySelector('[value=gta6]'))&&r[2].includes(term)).sort((a,b)=>a[2].indexOf(term)-b[2].indexOf(term)).slice(0,60)){
       const b=button('',()=>{if(!pick.querySelector('[value="'+id+'"]'))pick.add(new Option(title,id));pick.value=id;close();pick.dispatchEvent(new Event('change',{bubbles:true}))});b.textContent=title;list.append(b)
     }
   };
   q.oninput=draw;q.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();close()}if(e.key==='Enter'){e.preventDefault();list.firstChild?.click()}};
   panel.prepend(button('×',close));draw();q.focus()
 },true);
 pick.value=value;return pick
}
function changeDirectory(id){
 directoryGame=id;keep('vl-directory-game',id);
 serverPick.app='';serversShown=30;modLook.show='online';modLook.kind='';modLook.from=0;
 $('explore').dataset.drawn='';
 if(!id&&['play','mods','clips','ports'].includes(exploring)||exploring==='ports'&&id!=='gta6'){location.hash='explore';drawBand();return}
 if(exploring==='play')serversPage();else if(location.hash==='#map'||exploring==='map')mapPage();else if(exploring==='mods')modsPage();else if(exploring==='clubs')explorePage();else location.hash='explore'
}
function clubCard(c,actions=[],code){
 const card=el('article','','club-card'),art=el('div','','club-art'),body=el('div','','club-body'),line=el('div','','club-line');
 card.style.setProperty('--tint',c.color);paintPic(art,clubPicture(c,code),'background',false);
 art.append(el('span',kindName(c.kind),'club-tag'));if(c.adult)art.append(el('span','18+','club-tag club-adult'));if(!c.public){const lock=el('span','','club-tag');lock.append(icon('lock'),w('private'));art.append(lock)}
 if(c.flags?.length){const row=el('span','','club-flags');row.append(...c.flags.map(clubFlag));art.append(row)}
 // Signs in place of words: the line never breaks, whatever the language (31/12/2026, the user).
 const sign=(shape,n,said,cls)=>{const x=el('span','',cls);if(shape)x.append(icon(shape));x.append(n.toLocaleString(locale));x.title=said;x.setAttribute('aria-label',said);return x};
 line.append(el('span',directoryGames[c.game]||gameGeneral(),'club-game'),sign('people',c.members,plural(c.members),'club-sign'));if(c.online)line.append(sign('',c.online,c.online+' '+w('online'),'club-on club-sign'))
 body.append(clubIcon(c,code),el('h3',c.name||w('namePlace')),el('p',c.about||''),line,...actions);card.append(art,body);return card
}
// The band: home, communities, create, explore.
const homeName=()=>state?.homeCard?.name||'VIceLink';
const allMine=()=>[...(state.user?state.home!==false:!exploring&&room&&!clubIn(room))?[{id:0,name:homeName(),ids:state.access.filter(id=>!clubIn(id))}]:[],...(state.clubs||[]).filter(c=>!c.brief).map(c=>({...c,ids:c.rooms.map(r=>r.id)}))];   // (a lobby is on the Lobbies page only)
function drawBand(){
 adminButton();
 const stick=mySmiles(true).length;if(stick!==toolsFor){toolsFor=stick;buildTools()}
 const band=$('clubs'),count=ids=>[ids.reduce((n,id)=>n+unreadIn(id),0),ids.some(pingIn)],off=state.user?myOrder().off||[]:[],every=bandOrder(allMine());
 // Unpinned: only in "My communities", and here while it is looked at.
 const list=every.filter(c=>!off.includes(c.id)||!exploring&&place===c.id),away=every.filter(c=>!list.includes(c)).flatMap(c=>c.ids);
 const now=JSON.stringify([directoryGame,locale,place,exploring,clubIn(joined),!!joined,list.map(c=>[c.id,c.name,c.color,c.version,...count(c.ids)]),count(away),every.length,state.mods,state.mapWaiting,state.clubsAsked,myLobbies().map(c=>[c.id,...count(c.rooms.map(r=>r.id))])]);
 if(now===bandDrawn)return;
 bandDrawn=now;const at=band.scrollLeft;band.replaceChildren();
 if(state.user&&every.length>1){const b=button('',()=>{drawer();myClubsPage()},'club-pill club-new club-all'),[n,ping]=count(away);b.title=mWords('mine');b.setAttribute('aria-label',mWords('mine'));b.append(icon('grid'));if(n)b.append(badge(n,ping));band.append(b)}
 for(const c of list){
   const b=button('',()=>{drawer();if(c.id)openClub(c);else location.hash=state.access.includes(lastRoom.get(0))?lastRoom.get(0):'general'},'club-pill'),[n,ping]=count(c.ids);b.dataset.tab=c.id?clubHome(c):'general';
   if(c.id)b.append(clubIcon(c));else{const logo=el('span','','club-icon'),img=new Image();img.alt='';img.src=homeLogo();logo.append(img);b.append(logo)}
   b.append(el('span',c.name,'club-name'));if(joined&&clubIn(joined)===c.id)b.append(icon('mic'));if(n)b.append(badge(n,ping));if((myOrder().mute||[]).includes(c.id)){b.classList.add('hushed');b.append(icon('off'))}
   if(!exploring&&place===c.id){b.classList.add('active');b.setAttribute('aria-current','page')}
   b.title=c.name+(state.user?'\n'+w('orderHint'):'');b.dataset.club=c.id;band.append(b)
 }
 const add=button('',()=>state.user?clubCreate():auth(true),'club-pill club-new');add.append(icon('plus'),el('b',w('create')));add.classList.add('create-tab');
 const look=button('',()=>{drawer();location.hash='explore'},'club-pill club-new');look.append(icon('compass'),el('span',w('explore')));
 const shelf=button('',()=>{drawer();location.hash='creations'},'club-pill club-new');shelf.append(icon('box'),el('span',mw('title')));const news=(state.mods?.waiting||0)+(state.mods?.news||0);if(news)shelf.append(badge(news));
 look.dataset.tab='explore';shelf.dataset.tab='creations';const reel=button('',()=>{drawer();location.hash='clips'},'club-pill club-new');reel.append(icon('film'),el('span',cw('title')));reel.dataset.tab='clips';reel.hidden=!state.access.includes('clips');const lobby=button('',()=>{drawer();location.hash='lobbies'},'club-pill club-new');lobby.append(icon('volume'),el('span',lw('title')));lobby.dataset.tab='lobbies';lobby.hidden=!state.user;const den=!exploring&&myClub(place)?.brief,[lobbyNew,lobbyPing]=count(myLobbies().flatMap(c=>c.rooms.map(r=>r.id)));if(myClub(clubIn(joined))?.brief)lobby.append(icon('mic'));if(lobbyNew)lobby.append(badge(lobbyNew,lobbyPing));if(state.clubsAsked)look.append(badge(state.clubsAsked));const here=den?lobby:exploring==='lobbies'?lobby:exploring==='mods'?shelf:exploring==='clubs'?look:exploring==='clips'?reel:null;if(here){here.classList.add('active');here.setAttribute('aria-current','page')}
 const chart=button('',()=>{drawer();location.hash='map'},'club-pill club-new');chart.append(icon('map'),el('span',pw_('title')));chart.dataset.tab='map';chart.hidden=!state.user||!hasGameMap();if(exploring==='map')chart.classList.add('active');if(state.mapWaiting&&directoryGame==='gta6')chart.append(badge(state.mapWaiting));
 const play=button('',()=>{drawer();location.hash='play'},'club-pill club-new');play.append(icon('rack'),el('span',sw('title')));play.dataset.tab='play';if(exploring==='play')play.classList.add('active');
 // The pages of VIceLink stand in the header, before the account; the band keeps the communities.
 const start=button('',()=>{drawer();if(directoryGame==='gta6')playDialog();else libraryPage(directoryGame)},'page-tab play-tab');start.append(icon('start'),el('b',plw('play')));
 for(const b of [add,look,play,shelf,chart,reel,lobby]){b.classList.replace('club-pill','page-tab');b.setAttribute('aria-label',b.querySelector('span,b').textContent)}
 for(const b of [look,play]){b.classList.add('create-tab');b.querySelector('span').replaceWith(el('b',b.getAttribute('aria-label')))}
 // Without a chosen game nothing of a game is offered (30/12/2026, the user); the ports are GTA VI's alone.
 for(const b of [start,play,shelf])b.hidden=!directoryGame;reel.hidden=reel.hidden||!directoryGame;
 let mine=$('my-ports');if(!mine){mine=button('',()=>{drawer();location.hash='ports'});mine.id='my-ports';mine.append(icon('pad'),el('span',''));$('admin').after(mine)}
 mine.hidden=directoryGame!=='gta6';mine.title=portsName();mine.setAttribute('aria-label',portsName());mine.lastChild.textContent=portsName();mine.setAttribute('aria-pressed',String(exploring==='ports'));
 const picker=gameSelect(directoryGame,'scope');picker.id='directoryGame';picker.onchange=()=>changeDirectory(picker.value);
 const controls=el('div','','vl-directory'),lib=button('',()=>libraryPage());lib.append(icon('pad'),el('b',libraryTitle()));const gallery=button('',gameGallery,'vl-gallery-open');gallery.title=gameAll();gallery.setAttribute('aria-label',gameAll());if(directoryGame){const cover=new Image();setArtwork(cover,{id:'catalog-'+directoryGame,key:directoryGame,name:directoryGames[directoryGame]});cover.alt='';gallery.append(cover)}else gallery.append(icon('box'));controls.append(lib,gallery,picker);document.querySelector('.vl-directory')?.remove();$('tabs').after(controls);
 $('pages').replaceChildren(start,add,look,play,shelf,chart,reel,lobby);band.hidden=!band.children.length;band.scrollLeft=at;band.querySelector('.active')?.scrollIntoView({block:'nearest',inline:'nearest'})
}
// --- Pictures of the categories and channels
// The icon of the official community: its own, or the logo.
const homeLogo=()=>state?.art?.['home-icon']?mediaBase+'art?key=home-icon&v='+state.art['home-icon']:'/vl-vicelink.png';
const artUrl=key=>state.art?.[key]?'url("'+mediaBase+'art?key='+encodeURIComponent(key)+'&v='+state.art[key]+(String(state.art[key])[0]==='v'?'&film':'')+'")':'';
// The address of a picture goes in the style of the node; a film cannot, it plays behind the text instead.
// In the lists it stays still until the mouse is on it, and nothing loads before it can be seen.
const nearFilm=new IntersectionObserver(list=>{for(const {target:v,isIntersecting:on} of list){if(on&&!v.src)v.src=v.dataset.src;if(v.dataset.live)on?calmPlay(v):v.pause()}},{rootMargin:'80px'});
function paintPic(node,css,name='--pic',live=true){
 const url=/^url\("(.*[#&]film)"\)$/.exec(css||'')?.[1],host=node.tagName==='DETAILS'?node.querySelector('summary')||node:node,old=[...host.children].find(x=>x.classList.contains('film'));
 if(old&&old.firstChild.dataset.src!==url){nearFilm.unobserve(old.firstChild);old.remove()}
 if(!url){if(name==='background')node.style.backgroundImage=css;else if(css)node.style.setProperty(name,css);else node.style.removeProperty(name);host.classList.remove('has-film');return}
 if(name==='background')node.style.backgroundImage='none';else node.style.setProperty(name,'none');host.classList.add('has-film');
 if(old&&old.firstChild.dataset.src===url)return;
 const box=el('span','','film'),v=filmNode('');v.removeAttribute('src');v.dataset.src=url;if(live)v.dataset.live='1';box.append(v);host.prepend(box);nearFilm.observe(v);
 if(!live){host.addEventListener('mouseenter',()=>{if(v.isConnected&&v.src)calmPlay(v)});host.addEventListener('mouseleave',()=>v.pause())}
}
const canPaint=key=>{if(!ordinary())return false;const club=/^c(\d+)[-:]/.exec(key);return club?!!myClub(Number(club[1]))?.can.includes('rooms'):!!state.panel?.includes('rooms')};
function setArt(node,key,first,name='--pic',live=false){const own=artUrl(key);node.classList.toggle('custom',!!own);paintPic(node,own||first,name,live)}
function paintButton(key,title,first){
 const b=ico('','image',e=>{e.preventDefault();e.stopPropagation();artDialog(key,title,first)});b.classList.add('paint');b.title=w('picture');b.setAttribute('aria-label',w('picture')+' · '+title);return b
}
// The picture itself, small, in the lists of the centre: a click changes it, the cross puts the first one back.
function artThumb(key,title,first,again){
 const box=el('span','','art-thumb'),send=async picture=>{await api('art',{key,picture});state=await api('state');route(true);await again()};
 const b=button('',()=>bigPicker(async file=>{let pic;try{pic=await shrink(file,1400,500,()=>true)}catch(e){return badBig(e)}await send(pic.data)}));
 setArt(b,key,first);b.title=w('picture');b.setAttribute('aria-label',w('picture')+' · '+title);b.append(icon('image'));box.append(b);
 if(state.art?.[key])box.append(ico(w('firstPic'),'remove',()=>send(null)));
 return box
}
// The centre of a community: its banner and its logo on top, everything there is to change on the left.
const centreIcons={smiles:'smile',look:'image',rooms:'hash',roles:'crown',people:'people',invites:'link',bots:'code',more:'gear'};
function centreShow(name,{rename,tabs,tab,go,picture,face,line,banner,logo,clear},page){
 const wrap=el('div','','options centre'),nav=el('nav','','options-nav'),body=el('div','','options-body'),top=el('div','','centre-top'),text=el('div'),acts=el('div','','centre-acts');
 for(const [key,title] of tabs){const b=button('',()=>go(key));b.append(icon(centreIcons[key]||'gear'),el('span',w(title)));b.setAttribute('aria-pressed',String(key===tab));nav.append(b)}
 if(logo){const b=button('',logo,'centre-logo');b.title=w('changeLogo');b.setAttribute('aria-label',w('changeLogo'));b.append(face,icon('edit'));top.append(b)}else top.append(face);

 const title=el('b',name);text.append(title,el('small',line));top.append(text);
 // The name, changed where it stands.
 if(rename){const change=words('Changer le nom','Change the name','Namen ändern','Cambiar el nombre','Cambia il nome','Изменить название'),pen=ico(change,'edit',()=>{
   const f=el('form','','centre-name'),box=el('input'),ok=el('button',t('Enregistrer'),'primary');ok.type='submit';box.maxLength=40;box.minLength=2;box.required=true;box.value=name;box.setAttribute('aria-label',change);f.append(box,ok);
   f.onsubmit=async e=>{e.preventDefault();const to=box.value.trim();if(to===name)return f.replaceWith(title);ok.disabled=true;try{await rename(to)}catch(err){ok.disabled=false;notify(err.status===409?words('Ce nom est réservé.','This name is reserved.','Dieser Name ist reserviert.','Este nombre está reservado.','Questo nome è riservato.','Это название занято.'):err.message)}};
   f.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();f.replaceWith(title)}};title.replaceWith(f);box.select()});pen.classList.add('centre-pen');title.append(pen)}
 if(banner){const b=button('',banner);b.append(icon('image'),el('span',w('changeBanner')));acts.append(b);if(clear)acts.append(ico(w('firstPic'),'remove',clear))}
 top.append(acts);paintPic(top,picture);body.append(top,page);wrap.append(nav,body);
 const old=document.querySelector('.centre .options-body'),at=old&&old.dataset.tab===name+tab?old.scrollTop:0;body.dataset.tab=name+tab;
 show(w('centre',name),wrap);body.scrollTop=at
}
const runsHome=()=>ordinary()&&!!state.user&&!state.panel?.includes('view')&&!!state.panel?.includes('rooms');
// The same centre for the official community. Its channels and roles belong to the owner of the site; the staff with the
// right "rooms" changes the pictures and the order.
async function homeCentre(tab='look'){
 if(!runsHome())return;
 const lead=state.user.role==='admin',data=lead?await api('admin?q='):null,again=()=>homeCentre(tab),page=el('div','','account-page club-page');
 const reload=async()=>{state=await api('state');route(true);await again()};
 const act=async body=>{await api('admin',body);await reload()},move=async body=>{await api('arrange',{place:0,...body});await reload()};
 const field=(title,...nodes)=>{const box=el('div','','account-field');box.append(el('b',title),...nodes);return box};
 const arrows=(first,last,go)=>{const up=ico(w('up'),'up',()=>go(-1)),down=ico(w('down'),'down',()=>go(1));up.disabled=first;down.disabled=last;return state.arrange?[up,down]:[]};
 const drawn=homePics(),zones=state.zones.map(name=>({name,ids:(state.groups[name]||[]).filter(id=>!state.caps[id])})),voice=Object.keys(state.caps).filter(id=>!clubIn(id));
 if(tab==='look'){if(!lead)page.append(homeCard({...state.homeCard,members:homePeople().length,online:0,joined:true},true));
   else{const h=state.homeCard||{};page.append(clubForm({id:0,game:h.game||'global',version:0,name:homeName(),about:h.about||w('homeText'),kind:h.kind||'play',color:h.color||clubTints[0],flags:h.flags||[],members:homePeople().length,online:h.online||0,public:true,iconUrl:homeLogo(),bannerUrl:(artUrl('home')||picUrl('avenue')).replace(/^url\("?|"?\)$/g,'')},t('Enregistrer'),async body=>{
     if(body.icon)await api('art',{key:'home-icon',picture:body.icon});if(body.banner)await api('art',{key:'home',picture:body.banner});
     if(body.name!==homeName())await api('admin',{op:'homeName',name:body.name});await act({op:'homeCard',game:body.game,about:body.about===w('homeText')?'':body.about,kind:body.kind,color:body.color,flags:body.flags||h.flags||[]});notify(words('Enregistré','Saved','Gespeichert','Guardado','Salvato','Сохранено'))}))}
   if(lead)page.append(field(words('Thème','Theme','Design','Tema','Tema','Тема'),...themePart(0,()=>state.homeCard,body=>api('admin',{op:'homeTheme',...body}))))}
 if(tab==='rooms'){
   const check=(text,on)=>{const l=el('label','','toggle'),i=el('input');i.type='checkbox';i.checked=on;l.append(i,document.createTextNode(text));return l};
   const edit=r=>{
     const f=el('form','','club-room-form'),line=el('div'),name=el('input'),type=el('select'),seats=el('select'),group=el('select'),fresh=el('input'),go=el('button',t('Enregistrer'),'primary');go.type='submit';
     name.required=true;name.maxLength=36;name.value=r?.name||'';name.placeholder=w('name');name.setAttribute('aria-label',w('name'));
     type.append(new Option(w('text'),'0'),new Option(w('voice'),'1'));type.value=r?.cap?'1':'0';type.disabled=!!r;type.setAttribute('aria-label',w('kind'));
     seatChoices(seats,r?.cap);
     const names=[...new Set([...state.zones,...data.rooms.map(x=>x.category)])];for(const g of names)group.append(new Option(t(g),g));group.append(new Option(w('newGroup'),'+'));group.value=r?.category||names[0];group.setAttribute('aria-label',w('group'));
     fresh.maxLength=28;fresh.placeholder=w('group');fresh.setAttribute('aria-label',w('group'));
     const who=(key,title)=>{
       const box=el('fieldset'),all=check(t('Tout le monde'),r?r[key].includes('*'):true),list=data.roles.filter(x=>x.id!=='admin').map(x=>{const l=check(t(x.name),!!r?.[key].includes(x.id));l.firstChild.value=x.id;return l});
       box.append(el('legend',title),all,...list);box.onchange=()=>{for(const l of list)l.hidden=all.firstChild.checked};box.onchange();
       box.read=()=>all.firstChild.checked?['*']:list.filter(l=>l.firstChild.checked).map(l=>l.firstChild.value);return box
     };
     const read=who('read',t('Lire ou voir')),write=who('write',t('Écrire ou rejoindre'));
     const sync=()=>{seats.hidden=type.value!=='1';fresh.hidden=group.value!=='+';fresh.required=!fresh.hidden};type.onchange=group.onchange=sync;sync();
     line.append(name,type,seats,group,fresh);f.append(line,read,write,el('p',t('Les administrateurs gardent tous les accès.')),saveBar(go,again));
     f.onsubmit=async e=>{e.preventDefault();go.disabled=true;try{await act({op:'room',id:r?.id,name:name.value.trim(),category:group.value==='+'?fresh.value.trim():group.value,cap:type.value==='1'?Number(seats.value):0,read:read.read(),write:write.read()})}finally{go.disabled=false}};
     return f
   };
   const roomRow=(id,first,...buttons)=>{
     const r=data?.rooms.find(x=>x.id===id),row=el('div','','club-row');
     row.append(artThumb(id,label(id),first,again),icon(state.caps[id]?'volume':state.restricted?.includes(id)?'lock':state.locked?.includes(id)?'megaphone':'hash'),el('b',label(id)),el('small',state.caps[id]?seatsText(state.caps[id]):''),...buttons);
     if(r)row.append(ico('Modifier','edit',()=>page.replaceChildren(subPage(label(id),again,edit(r)))));
     if(r&&id!=='general')row.append(ico('Supprimer','remove',()=>{if(confirm(w('dropRoom')))return act({op:'dropRoom',id})}));
     return row
   };
   page.append(el('p',w('picHint'),'club-note'));
   zones.forEach((g,i)=>{
     const box=el('div','','club-rows'),head=el('div','','club-row club-zone-row'),key='z:'+g.name;
     if(g.ids.length)head.append(artThumb(key,t(g.name),picUrl(drawn.zones[g.name]),again));
     head.append(el('b',t(g.name)),...arrows(!i,i===zones.length-1,step=>move({kind:'zone',item:key,before:step<0?'z:'+zones[i-1].name:zones[i+2]?'z:'+zones[i+2].name:null})));
     if(lead&&g.ids.length)head.append(ico('Modifier','edit',()=>{
       const f=el('form','','club-room-form'),line=el('div'),name=el('input'),go=el('button',t('Enregistrer'),'primary');go.type='submit';name.required=true;name.maxLength=28;name.value=t(g.name);name.setAttribute('aria-label',w('name'));line.append(name,go);f.append(line);
       f.onsubmit=e=>{e.preventDefault();const to=name.value.trim();return to===t(g.name)||to===g.name?again():act({op:'zone',from:g.name,to})};head.replaceWith(f);name.focus()
     }));
     box.append(head,...g.ids.map((id,n)=>roomRow(id,picUrl(drawn.bar(id)),...arrows(!i&&!n,i===zones.length-1&&n===g.ids.length-1,step=>{
       if(g.ids[n+step])return move({kind:'room',item:id,group:key,before:step<0?g.ids[n-1]:g.ids[n+2]??null});
       const next=zones[i+step];return move({kind:'room',item:id,group:'z:'+next.name,before:step<0?null:next.ids[0]??null})
     }))));page.append(box)
   });
   if(voice.length){
     const box=el('div','','club-rows'),head=el('div','','club-row club-zone-row');head.append(el('b',t('Salons vocaux')));
     box.append(head,...voice.map((id,n)=>roomRow(id,picUrl(drawn.seats[id]),...arrows(!n,n===voice.length-1,step=>move({kind:'voice',item:id,before:step<0?voice[n-1]:voice[n+2]??null})))));page.append(box)
   }
   if(lead)page.prepend(roomTools([['plus',w('addRoom'),()=>page.replaceChildren(subPage(w('addRoom'),again,edit())),1],['people',hiWords('title'),()=>page.replaceChildren(subPage(hiWords('title'),again,welcomeForm(data.rooms.filter(r=>!r.cap&&r.id!=='clips').map(r=>[r.id,label(r.id)]),state.welcome,homeName(),set=>act({op:'welcome',...set}))))]]))
 }
 const face=el('span','','club-icon'),img=new Image();img.alt='';img.src=homeLogo();face.append(img);
 const send=async picture=>{await api('art',{key:'home',picture});await reload()};
 centreShow(homeName(),{rename:lead?async name=>{await api('admin',{op:'homeName',name});await reload()}:null,tab,tabs:[['look','tabLook'],['rooms','tabRooms'],...(lead?[['roles','tabRoles'],['people','tabPeople']]:[])],go:key=>key==='roles'?adminPanel('roles'):key==='people'?adminPanel('users'):homeCentre(key),
   picture:artUrl('home')||picUrl('avenue'),face,line:plural(homePeople().length),banner:()=>bigPicker(async file=>{let pic;try{pic=await shrink(file,1400,500,()=>true)}catch(e){return badBig(e)}await send(pic.data)}),logo:()=>picker(async file=>{let pic;try{pic=await shrink(file,256,256)}catch{return badPic(2)}await api('art',{key:'home-icon',picture:pic.data});await reload()}),
   clear:state.art?.home?()=>send(null):null},page)
}
function artDialog(key,title,first){
 const page=el('div','','club-share'),view=el('div','','art-view'),line=el('div','','photo-actions'),club=clubIn(key.replace(':','-'));
 setArt(view,key,first,'--pic',true);view.append(el('b',title));
 const send=async picture=>{await api('art',{key,picture});state=await api('state');route(true);artDialog(key,title,first)};
 const choose=button('',()=>bigPicker(async file=>{let pic;try{pic=await shrink(file,1400,500,()=>true)}catch(e){return badBig(e)}await send(pic.data)}),'primary');choose.append(icon('image'),w('choosePic'));line.append(choose);
 if(state.art?.[key]){const back=button('',()=>send(null));back.textContent=w('firstPic');line.append(back)}
 page.append(view,line,el('p',w(bigOk()?'picNote':'picSmall')));
 if(ordinary()&&(club||adminMode())){const edit=button('',()=>club?clubManage(club,'rooms'):homeCentre('rooms'));edit.textContent=w('editRooms');page.append(edit)}
 show(w('picture'),page)
}
// A category: its picture, its channels, and the button that changes the picture.
function zoneBox(key,name,ids,first,open){
 const d=el('details','','zone'),title=el('summary'),chips=el('div','','chips');title.append(el('span',name));
 d.dataset.group=key;d.open=open;if(arranges())title.title=w('orderHint');setArt(d,key,first);
 const count=ids.reduce((n,id)=>n+unreadIn(id),0);if(count)title.append(badge(count,ids.some(pingIn)));
 if(canPaint(key)&&(ids.length||place))title.append(paintButton(key,name,first));
 chips.append(...ids.map(roomButton));d.append(title,chips);return d
}
// The picture at the top of a channel: its own, or the one of its category if somebody chose one.
const zoneKey=id=>{const club=clubIn(id);if(club){const r=myClub(club)?.rooms.find(x=>x.id===id);return r?.group?'c'+club+':'+r.group:''}const g=Object.keys(state.groups).find(k=>state.groups[k].includes(id));return g?'z:'+g:''};
function barPicture(){
 const bar=document.querySelector('#chat .bar'),c=myClub(place),key=state.art?.[room]?room:zoneKey(room);
 setArt(bar,key,bandPicture(room),'--bar',true);if(c?.banner)bar.classList.add('custom')
}
function bandPicture(id){const c=myClub(place);return c?.banner?clubPicture(c):picUrl((c?clubPics(c):homePics()).bar(id||'general'))}
const seatsText=n=>n===99?words('Sans limite','No limit','Ohne Limit','Sin límite','Senza limite','Без ограничения'):w('seats')+' : '+n;
function seatChoices(seats,now){seats.append(new Option(seatsText(99),99));for(let n=2;n<=16;n++)seats.append(new Option(seatsText(n),n));seats.value=now||8;seats.setAttribute('aria-label',w('seats'))}
// The channels of a community, under its own card.
function clubRail(nav,filter,old){
 const c=myClub(place),head=el('div','','club-head'),names=el('div'),act=el('div','','club-act'),top=el('div','','club-top');
 paintPic(top,clubPicture(c));top.style.setProperty('--tint',c.color);
 names.append(el('b',c.name),el('small',plural(c.members)+(c.online?' · '+c.online+' '+w('online'):'')));head.append(clubIcon(c),names);
 if(c.code){const b=button('',()=>clubShare(c));b.append(icon('people'),w('invite'));act.append(b)}
 const m=button('',()=>clubManage(c.id)),tools=clubTabs(c).length;m.append(icon(tools?'gear':'book'),w(tools?'manage':'infos'));act.append(m);
 top.append(head,act);nav.append(top);
 const wear=wearButton(c.id,c.theme);if(wear)nav.append(wear);
 if(c.archived){const box=el('div','','club-asleep');box.append(el('p',words('Archivée : personne n’est venu depuis 6 mois. On peut encore lire, plus écrire.','Archived: nobody came for 6 months. You can still read, not write.','Archiviert: Seit 6 Monaten war niemand da. Lesen geht noch, schreiben nicht.','Archivada: nadie vino en 6 meses. Aún se puede leer, no escribir.','Archiviata: nessuno è venuto per 6 mesi. Si può ancora leggere, non scrivere.','В архиве: 6 месяцев никто не заходил. Читать можно, писать нет.')));const boss=state.user?.role==='admin';if(boss||c.role==='owner'){const b=button(boss?words('Réactiver','Reopen','Reaktivieren','Reactivar','Riattiva','Открыть снова'):words('Demander la réactivation','Ask to reopen it','Reaktivierung anfragen','Pedir la reactivación','Chiedi la riattivazione','Попросить открыть снова'),async()=>{await api('club',{op:'wake',id:c.id});state=await api('state');orderDrawn();if(!boss)notify(words('Demande envoyée. L’équipe va la rouvrir.','Request sent. The team will reopen it.','Anfrage gesendet. Das Team öffnet sie wieder.','Solicitud enviada. El equipo la reabrirá.','Richiesta inviata. Lo staff la riaprirà.','Запрос отправлен. Команда откроет его снова.'))},'primary');if(c.asked&&!boss){b.disabled=true;b.textContent=words('Demande envoyée. L’équipe va la rouvrir.','Request sent. The team will reopen it.','Anfrage gesendet. Das Team öffnet sie wieder.','Solicitud enviada. El equipo la reabrirá.','Richiesta inviata. Lo staff la riaprirà.','Запрос отправлен. Команда откроет его снова.')}box.append(b)}nav.append(box)}
 if(c.brief){const out=button('',async()=>{if(joined&&clubIn(joined)===c.id)await leave();else await api('club',{op:'leave',id:c.id});state=await api('state');location.hash='lobbies'},'danger lobby-out');out.append(icon('leave'),el('span',lw('out')));nav.append(el('p',lw('brief'),'club-note'),out)}
 if(!filter)nav.append(...eventRail(c));const drawn=clubPics(c).zones;
 for(const g of c.groups){
   const key='c'+c.id+':'+g.id,found=c.rooms.filter(r=>r.group===g.id&&!r.cap&&(g.name+' '+r.name).toLowerCase().includes(filter)).map(r=>r.id);
   if(found.length||!filter&&(canPaint(key)||arranges()))nav.append(zoneBox(key,c.brief?'Lobby':g.name,found,picUrl(drawn[g.id]),!!filter||(old.get(key)??true)))
 }
}
async function loadClub(id){
 if(!id)return;
 const data=await api('club?id='+id).catch(()=>null);if(!data)return;
 clubData.set(id,data);if(place===id)directory();return data
}
// --- Our own right click ------------------------------------------------------------------------------
// What is under the mouse says what the menu offers. Shift + right click keeps the browser's own (spelling, for instance).
Object.assign(paths,{music:'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0M20 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0',mouse:'M12 3a6 6 0 0 1 6 6v6a6 6 0 0 1-12 0V9a6 6 0 0 1 6-6M12 7v4',online:'M20 12a8 8 0 1 1-16 0a8 8 0 1 1 16 0M8.500 12L11 14.500L15.500 10',busy:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M7.500 12H16.500',cross:'M5 5L19 19M19 5L5 19',reply:'M9 5L3 11L9 17M3 11H14Q21 11 21 19',open:'M14 4H20V10M20 4L11 13M18 14V20H4V6H10',download:'M12 3V15M7 10L12 15L17 10M4 20H20',copy:'M8 8H20V21H8ZM16 8V3H4V16H8',grid:'M4 4H10V10H4ZM14 4H20V10H14ZM4 14H10V20H4ZM14 14H20V20H14Z',id:'M3 5H21V19H3ZM7 9V15M11 9V15M11 9H13Q17 9 17 12T13 15H11',unpin:'M3 3L21 21M9 4H15L16 11L18 14H13M11 14H6L8 11L8.500 8M12 14V21'});
const mWords=k=>({copy:words('Copier','Copy','Kopieren','Copiar','Copia','Копировать'),cut:words('Couper','Cut','Ausschneiden','Cortar','Taglia','Вырезать'),paste:words('Coller','Paste','Einfügen','Pegar','Incolla','Вставить'),all:words('Tout sélectionner','Select all','Alles auswählen','Seleccionar todo','Seleziona tutto','Выделить всё'),
 copyText:words('Copier le texte','Copy the text','Text kopieren','Copiar el texto','Copia il testo','Копировать текст'),msgLink:words('Copier le lien du message','Copy the message link','Nachrichtenlink kopieren','Copiar el enlace del mensaje','Copia il link del messaggio','Копировать ссылку на сообщение'),
 msgId:words('Copier l’ID du message','Copy the message ID','Nachrichten-ID kopieren','Copiar el ID del mensaje','Copia l’ID del messaggio','Копировать ID сообщения'),pic:words('Copier l’image','Copy the picture','Bild kopieren','Copiar la imagen','Copia l’immagine','Копировать картинку'),picSave:words('Enregistrer l’image','Save the picture','Bild speichern','Guardar la imagen','Salva l’immagine','Сохранить картинку'),
 link:words('Copier le lien','Copy the link','Link kopieren','Copiar el enlace','Copia il link','Копировать ссылку'),openLink:words('Ouvrir le lien','Open the link','Link öffnen','Abrir el enlace','Apri il link','Открыть ссылку'),react:words('Réagir','React','Reagieren','Reaccionar','Reagisci','Реакция'),reply:words('Répondre','Reply','Antworten','Responder','Rispondi','Ответить'),mention:words('Mentionner','Mention','Erwähnen','Mencionar','Menziona','Упомянуть'),
 profile:words('Voir le profil','See the profile','Profil ansehen','Ver el perfil','Vedi il profilo','Открыть профиль'),dm:words('Message privé','Private message','Private Nachricht','Mensaje privado','Messaggio privato','Личное сообщение'),userId:words('Copier l’ID du membre','Copy the member ID','Mitglieds-ID kopieren','Copiar el ID del miembro','Copia l’ID del membro','Копировать ID участника'),
 roomLink:words('Copier le lien du salon','Copy the channel link','Kanallink kopieren','Copiar el enlace del canal','Copia il link del canale','Копировать ссылку на канал'),roomId:words('Copier l’ID du salon','Copy the channel ID','Kanal-ID kopieren','Copiar el ID del canal','Copia l’ID del canale','Копировать ID канала'),roomSet:words('Régler ce salon','Channel settings','Kanal einstellen','Ajustes del canal','Impostazioni del canale','Настройки канала'),
 open:words('Ouvrir','Open','Öffnen','Abrir','Apri','Открыть'),unpin:words('Désépingler du haut','Unpin from the top','Oben lösen','Desfijar de arriba','Togli dall’alto','Открепить сверху'),pin:words('Épingler en haut','Pin to the top','Oben anheften','Fijar arriba','Fissa in alto','Закрепить сверху'),clubId:words('Copier l’ID de la communauté','Copy the community ID','Community-ID kopieren','Copiar el ID de la comunidad','Copia l’ID della community','Копировать ID сообщества'),
 leave:words('Quitter la communauté','Leave the community','Community verlassen','Salir de la comunidad','Lascia la community','Покинуть сообщество'),mine:words('Mes communautés','My communities','Meine Communitys','Mis comunidades','Le mie community','Мои сообщества'),note:words('L’épingle choisit celles qui restent en haut. Les autres sont toujours là, avec leurs messages non lus.','The pin chooses those that stay at the top. The others are always here, with their unread messages.','Die Nadel bestimmt, welche oben bleiben. Die anderen findest du immer hier, mit ihren ungelesenen Nachrichten.','El pin elige las que se quedan arriba. Las demás siguen aquí, con sus mensajes sin leer.','La puntina sceglie quelle che restano in alto. Le altre sono sempre qui, con i messaggi non letti.','Булавка оставляет сообщество сверху. Остальные всегда здесь, со своими непрочитанными.'),
 keys:words('Utilise Ctrl + V ici.','Use Ctrl + V here.','Nutze hier Strg + V.','Usa Ctrl + V aquí.','Usa Ctrl + V qui.','Используйте Ctrl + V.')})[k];
let openedMenu;
function closeMenu(){openedMenu?.remove();openedMenu=undefined}
function menuAt(x,y,groups){
 closeMenu();groups=groups.map(g=>g.filter(Boolean)).filter(g=>g.length);if(!groups.length)return false;
 const box=openedMenu=el('div','','our-menu');box.setAttribute('role','menu');box.popover='manual';
 groups.forEach((g,i)=>{if(i)box.append(el('hr'));for(const [shape,text,run,kind] of g){const b=button('',()=>{closeMenu();run()},kind||'');b.setAttribute('role','menuitem');b.append(icon(shape),el('span',text));box.append(b)}});
 box.onmousedown=e=>e.preventDefault();   // the words selected stay selected
 box.onkeydown=e=>{const list=[...box.querySelectorAll('button')],at=list.indexOf(document.activeElement);if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();list[(at+(e.key==='ArrowDown'?1:-1)+list.length)%list.length].focus()}else if(['Escape','Tab'].includes(e.key)){e.preventDefault();e.stopPropagation();closeMenu()}};
 ($('modal').open?$('modal'):document.body).append(box);box.showPopover?.();
 box.style.left=Math.max(6,Math.min(x,innerWidth-box.offsetWidth-6))+'px';box.style.top=Math.max(6,Math.min(y,innerHeight-box.offsetHeight-6))+'px';return true
}
addEventListener('pointerdown',e=>{if(openedMenu&&!openedMenu.contains(e.target))closeMenu()},true);
for(const what of ['blur','resize','hashchange'])addEventListener(what,closeMenu);addEventListener('wheel',e=>{if(!openedMenu?.contains(e.target))closeMenu()},{passive:true,capture:true});
async function copyPicture(src){
 // The clipboard takes PNG only. A GIF gives its first picture.
 const png=(async()=>{const img=await createImageBitmap(await (await fetch(src)).blob()),c=el('canvas');c.width=img.width;c.height=img.height;c.getContext('2d').drawImage(img,0,0);return new Promise(done=>c.toBlob(done,'image/png'))})();
 try{await navigator.clipboard.write([new ClipboardItem({'image/png':png})]);notify(w('copied'))}catch{copy(new URL(src,location.href).href)}
}
const messageAddress=id=>location.origin+'/visocial#'+room+(topic?'/'+topic:'')+'/m'+id;
const roleOfName=name=>(state.members||[]).find(x=>x.name===name)?.role;
// Also outside the admin mode, which every start of the app turns off: this menu is seen by nobody else. The page only hides what would be refused; the site decides (visocial.mjs, overVoice).
const looksAfter=(id,name)=>{const c=id&&myClub(id);return !!state?.user&&(c?c.can.includes('moderate'):!id&&state.moderate&&(state.user.role==='admin'||!['admin','moderator'].includes(roleOfName(name))))};
function staffRows(name,call){
 const sure=(text,run)=>()=>{if(confirm(text+' · '+name+' ?'))return run()},voice=op=>api('voiceStaff',{to:call.id,op}),id=place&&!exploring?place:0,rows=[],away=[];
 if(call&&!callWith(call.room)&&looksAfter(clubIn(call.room),name)){
   rows.push(call.held?['mic',words('Rendre le micro','Give the microphone back','Mikrofon zurückgeben','Devolver el micrófono','Ridai il microfono','Вернуть микрофон'),()=>voice('unmute')]
     :['off',words('Couper le micro','Cut the microphone','Mikrofon stummschalten','Silenciar el micrófono','Disattiva il microfono','Отключить микрофон'),()=>voice('mute')],
     ['leave',words('Sortir du vocal','Put out of the voice room','Aus dem Sprachkanal entfernen','Sacar de la sala de voz','Fai uscire dalla stanza vocale','Вывести из канала'),()=>voice('out'),'danger'])
 }
 if(!exploring&&looksAfter(id,name)){
   const act=op=>async()=>{const {id:uid}=await api('profile?name='+encodeURIComponent(name));if(id){await api('club',{op,id,uid});clubData.delete(id);loadClub(id)}else await api('moderate',{id:uid,op})};
   away.push(['kick',id?words('Exclure de la communauté','Remove from the community','Aus der Community entfernen','Expulsar de la comunidad','Espelli dalla community','Исключить из сообщества'):words('Déconnecter du site','Sign out of the site','Von der Website abmelden','Desconectar del sitio','Disconnetti dal sito','Отключить от сайта'),0,'danger'],['ban',words('Bannir','Ban','Bannen','Banear','Banna','Забанить'),0,'danger']);
   away[0][2]=sure(away[0][1],act('kick'));away[1][2]=sure(away[1][1],act('ban'))
 }
 return [rows,away]
}
function menuFor(target){
 const field=target.closest('textarea,input:not([type=checkbox],[type=radio],[type=color],[type=range],[type=file]),[contenteditable=true]'),picked=String(getSelection()).trim(),groups=[];
 if(field){
   const some=field.selectionStart!==field.selectionEnd,put=text=>{field.focus();field.setRangeText(text,field.selectionStart,field.selectionEnd,'end');field.dispatchEvent(new Event('input',{bubbles:true}))},chosen=()=>field.value.slice(field.selectionStart,field.selectionEnd),secret=field.type==='password';
   return [[some&&!secret&&['edit',mWords('cut'),()=>{navigator.clipboard.writeText(chosen()).then(()=>put(''),()=>{})}],some&&!secret&&['copy',mWords('copy'),()=>copy(chosen())],!field.readOnly&&['box',mWords('paste'),async()=>{try{put(await navigator.clipboard.readText())}catch{field.focus();notify(mWords('keys'))}}]],[field.value&&['check',mWords('all'),()=>{field.focus();field.select()}]]]
 }
 if(picked)groups.push([['copy',mWords('copy'),()=>copy(picked)]]);
 const img=target.closest('img'),big=img&&(img.matches('.attachment,.gif,.sticker')||img.closest('.clip-page,.dmPost,.creation,.shot-page')||img.naturalWidth>=200&&img.offsetWidth>=160)&&!img.closest('.club-pill,.avatar');
 if(big){const src=img.currentSrc||img.src;groups.push([['image',mWords('pic'),()=>copyPicture(src)],['download',mWords('picSave'),()=>{const a=el('a');a.href=src;a.download='VIceLink-'+Date.now();a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()}]])}
 const a=target.closest('a[href]');if(a&&!big&&/^https?:/.test(a.href))groups.push([['globe',mWords('openLink'),()=>a.click()],['link',mWords('link'),()=>copy(a.href)]]);
 const post=target.closest('#posts [data-message]'),m=post&&messages.find(x=>x.id===Number(post.dataset.message));
 const face=target.closest('[data-avatar],.author,.person-name,.friend-name,.welcome-name'),name=face&&(face.dataset.avatar||(m&&face.matches('.author,.welcome-name')?m.name:(face.closest('.person,.dmRow')?.querySelector('[data-avatar]')?.dataset.avatar)));
 const pill=target.closest('#clubs [data-club],.my-club'),place_=target.closest('#rooms [data-room],#voiceRooms [data-voice]');
 if(name&&state?.user){
   const me=name===state.user.name,own=async fn=>fn(await api('profile?name='+encodeURIComponent(name)));
   groups.push([['people',mWords('profile'),()=>profile(name)],!me&&['chatOn',mWords('dm'),()=>own(d=>openDM(d.id,d.name))],!$('compose').hidden&&!$('modal').open&&['at',mWords('mention'),()=>{input.focus();wrap('@'+name+' ')}],['id',mWords('userId'),()=>own(d=>copy('vi:'+publicAccount(d.id)))]]);
 }
 // Somebody in a voice room, wherever they were clicked: what the staff may do there.
 const spot=target.closest('[data-seat],[data-speaker]'),calling=spot?state?.voice.find(v=>v.id===(spot.dataset.seat||spot.dataset.speaker)):name&&state?.voice.find(v=>v.name===name),who=name||calling?.name;
 if(who&&state?.user&&who!==state.user.name)groups.push(...staffRows(who,calling));
 if(m&&!name){
   const text=m.body.replace(/\[(?:gif|s|e):[^\]]*\]/g,'').trim(),act=title=>[...post.querySelectorAll('button')].find(b=>b.title===t(title)),edit=act('Modifier'),drop=act('Supprimer'),smile=[...post.querySelectorAll('.reactions button')].at(-1);
   const may=!$('compose').hidden&&!input.disabled;
   groups.push([may&&['reply',mWords('reply'),()=>answer(m)],smile&&state.user&&['smile',mWords('react'),()=>smile.click()],!picked&&text&&['copy',mWords('copyText'),()=>copy(text)],['link',mWords('msgLink'),()=>copy(messageAddress(m.id))],['id',mWords('msgId'),()=>copy(String(m.id))]],
     [edit&&['edit',t('Modifier'),()=>edit.click()],drop&&['remove',t('Supprimer'),()=>drop.click(),'danger']]);
 }
 const said=target.closest('.dmPost');
 if(said?.reply&&!name){const text=said.querySelector('.dm-text')?.innerText.trim(),drop=said.querySelector('[data-act=remove]'),edit=said.querySelector('[data-act=edit]'),smile=said.querySelector('.add-reaction');
   groups.push([['reply',mWords('reply'),()=>said.reply()],smile&&['smile',mWords('react'),()=>smile.click()],!picked&&text&&['copy',mWords('copyText'),()=>copy(text)]],[edit&&['edit',t('Modifier'),()=>edit.click()],drop&&['remove',t('Supprimer'),()=>drop.click(),'danger']])}
 if(pill){
   const id=Number(pill.dataset.club),c=id&&myClub(id),off=(myOrder().off||[]).includes(id);
   groups.push([['open',mWords('open'),()=>c?openClub(c):location.hash='general'],c?.code&&['people',w('invite'),()=>clubShare(c)],c&&['gear',w(clubTabs(c).length?'manage':'infos'),()=>clubManage(id)]],
     [muteRow(id),state.user&&[off?'pin':'unpin',mWords(off?'pin':'unpin'),()=>pinClub(id,off)],c&&['id',mWords('clubId'),()=>copy(c.code||String(id))]],[(id?c&&c.role!=='owner':state.home!==false)&&state.user&&['leave',mWords('leave'),()=>leaveClub(id,c?.name||homeName()),'danger']]);
 }
 if(place_){
   const id=place_.dataset.room||place_.dataset.voice,c=myClub(clubIn(id)),runs=c?c.can.includes('rooms'):runsHome();
   groups.push([['open',mWords('open'),()=>location.hash=id],['link',mWords('roomLink'),()=>copy(location.origin+'/visocial#'+id)],['id',mWords('roomId'),()=>copy(id)]],[place_.dataset.room&&muteRow(id),runs&&['gear',mWords('roomSet'),()=>c?clubManage(c.id,'rooms',id):homeCentre('rooms')]]);
 }
 return groups
}
document.addEventListener('contextmenu',e=>{
 if(e.shiftKey||e.pointerType==='touch'||e.defaultPrevented)return;
 e.preventDefault();if(openedMenu?.contains(e.target))return;
 let {clientX:x,clientY:y}=e;if(!x&&!y){const r=e.target.getBoundingClientRect();x=r.left+12;y=r.top+12}
 if(!menuAt(x,y,menuFor(e.target)))closeMenu();else if(e.pointerType!=='mouse'&&e.button!==2)openedMenu.querySelector('button').focus()
});
// A link to one message: older pages are read until it is there, then it is shown.
async function reachMessage(id){
 const here=room,thread=topic;
 for(let i=0;i<40&&room===here&&topic===thread;i++){
   const post=document.querySelector('#posts [data-message="'+id+'"]');
   if(post){post.scrollIntoView({block:'center'});post.classList.add('found');setTimeout(()=>post.classList.remove('found'),2600);return}
   if($('older').hidden)break;
   const had=messages.length;await refresh(true);if(messages.length===had)break;
 }
 if(room===here)notify(words('Ce message n’existe plus.','This message no longer exists.','Diese Nachricht gibt es nicht mehr.','Este mensaje ya no existe.','Questo messaggio non esiste più.','Этого сообщения больше нет.'))
}
async function leaveClub(id,name){
 if(!confirm(mWords('leave')+' · '+name+' ?'))return;const again=$('modal').open&&!!document.querySelector('.my-clubs');
 await api('club',id?{op:'leave',id}:{op:'home',on:false});state=await api('state');if(place===id&&!exploring)location.hash='explore';else route(true);if(again)myClubsPage()
}
// --- My communities: all of them, the pinned ones being those of the band at the top
async function pinClub(id,on){
 const old=myOrder(),off=(old.off||[]).filter(x=>x!==id);if(!on)off.push(id);
 const order={...old,off};await api('order',{order});state.user.order=order;orderDrawn();
}
async function muteOne(id,on){
 const old=myOrder(),mute=(old.mute||[]).filter(x=>x!==id);if(on)mute.push(id);const order={...old,mute:mute.slice(-300)};
 await api('order',{order});state.user.order=order;titleCount();orderDrawn();notify(on?words('Notifications coupées','Notifications muted','Benachrichtigungen aus','Notificaciones silenciadas','Notifiche silenziate','Уведомления выключены'):words('Notifications remises','Notifications back on','Benachrichtigungen an','Notificaciones activadas','Notifiche riattivate','Уведомления включены'))
}
const muteRow=id=>{const on=(myOrder().mute||[]).includes(id);return state.user&&[on?'volume':'off',on?words('Remettre les notifications','Unmute notifications','Benachrichtigungen einschalten','Activar las notificaciones','Riattiva le notifiche','Включить уведомления'):words('Couper les notifications','Mute notifications','Stummschalten','Silenciar las notificaciones','Silenzia le notifiche','Выключить уведомления'),()=>muteOne(id,!on)]};
function myClubsPage(){
 const page=el('div','','my-clubs'),find=el('input'),grid=el('div','','my-clubs-grid');find.type='search';find.placeholder=w('search');find.setAttribute('aria-label',w('search'));
 const draw=()=>{
   const off=myOrder().off||[],q=find.value.trim().toLowerCase(),list=bandOrder(allMine()).filter(c=>c.name.toLowerCase().includes(q));
   grid.replaceChildren(...list.map(c=>{
     const row=el('div','','my-club'),go=button('',()=>{$('modal').close();c.id?openClub(c):location.hash='general'}),n=c.ids.reduce((sum,id)=>sum+unreadIn(id),0),pinned=!off.includes(c.id),said=el('span');row.dataset.club=c.id;
     if(c.id)go.append(clubIcon(c));else{const logo=el('span','','club-icon'),img=new Image();img.alt='';img.src=homeLogo();logo.append(img);go.append(logo)}
     said.append(el('b',c.name),el('small',c.id?plural(c.members)+(c.online?' · '+c.online+' '+w('online'):''):plural(homePeople().length)));go.append(said);if(n)go.append(badge(n,c.ids.some(pingIn)));
     const pin=ico(mWords(pinned?'unpin':'pin'),'pin',async()=>{await pinClub(c.id,!pinned);draw()});pin.setAttribute('aria-pressed',String(pinned));const out=ico(mWords('leave'),'leave',()=>leaveClub(c.id,c.name));row.append(go);if(c.role!=='owner')row.append(out);row.append(pin);return row
   }))
 };
 find.oninput=draw;draw();
 const more=el('div','','photo-actions'),make=button('',()=>clubCreate(),'primary'),see=button('',()=>{$('modal').close();location.hash='explore'});make.append(icon('plus'),el('span',w('create')));see.append(icon('compass'),el('span',w('explore')));more.append(make,see);
 page.append(el('p',mWords('note')),...(allMine().length>6?[find]:[]),grid,more);show(mWords('mine'),page)
}
// --- Explore page
const wanted={q:'',kind:'',sort:'popular',all:false,from:0};
let exploreSerial=0,exploreTimer;
const selfHome=()=>{if($('self').parentNode!==$('rail'))$('rail').append($('self'))};
function leaveExplore(){selfHome();seatScreens(true);if(!exploring)return;exploring=false;$('compose').before(voiceBar);$('explore').hidden=true;document.body.classList.remove('exploring')}
// "Explore" and "Mods" take the whole page, in the same place.
function openShelf(which){if(which!=='messages')selfHome();seatScreens(true);const from=room;exploring=which;room='';messages=[];revision++;place=0;if(from){placeLook='';applyLook()}document.body.classList.add('exploring');$('explore').hidden=false;$('explore').dataset.page=which}
function explorePage(){
 openShelf('clubs');const page=$('explore');
 if(page.dataset.drawn!=='clubs '+locale){
   page.dataset.drawn='clubs '+locale;
   const hero=el('div','','club-hero'),words1=el('div'),find=el('label','','search'),q=el('input'),code=el('form','','club-code'),field=el('input'),go=el('button',w('join')),make=button('',()=>state.user?clubCreate():auth(true),'primary');
   make.append(icon('plus'),el('span',w('createLong')));words1.append(el('h1',w('heroTitle')),el('p',w('heroText')),make);
   q.type='search';q.maxLength=40;q.placeholder=w('search');q.value=wanted.q;q.setAttribute('aria-label',w('search'));q.oninput=()=>{clearTimeout(exploreTimer);exploreTimer=setTimeout(()=>{wanted.q=q.value.trim();exploreList()},250)};find.append(icon('search'),q);
   field.placeholder=w('haveCode');field.setAttribute('aria-label',w('haveCode'));field.maxLength=120;field.required=true;go.type='submit';code.append(icon('link'),field,go);
   code.onsubmit=e=>{e.preventDefault();const found=codeFrom(field.value.trim());if(found)clubInvite(found).then(ok=>{if(ok)field.value=''});else notify(w('badInvite'))};
   hero.append(words1,code);
   const bar=el('div','','club-filters'),kinds=el('div','','choices'),sort=el('select');
   for(const [id,label] of [['',w('all')],...Object.keys(clubKinds).map(k=>[k,kindName(k)])]){
     const b=button('',()=>{wanted.kind=id;for(const o of kinds.children)o.setAttribute('aria-pressed',String(o===b));exploreList()});b.textContent=label;b.setAttribute('aria-pressed',String(wanted.kind===id));kinds.append(b)
   }
   sort.append(new Option(w('popular'),'popular'),new Option(w('recent'),'new'));sort.value=wanted.sort;sort.setAttribute('aria-label',w('popular'));sort.onchange=()=>{wanted.sort=sort.value;exploreList()};
   const lands=el('select');lands.id='clubLands';lands.hidden=true;lands.setAttribute('aria-label',flw('title'));lands.onchange=()=>{wanted.flag=lands.value;exploreList()};
   bar.append(find,sort,lands,kinds);
   if(adminMode()){const l=el('label','','toggle'),box=el('input');box.type='checkbox';box.checked=wanted.all;box.onchange=()=>{wanted.all=box.checked;exploreList()};l.append(box,document.createTextNode(w('everything')));bar.append(l)}
   const grid=el('div','','club-grid');grid.id='clubGrid';page.replaceChildren(hero,bar,grid)
 }
 page.prepend(voiceBar);exploreList();rooms()
}
// The official community, pinned first. Nobody is in it without having chosen it.
function homeCard(home,only=false){
 const card=el('article','','club-card club-home'),art=el('div','','club-art'),body=el('div','','club-body'),line=el('div','','club-line'),face=el('span','','club-icon'),img=new Image(),acts=el('div','','home-acts');
 const tag=(shape,text)=>{const e=el('span','','club-tag');e.append(icon(shape),text);return e};
 paintPic(art,artUrl('home')||picUrl('avenue'),'background');art.append(tag('pin',w('pinned')),tag('check',w('official')));
 if(home.color)card.style.setProperty('--tint',home.color);if(home.kind)art.append(el('span',kindName(home.kind),'club-tag'));if(home.flags?.length){const row=el('span','','club-flags');row.append(...home.flags.map(clubFlag));art.append(row)}
 img.alt='';img.src=homeLogo();face.append(img);line.append(el('span',plural(home.members)));if(home.online)line.append(el('span',home.online+' '+w('online'),'club-on'));
 const inside=home.joined||!state.user,open=button('',()=>location.hash=state.access.includes(lastRoom.get(0))?lastRoom.get(0):'general',home.joined?'club-open':'');open.textContent=w('open');
 if(!home.joined){const b=button('',()=>enterClub({home:true}),'primary');b.textContent=w('join');acts.append(b)}
 if(inside)acts.append(open);
 if(home.joined&&!state.panel?.includes('view')){const b=button('',()=>{if(confirm(w('leave')+' ?'))return homeSet(false)},'home-leave');b.textContent=w('leave');acts.append(b)}
 if(runsHome()){const b=button('',()=>homeCentre(),'club-open');b.append(icon('gear'),el('span',w('manage')));acts.append(b)}
 body.append(face,el('h3',home.name||homeName()),el('p',home.about||w('homeText')),line,...(only?[]:[acts]));card.append(art,body);return card
}
async function homeSet(on){
 await api('club',{op:'home',on});state=await api('state');if($('modal').open)$('modal').close();
 if(on)location.hash='general';else{lastRoom.delete(0);if(exploring==='clubs')explorePage();else location.hash='explore'}
}
let shelfPics=new Set;   // the drawings already on the page
async function exploreList(next=false){
 if(!adminMode())wanted.all=false;
 const grid=$('clubGrid'),serial=++exploreSerial;if(!grid)return;
 wanted.from=next?wanted.from+24:0;
 const {list,more,home,flags}=await listOf(grid,exploreList,api('clubs?'+new URLSearchParams({game:directoryGame,q:wanted.q,kind:wanted.kind,...(wanted.flag?{flag:wanted.flag}:{}),sort:wanted.sort,from:wanted.from,...(wanted.all?{all:1}:{})})));
 if(serial!==exploreSerial||exploring!=='clubs')return;
 const lands=$('clubLands');if(flags&&lands){const have=new Set([...flags,...(wanted.flag?[wanted.flag]:[])]);lands.replaceChildren(new Option(flw('every'),''),...flagsSorted(have).map(x=>new Option(flagName(x),x)));lands.value=wanted.flag||'';lands.hidden=!have.size}
 grid.querySelector('.club-more')?.remove();if(!next){grid.replaceChildren();shelfPics=new Set(['marina','avenue'])}
 if(home)grid.append(homeCard(home));
 for(const c of list)if(!c.banner&&!shelfPics.has(clubDrawing(c)))shelfPics.add(c.drawing=clubDrawing(c));
 for(const c of list){
   if(!c.banner&&!c.drawing)c.drawing=freePicture(c.id*7,shelfPics);
   const mine=myClub(c.id),b=button('',()=>mine?openClub(mine):enterClub({id:c.id}),mine?'club-open':'primary');b.textContent=w(mine?'open':'join');
   const extra=[];
   if(adminMode()||(!siteOwner()&&mine&&clubTabs(mine).length)){const m=button('',()=>clubManage(c.id),'club-open');m.append(icon('gear'),el('span',w('manage')));extra.push(m)}
   if(wanted.all){
     const line=el('div','','club-owner');line.append(el('small',w('owner')+' : '+c.owner));
     for(const r of c.reports)line.append(el('small','⚠ '+r.name+' : '+r.reason,'club-report'));
     const off=button('',async()=>{await api('club',{op:'bar',id:c.id,on:!c.barred});exploreList()});off.textContent=w(c.barred?'barOn':'barOff');
     line.append(off);if(c.archived){line.prepend(el('small',words('Archivée','Archived','Archiviert','Archivada','Archiviata','В архиве')+(c.asked?' · '+words('réactivation demandée','reopening requested','Reaktivierung angefragt','reactivación pedida','riattivazione chiesta','просят открыть'):''),'club-report'));line.append(button(words('Réactiver','Reopen','Reaktivieren','Reactivar','Riattiva','Открыть снова'),async()=>{await api('club',{op:'wake',id:c.id});state=await api('state');exploreList()},'primary'))}extra.push(line)
   }
   // Its founder and the owner of the site delete it from here.
   
   grid.append(clubCard(c,[...(wanted.all&&!mine&&!c.public?[]:[b]),...extra]))
 }
 if(!grid.children.length)grid.append(el('p',w('none'),'club-empty'));
 if(more){const b=button('',()=>exploreList(true),'club-more');b.textContent=w('more');grid.append(b)}
}
const openClub=c=>location.hash=clubHome(c);
// A lobby is entered by its voice room, at once.
async function lobbyVoice(id,stay=false){const c=myClub(id);if(!c?.brief)return;keep('vl-lobby',id);const v=lobbyRoom(c,true);if(!v||joined===v)return;
 if(joined&&stay)return notify(words('Tu restes dans ton vocal. Clique sur celui du lobby pour y aller.','You stay in your call. Click the one of the lobby to go there.','Du bleibst in deinem Gespräch. Klicke auf das der Lobby, um zu wechseln.','Sigues en tu llamada. Haz clic en la del lobby para ir.','Resti nella tua chiamata. Clicca su quella della lobby per andarci.','Ты остаёшься в своём звонке. Нажми на звонок лобби, чтобы перейти.'));
 await join(v)}
async function enterClub(what){
 if(!state.user){try{sessionStorage.setItem('vi-club',JSON.stringify(what))}catch{}return auth(true)}
 try{
   if(what.home)return await homeSet(true),true;
   const {room:target}=await api('club',{op:'join',...what});
   state=await api('state');clubData.clear();$('modal').close();
   if(location.hash==='#'+target)route();else location.hash=target||'explore';await lobbyVoice(clubIn(target));return true
 }catch(e){if(e.status===451)return ageGate(()=>enterClub(what));notify(e.status===404?w('badInvite'):e.status===403?w('cannotJoin'):e.message)}
}
// A community for adults: the date of birth and the country, once. The site keeps "18 or over", never the date.
const ageWords=k=>({title:words('Réservé aux adultes','Adults only','Nur für Erwachsene','Solo para adultos','Solo per adulti','Только для взрослых'),
 text:words('Cette communauté est marquée 18+ : il faut être majeur pour y entrer. Indique ta date de naissance et ton pays. VIceLink garde seulement « majeur » ou « mineur », jamais ta date.','This community is marked 18+: you must be an adult to enter. Give your date of birth and your country. VIceLink only keeps “adult” or “minor”, never your date.','Diese Community ist mit 18+ markiert: Du musst volljährig sein. Gib dein Geburtsdatum und dein Land an. VIceLink speichert nur „volljährig“ oder „minderjährig“, nie das Datum.','Esta comunidad está marcada 18+: debes ser mayor de edad para entrar. Indica tu fecha de nacimiento y tu país. VIceLink solo guarda «mayor» o «menor», nunca tu fecha.','Questa community è segnata 18+: devi essere maggiorenne per entrare. Indica la tua data di nascita e il tuo paese. VIceLink conserva solo «maggiorenne» o «minorenne», mai la data.','Это сообщество 18+: войти могут только совершеннолетние. Укажи дату рождения и страну. VIceLink хранит только «взрослый» или «несовершеннолетний», но не дату.'),
 birth:words('Date de naissance','Date of birth','Geburtsdatum','Fecha de nacimiento','Data di nascita','Дата рождения'),country:words('Pays','Country','Land','País','Paese','Страна'),
 go:words('Je confirme que c’est exact','I confirm this is correct','Ich bestätige, dass das stimmt','Confirmo que es correcto','Confermo che è corretto','Подтверждаю, что это верно'),
 young:words('Cette communauté est réservée aux personnes de 18 ans ou plus.','This community is for people aged 18 or over.','Diese Community ist für Personen ab 18 Jahren.','Esta comunidad es para personas de 18 años o más.','Questa community è per persone dai 18 anni in su.','Это сообщество для людей от 18 лет.'),
 france:words('Pas disponible en France pour l’instant. La loi demande de prouver qu’on a 18 ans ou plus avec un service de vérification d’âge agréé, et VIceLink n’en a pas encore.','Not available in France for now. The law asks for proof that you are 18 or over through an approved age check service, and VIceLink does not have one yet.','In Frankreich derzeit nicht verfügbar. Das Gesetz verlangt den Nachweis, dass du mindestens 18 bist, über einen zugelassenen Dienst. VIceLink hat noch keinen.','No disponible en Francia por ahora. La ley pide demostrar que tienes 18 años o más con un servicio de verificación autorizado, y VIceLink aún no tiene uno.','Non disponibile in Francia per ora. La legge chiede di dimostrare di avere almeno 18 anni con un servizio di verifica autorizzato, e VIceLink non ne ha ancora uno.','Пока недоступно во Франции. По закону нужно подтвердить возраст от 18 лет через одобренный сервис, а у VIceLink его ещё нет.'),
 mark:words('Réservée aux adultes (18+)','Adults only (18+)','Nur für Erwachsene (18+)','Solo para adultos (18+)','Solo per adulti (18+)','Только для взрослых (18+)'),
 markText:words('Violence, langage cru ou sujets d’adultes. Elle n’apparaît pas dans la page Communautés, on y entre avec une invitation et il faut être majeur. Pas disponible en France tant que l’âge (18 ans ou plus) ne peut pas y être vérifié. Le contenu sexuel reste interdit.','Violence, strong language or adult subjects. It does not show on the Communities page, people enter with an invitation and must be adults. Not available in France until age (18 or over) can be checked there. Sexual content stays forbidden.','Gewalt, derbe Sprache oder Themen für Erwachsene. Sie erscheint nicht auf der Seite Communitys, man kommt nur mit Einladung und volljährig hinein. In Frankreich nicht verfügbar, bis das Alter (ab 18) dort geprüft werden kann. Sexuelle Inhalte bleiben verboten.','Violencia, lenguaje fuerte o temas de adultos. No aparece en la página Comunidades, se entra con invitación y hay que ser mayor de edad. No disponible en Francia hasta que se pueda verificar la edad (18 o más). El contenido sexual sigue prohibido.','Violenza, linguaggio forte o temi per adulti. Non appare nella pagina Community, si entra con un invito e bisogna essere maggiorenni. Non disponibile in Francia finché l’età (18 o più) non può essere verificata. I contenuti sessuali restano vietati.','Насилие, грубая лексика или взрослые темы. Не видно на странице «Сообщества», вход по приглашению и только для совершеннолетних. Недоступно во Франции, пока там нельзя проверить возраст (18+). Сексуальный контент запрещён.')}[k]);
function ageGate(then){
 const f=el('form','','age-gate'),birth=el('input'),land=el('select'),go=el('button',ageWords('go'),'primary'),names=new Intl.DisplayNames([locale],{type:'region'}),box=(name,node)=>{const l=el('label',name);l.append(node);return l};
 birth.type='date';birth.required=true;birth.min='1901-01-01';birth.max=new Date().toISOString().slice(0,10);land.required=true;land.append(new Option('—',''));
 for(const [code,name] of 'AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH GM GN GQ GR GT GW GY HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NZ OM PA PE PG PH PK PL PS PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VN VU WS YE ZA ZM ZW'.split(' ').map(c=>[c,names.of(c)]).sort((a,b)=>a[1].localeCompare(b[1],locale)))land.append(new Option(name,code));
 go.type='submit';f.append(el('p',ageWords('text')),box(ageWords('birth'),birth),box(ageWords('country'),land),go);
 f.onsubmit=async e=>{e.preventDefault();go.disabled=true;try{const r=await api('age',{birth:birth.value,country:land.value,zone:Intl.DateTimeFormat().resolvedOptions().timeZone||'?'});if(r.ok){$('modal').close();return await then()}f.replaceChildren(el('p',ageWords(r.verify?'france':'young')))}catch(err){notify(err.message)}finally{go.disabled=false}};
 show('18+ · '+ageWords('title'),f)
}
// Opens what the invite leads to, before anything is joined.
// The Windows app from an invitation, and the program that runs the game (runner.inc in the app).
const rw=k=>({app:words('Avec l’application Windows','With the Windows app','Mit der Windows-App','Con la aplicación de Windows','Con l’app per Windows','В приложении для Windows'),note:words('Vocal en jeu, notifications, son du partage. Sinon, continue simplement ici.','Voice in game, notifications, sound when sharing. Otherwise, simply go on here.','Sprache im Spiel, Benachrichtigungen, Ton beim Teilen. Sonst mach einfach hier weiter.','Voz en el juego, notificaciones, sonido al compartir. Si no, sigue aquí.','Voce in gioco, notifiche, audio condiviso. Altrimenti continua qui.','Голос в игре, уведомления, звук показа. Или просто продолжай здесь.'),
 open:words('Ouvrir dans l’application','Open in the app','In der App öffnen','Abrir en la aplicación','Apri nell’app','Открыть в приложении'),get:words('Installer l’application','Install the app','App installieren','Instalar la aplicación','Installa l’app','Установить приложение'),after:words('Une fois installée, reviens sur ce lien et choisis « Ouvrir dans l’application ».','Once installed, come back to this link and choose “Open in the app”.','Komm nach der Installation zu diesem Link zurück und wähle „In der App öffnen“.','Cuando esté instalada, vuelve a este enlace y elige «Abrir en la aplicación».','Una volta installata, torna a questo link e scegli «Apri nell’app».','После установки вернись по этой ссылке и выбери «Открыть в приложении».'),
 title:words('Mon portage','My port','Mein Port','Mi port','Il mio port','Мой порт'),text:words('Le logiciel qui fait tourner ton jeu. VIceLink le lance pour toi, depuis ici ou la page Serveurs. Tes réglages dans ce logiciel ne changent pas.','The program that runs your game. VIceLink starts it for you, from here or the Servers page. Your settings in that program do not change.','Das Programm, das dein Spiel ausführt. VIceLink startet es für dich, von hier oder der Server-Seite. Deine Einstellungen dort bleiben gleich.','El programa que ejecuta tu juego. VIceLink lo abre por ti, desde aquí o la página Servidores. Tus ajustes en él no cambian.','Il programma che fa girare il gioco. VIceLink lo avvia da qui o dalla pagina Server. Le tue impostazioni lì non cambiano.','Программа, которая запускает игру. VIceLink откроет её отсюда или со страницы «Серверы». Настройки в ней не меняются.'),
 pick:words('Choisir un autre programme (.exe)','Choose another program (.exe)','Anderes Programm wählen (.exe)','Elegir otro programa (.exe)','Scegli un altro programma (.exe)','Выбрать другую программу (.exe)'),play:words('Lancer le jeu','Start the game','Spiel starten','Iniciar el juego','Avvia il gioco','Запустить игру'),none:words('Aucun logiciel reconnu sur ce PC. Choisis le tien.','No known program on this PC. Choose yours.','Kein bekanntes Programm auf diesem PC. Wähle deins.','Ningún programa reconocido en este PC. Elige el tuyo.','Nessun programma riconosciuto su questo PC. Scegli il tuo.','На этом ПК ничего не найдено. Выбери свою программу.'),
 absent:words('Pas installé sur ce PC','Not installed on this PC','Nicht auf diesem PC installiert','No está instalado en este PC','Non installato su questo PC','Не установлен на этом ПК'),
 only:words('Ce choix se fait dans l’application Windows.','This is chosen in the Windows app.','Das wählst du in der Windows-App.','Se elige en la aplicación de Windows.','Si sceglie nell’app per Windows.','Выбирается в приложении для Windows.'),failed:words('Ce logiciel n’a pas pu s’ouvrir.','This program could not be opened.','Dieses Programm konnte nicht geöffnet werden.','No se pudo abrir este programa.','Impossibile aprire questo programma.','Не удалось открыть программу.')}[k]);
const runners={now:'',list:[]},runnerNames={viengine:'VI-Engine',darner:'Darner',larp:'Larp',vodka:'Vodka',clancy:'Clancy',tequila:'Tequila',leila:'Leila',oceandrive:'Ocean Drive',nerr:'Nerr',vesper:'Vesper',vimp:'VI:MP',sixmp:'SixMP',sixm:'SixM'},runnersTold=()=>!!runners.told,engineMissing=()=>runnerApp()&&runnersTold()&&!runners.list.some(r=>r.id==='viengine'),runnerApp=()=>{const v=/ VIceLinkApp\/(\d+)\.(\d+)\.(\d+)/.exec(navigator.userAgent);return !!desktopApp&&!!v&&+v[1]*1e6+ +v[2]*1e3+ +v[3]>=1004025},runnerName=r=>runnerNames[r?.id]||r?.file?.replace(/\.exe$/i,'')||'';
// "Play", in the header: our own story mode first, then the programs found on this PC.
const appSince=(a,b,c)=>{const v=/ VIceLinkApp\/(\d+)\.(\d+)\.(\d+)/.exec(navigator.userAgent);return !!desktopApp&&!!v&&+v[1]*1e6+ +v[2]*1e3+ +v[3]>=a*1e6+b*1e3+c};
const plw=k=>({play:words('Jouer','Play','Spielen','Jugar','Gioca','Играть'),solo:words('Mode histoire','Story mode','Story-Modus','Modo historia','Modalità storia','Сюжет'),with:words('Avec quel logiciel ?','With which program?','Mit welchem Programm?','¿Con qué programa?','Con quale programma?','Через какую программу?'),
 looks:words('Je cherche les autres portages sur ce PC…','Looking for the other ports on this PC…','Suche nach anderen Ports auf diesem PC…','Buscando los otros ports en este PC…','Cerco gli altri port su questo PC…','Ищу другие порты на этом ПК…'),missing:words('Ton portage n’est pas là ? Choisis son .exe.','Is yours missing? Choose its .exe.','Fehlt deiner? Wähle seine .exe.','¿Falta el tuyo? Elige su .exe.','Manca il tuo? Scegli il suo .exe.','Нет твоего? Выбери его .exe.'),
 get:words('Télécharger un portage','Download a port','Port herunterladen','Descargar un port','Scarica un port','Скачать порт'),servers:words('Voir les serveurs','See the servers','Server ansehen','Ver los servidores','Vedi i server','Смотреть серверы'),
 app:words('L’application Windows lance le jeu et reconnaît tes portages.','The Windows app starts the game and recognizes your ports.','Die Windows-App startet das Spiel und erkennt deine Ports.','La app de Windows abre el juego y reconoce tus ports.','L’app per Windows avvia il gioco e riconosce i tuoi port.','Приложение для Windows запускает игру и находит твои порты.'),
 over:words('Pendant le jeu, Alt + V ouvre VIceLink par-dessus.','During the game, Alt + V opens VIceLink over it.','Im Spiel öffnet Alt + V VIceLink darüber.','Durante el juego, Alt + V abre VIceLink encima.','Durante il gioco, Alt + V apre VIceLink sopra.','Во время игры Alt + V открывает VIceLink поверх.')}[k]);
const libraryTitle=()=>words('Ma bibliothèque','My library','Meine Bibliothek','Mi biblioteca','La mia libreria','Моя библиотека');
function overlayHint(){
 const note=words('Overlay VIceLink pour Windows · Joue en mode sans bordure et choisis ta touche dans Options → Raccourcis. Pour VI-Engine, utilise la touche du lanceur.','Open the Windows app overlay in game. Choose a key in Options → Shortcuts. Use borderless mode instead of exclusive fullscreen.','Overlay im Spiel mit der Windows-App. Taste unter Optionen → Tastenkürzel. Randlosen Modus verwenden.','Overlay en el juego con la app de Windows. Elige la tecla en Opciones → Atajos. Usa el modo sin bordes.','Overlay in gioco con l’app Windows. Scegli il tasto in Opzioni → Scorciatoie. Usa la modalità senza bordi.','Оверлей в игре через приложение Windows. Выберите клавишу в настройках. Используйте режим без рамки.');
 return note+' · '+keyText(keys.overlay)
}
function gameNews(box,game){
 const section=el('section','','vl-updates'),rail=el('div','','vl-headlines');
 section.append(el('h3',game?.name||game?.key?(game.name||directoryGames[game.key])+' · '+words('Actualités','News','News','Noticias','Notizie','Новости'):words('Actualités des jeux','Game news','Spielenews','Noticias de juegos','Notizie sui giochi','Новости игр')),rail);box.prepend(section);rail.append(loading());
 const wrap=el('div','','vl-news-wrap');
 const arrow=dir=>{
   const b=button('',()=>rail.scrollBy({left:dir*(rail.firstElementChild.offsetWidth+12),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}),'vl-news-arrow');
   b.textContent=dir<0?'‹':'›';b.setAttribute('aria-label',dir<0?words('Précédent','Previous','Zurück','Anterior','Precedente','Назад'):words('Suivant','Next','Weiter','Siguiente','Successivo','Далее'));return b
 };
 const prev=arrow(-1),next=arrow(1);
 section.append(wrap);wrap.append(prev,rail,next);
 const update=()=>{const max=rail.scrollWidth-rail.clientWidth;prev.disabled=rail.scrollLeft<2;next.disabled=rail.scrollLeft>=max-2;wrap.classList.toggle('fits',max<2)};
 rail.onscroll=update;
 const resize=new ResizeObserver(()=>{if(!rail.isConnected)resize.disconnect();else update()});resize.observe(rail);
 fetch('/api/game-news').then(r=>r.json()).then(items=>{
   if(!Array.isArray(items)||!items.length)return section.remove();
   rail.replaceChildren();
   const names={dota:'Dota 2',apex:'Apex Legends',helldivers:'Helldivers 2'};
   const seen=new Set();
   for(const n of items.sort((a,b)=>Number(b.key===directoryGame)-Number(a.key===directoryGame))){
     if(game?!(game.key===n.key||game.steam&&String(n.id)===String(game.steam)):seen.has(n.key))continue;
     if(!/^https:\/\//.test(n.href))continue;seen.add(n.key);
     const story=link('',n.href),img=new Image(),label=directoryGames[n.key]||names[n.key];
     img.alt='';img.loading='lazy';img.onerror=()=>img.remove();img.src=gameCovers[n.key]||({dota:'/vl-news-dota.jpeg',apex:'/vl-news-apex.jpeg',helldivers:'/vl-news-helldivers.jpeg'})[n.key];
     story.target='_blank';story.rel='noopener noreferrer';story.append(img,el('small',label+' · '+new Date(n.date).toLocaleDateString(locale)),el('b',n.title));rail.append(story)
   }
   if(!rail.children.length)section.remove();else requestAnimationFrame(update);
 }).catch(()=>section.remove())
}
let libraryResult=()=>{},libraryAgain=()=>{};
function libraryPage(tag='',render=false){
 const hash='#library'+(tag?'/'+tag:'');
 if(!render&&location.hash!==hash){location.hash=hash;return}
 openShelf('library');
 const page=$('explore'),head=el('div','','vl-lib-head');
 page.dataset.drawn='library';page.scrollTop=0;
 const title=directoryGames[tag]||libraryTitle(),box=el('div','','vl-library'),hint=el('p',overlayHint());
 head.append(el('h1',title));box.append(head);page.replaceChildren(voiceBar,box);rooms();
 if(!appSince(1,4,33)){
   const a=link(words('Installer VIceLink pour Windows','Install VIceLink for Windows','VIceLink für Windows installieren','Instalar VIceLink para Windows','Installa VIceLink per Windows','Установить VIceLink для Windows'),'/Vimp/Download/VIceLink-Setup.exe','primary');
   if(tag){const img=new Image();img.className='vl-install-cover';setArtwork(img,{id:'catalog-'+tag,key:tag,name:title});img.alt=title;box.append(img)}box.append(el('p',words('Installe l’application pour retrouver tes jeux Steam, GOG et Epic Games installés sur ce PC et les lancer ici.','Install the app to find and launch Steam, GOG and Epic Games titles installed on this PC.','Installiere die App für deine installierten Steam-, GOG- und Epic-Spiele.','Instala la app para abrir tus juegos de Steam, GOG y Epic instalados.','Installa l’app per avviare i giochi Steam, GOG ed Epic installati.','Установите приложение для запуска локальных игр Steam, GOG и Epic.')),a,hint);gameNews(box,tag?{key:tag}:null);box.prepend(head);return
 }
 const search=el('input'),grid=el('div','','vl-games'),filter=el('select'),launch=id=>desktopApp.postMessage('LIBPLAY\t'+id);
 search.type='search';search.placeholder=words('Rechercher un jeu','Search games','Spiel suchen','Buscar un juego','Cerca un gioco','Найти игру');filter.add(new Option(sw('all'),''));for(const store of ['Steam','GOG','Epic Games','Xbox','PC'])filter.add(new Option(store,store));
 const tools=el('div','','vl-tools'),stores=el('div','','vl-stores');
 for(const opt of filter.options){
   const b=button('',()=>{filter.value=opt.value;for(const x of stores.children)x.setAttribute('aria-pressed',String(x===b));filter.onchange?.()});
   b.textContent=opt.text;b.setAttribute('aria-pressed',String(opt.selected));stores.append(b)
 }
 tools.append(search,stores);
 const chooser=gameSelect(tag||directoryGame||'minecraft');chooser.querySelector('[value=gta6]').remove();if(!chooser.value||chooser.value==='__search')chooser.value='minecraft';
 const choose=button(rw('pick'),()=>{auto=false;desktopApp.postMessage('LIBPICK\t'+chooser.value)});
 const foot=el('div','','vl-tools');if(!tag)foot.append(chooser);foot.append(choose,hint);
 const add=button('',()=>{foot.hidden=!foot.hidden;add.setAttribute('aria-expanded',String(!foot.hidden))});
 add.append(icon('plus'),el('span',words('Ajouter un jeu','Add a game','Spiel hinzufügen','Añadir juego','Aggiungi gioco','Добавить игру')));
 foot.hidden=true;add.setAttribute('aria-expanded','false');head.append(add);
 const overview=el('div','','vl-lib-home'),detail=el('div','','vl-detail');detail.hidden=true;
 let auto=!!tag;
 grid.append(loading());overview.append(...(tag?[]:[tools]),grid);box.append(foot,overview,detail);if(!tag)gameNews(overview);
 function inspect(g){
   const scroll=page.scrollTop,steam=gameSteam(g),q=encodeURIComponent(g.name);
   const back=button('',()=>{detail.hidden=true;overview.hidden=false;page.scrollTop=scroll});
   back.textContent='← '+libraryTitle();
   const banner=el('div','','vl-lib-feature'),info=el('div'),actions=el('div','','vl-tools');
   const url=g.key==='minecraft'?'https://www.minecraft.net/':g.store==='GOG'?'https://www.gog.com/en/games?query='+q:g.store==='Epic Games'?'https://store.epicgames.com/browse?q='+q:g.store==='Xbox'?'https://www.xbox.com/search?q='+q:steam?'https://store.steampowered.com/app/'+steam+'/':'https://store.steampowered.com/search/?term='+q;
   const store=link(words('Magasin','Store','Shop','Tienda','Negozio','Магазин'),url,'soft');
   const news=link(words('Toutes les actualités','All news','Alle News','Noticias','Notizie','Новости'),steam?'https://store.steampowered.com/news/app/'+steam:g.key==='minecraft'?'https://www.minecraft.net/en-us/articles':'https://news.google.com/search?q='+q,'soft');
   for(const a of [store,news]){a.target='_blank';a.rel='noopener noreferrer'}
   actions.append(button(plw('play'),()=>launch(g.id),'primary'),store,news);
   info.append(el('small',g.store),el('h2',g.name),actions);
   banner.append(gameJacket(g),info);const stories=el('div');
   detail.replaceChildren(back,banner,stories);overview.hidden=true;detail.hidden=false;page.scrollTop=0;gameNews(stories,{...g,steam})
 }
 libraryResult=rows=>{
   if(!box.isConnected||exploring!=='library')return;
   const games=rows.map(row=>row.split('|')).map(([id,store,name,key])=>({id,store,name:id.startsWith('custom-')&&directoryGames[key]||name,key:key||id.startsWith('steam-')&&bySteam.get(id.slice(6))||gameKeys.get(titleKey(name))})).filter(g=>!tag||g.key===tag).sort((a,b)=>a.name.localeCompare(b.name));
   if(auto&&games.length===1){auto=false;launch(games[0].id)}
   function draw(){
     grid.replaceChildren();
     // VI-Engine, when this PC has it.
     if(runnerApp()&&runners.list.some(r=>r.id==='viengine')&&(!tag||tag==='gta6')&&(!filter.value||filter.value==='PC')&&('vi-engine '+directoryGames.gta6).toLowerCase().includes(search.value.trim().toLowerCase())){
       const card=el('div','','vl-game-row'),text=el('div'),jacket=gameJacket({id:'viengine',key:'gta6',name:directoryGames.gta6}),run=()=>{desktopApp.postMessage('RUNNER\tuse\tviengine');desktopApp.postMessage('RUNNER\tplay')};
       jacket.onclick=run;text.append(el('b',directoryGames.gta6),el('small','VI-Engine'));card.append(jacket,text,button(plw('play'),run,'primary'));grid.append(card)
     }
     for(const g of games){
       if(filter.value&&filter.value!==g.store||!g.name.toLowerCase().includes(search.value.trim().toLowerCase()))continue;
       const card=el('div','','vl-game-row'),text=el('div');text.append(el('b',g.name),el('small',g.store));
       const jacket=gameJacket(g);jacket.onclick=()=>inspect(g);jacket.title=g.name;jacket.setAttribute('aria-label',g.name);
       text.onclick=()=>inspect(g);card.append(jacket,text,button(plw('play'),()=>launch(g.id),'primary'));grid.append(card)
     }
     if(tag&&!grid.children.length){foot.hidden=false;add.setAttribute('aria-expanded','true')}
     if(!grid.children.length)grid.append(el('p',tag?words('Jeu introuvable. Choisis son fichier .exe.','Game not found. Choose its .exe file.','Spiel nicht gefunden. Wähle die EXE.','Elige el archivo .exe del juego.','Scegli il file .exe del gioco.','Выберите файл .exe игры.'):t('Aucun résultat')))
   }
   search.oninput=filter.onchange=draw;libraryAgain=draw;draw()
 };
 if(runnerApp())desktopApp.postMessage('RUNNERS');
 desktopApp.postMessage('LIBRARY')
}
function playDialog(){
 if(directoryGame!=='gta6')return libraryPage(directoryGame);
 const box=el('div','','play-box linked-box'),app=runnerApp();
 let available=portRows;
 box.draw=()=>{
   box.replaceChildren();
   const installed=new Set();
   function row(title,subtitle,action,own=false){
     const line=el('div','','linked-row'+(own?' play-own':'')),text=el('span'),name=el('b',title);
     if(own)name.append(el('span',words('Recommandé','Recommended','Empfohlen','Recomendado','Consigliato','Рекомендуется'),'vl-recommended'));
     text.append(name,el('small',subtitle));line.append(icon('pad'),text,action);box.append(line);
     installed.add(titleKey(title))
   }
   function play(id){return button(plw('play'),()=>{desktopApp.postMessage('RUNNER\tuse\t'+id);desktopApp.postMessage('RUNNER\tplay');$('modal').close()},'primary')}
   const own=!app?link(rw('get'),'/Vimp/Download/VIceLink-Setup.exe','primary'):!runners.told?loading():engineMissing()?link(sw('getIt'),'https://vimp.fr/','primary'):play('viengine');
   row('VI-Engine',plw('solo'),own,true);
   if(app)for(const r of runners.list)if(r.id!=='viengine')row(runnerName(r),r.file,play(r.id));
   if(!app)box.append(el('p',plw('app'),'hint'));
   if(app&&runners.looking)box.append(el('p',plw('looks'),'hint'));
   if(app)box.append(button(rw('pick'),()=>desktopApp.postMessage('RUNNER\tpick'),'vl-pick-runner'));
   if(!available)box.append(loading());
   else if(!available.length)box.append(el('small',pw('off')));
   else for(const p of available){
     if(p.multi||installed.has(titleKey(p.name)))continue;
     const get=portGet(p,'');get.textContent=p.files?.length===1?sw('getIt'):pw('page');
     row(p.name,[p.version,p.cards].filter(Boolean).join(' · '),get)
   }
 };
 if(app){desktopApp.postMessage('RUNNERS');if(appSince(1,4,27)){runners.looking=true;desktopApp.postMessage('RUNNER\tfind')}}
 show(directoryGames.gta6+' · '+plw('with'),box);box.draw();
 if(!available)portsList().catch(()=>[]).then(list=>{available=list;if(box.isConnected)box.draw()})
}
const portsName=()=>words('Mes portages','My ports','Meine Ports','Mis ports','I miei port','Мои порты');
// The programs that run the game: the one chosen, those on this PC and those to install (30/12/2026, the user).
let portWanted=null;
// What is installed is asked again at the click: VI-Engine may have come since the page was drawn.
const runnerFor=s=>s.app?runners.list.some(x=>x.id==={'VI:MP':'vimp',SixMP:'sixmp',SixM:'sixm'}[s.app]):!engineMissing();
const askRunners=()=>!runnerApp()?Promise.resolve():new Promise(done=>{const end=()=>{clearTimeout(late);runners.asked=null;done()},late=setTimeout(end,1500);runners.asked=end;desktopApp.postMessage('RUNNERS')});
function portsFor(s){portWanted=s;if(directoryGame!=='gta6'){directoryGame='gta6';keep('vl-directory-game','gta6')}if(location.hash==='#ports')portsPage();else location.hash='ports'}
function portsPage(){
 if(directoryGame!=='gta6'){location.hash='explore';return}
 openShelf('ports');const page=$('explore'),hero=el('div','','club-hero'),said=el('div'),body=el('div','','port-page');page.dataset.drawn='ports '+locale;page.scrollTop=0;
 said.append(el('h1',portsName()),el('p',words('Choisis le logiciel qui lance GTA VI, installe-en un autre ou mets-le à jour.','Choose the program that starts GTA VI, install another one or update it.','Wähle das Programm, das GTA VI startet, installiere ein anderes oder aktualisiere es.','Elige el programa que abre GTA VI, instala otro o actualízalo.','Scegli il programma che avvia GTA VI, installane un altro o aggiornalo.','Выбери программу для запуска GTA VI, установи другую или обнови.')));
 hero.append(said);
 const want=portWanted;portWanted=null;
 if(want){
   const name=want.app||'VI-Engine',box=el('section','','port-need'),again=want.join||!want.app&&want.address;
   box.draw=()=>{
   const there=runnerApp()&&runnersTold()&&runnerFor(want),enter=()=>{if(want.join)location.href=want.join;else joinServer(want.address)};box.replaceChildren();
   box.append(el('b',words('Pour rejoindre ','To join ','Um beizutreten: ','Para entrar en ','Per entrare in ','Чтобы войти на ')+want.name),there?'':el('p',words('Il te faut '+name+'. Installe-le ci-dessous, puis reviens rejoindre le serveur.','You need '+name+'. Install it below, then come back to join.','Du brauchst '+name+'. Installiere es unten und komm dann zurück.','Necesitas '+name+'. Instálalo abajo y vuelve para entrar.','Ti serve '+name+'. Installalo qui sotto, poi torna a entrare.','Нужен '+name+'. Установи его ниже и вернись.')));
   if(there)box.append(button(w('join'),enter,'primary'));
   else if(again)box.append(button(words('Déjà installé : rejoindre','Already installed: join','Schon installiert: beitreten','Ya instalado: entrar','Già installato: entra','Уже установлен: войти'),enter));
   };box.draw();
   body.append(box)
 }
 modulesList(body,want?.app);runnerOptions(body);page.replaceChildren(hero,body);page.prepend(voiceBar);rooms()
}
// The multiplayer programs of GTA VI: each opens its own servers.
function modulesList(page,first=''){
 const box=el('section','','port-more'),grid=el('div','','server-grid');page.append(box);
 Promise.all([portsList().catch(()=>[]),otherData.projects.length?otherData:fetch('/api/other-servers').then(r=>r.ok?r.json():otherData).catch(()=>otherData)]).then(([rows,others])=>{
   const cards=rows.filter(p=>p.multi).map(p=>[p.name,portCard(p)]);
   for(const p of others.projects)if(!cards.some(x=>x[0]===p.app)){const card=el('article','','server-card small port-card'),head=el('div','','server-head'),foot=el('div','','server-foot'),a=link(sw('getIt'),p.release||p.site,'primary');a.target='_blank';a.rel='noopener noreferrer nofollow';a.classList.add('server-site');head.append(el('b',p.app));foot.append(a);card.append(head,foot);cards.push([p.app,card])}
   if(!cards.length)return box.remove();
   cards.sort((a,b)=>Number(b[0]===first)-Number(a[0]===first));for(const [name,card] of cards)if(name===first)card.classList.add('chosen');
   grid.append(...cards.map(x=>x[1]));box.append(el('h3',words('Modules multijoueur','Multiplayer modules','Mehrspieler-Module','Módulos multijugador','Moduli multigiocatore','Модули для сетевой игры')),el('p',words('Chaque module ouvre ses propres serveurs. VI-Engine ouvre les serveurs VIceLink.','Each module opens its own servers. VI-Engine opens the VIceLink servers.','Jedes Modul öffnet seine eigenen Server. VI-Engine öffnet die VIceLink-Server.','Cada módulo abre sus propios servidores. VI-Engine abre los de VIceLink.','Ogni modulo apre i propri server. VI-Engine apre quelli di VIceLink.','Каждый модуль открывает свои серверы. VI-Engine открывает серверы VIceLink.'),'hint'),grid)
 })
}
function runnerOptions(page){
 if(directoryGame!=='gta6')return;
 const box=el('div','','linked-box');box.dataset.runners='1';page.append(box);
 box.draw=()=>{
   box.replaceChildren(el('p',rw('text'),'hint'));
   if(!runnerApp()){const a=link(rw('get'),'/Vimp/Download/VIceLink-Setup.exe','primary');return box.append(el('p',rw('only')),a)}
   if(!runners.told)return box.append(loading());
   if(!runners.list.length)box.append(el('p',rw('none')));
   // VI-Engine is not on this PC: its last version, as it is on the site.
   if(engineMissing()){const row=el('div','','linked-row'),text=el('span'),get=link(sw('getIt'),'https://vimp.fr/','primary');text.append(el('b','VI-Engine'),el('small',rw('absent')));get.prepend(icon('download'));row.append(icon('pad'),text,get);box.append(row)}
   for(const r of runners.list){const row=button('',()=>desktopApp.postMessage('RUNNER\tuse\t'+r.id),'linked-row runner-row'),text=el('span');text.append(el('b',runnerName(r)),el('small',r.file));row.append(icon('pad'),text);row.setAttribute('aria-pressed',String(r.id===runners.now));if(r.id===runners.now)row.append(icon('check'));box.append(row)}
   const acts=el('div','','linked-tools');if(runners.now)acts.append(button(rw('play'),()=>desktopApp.postMessage('RUNNER\tplay'),'primary'));acts.append(button(rw('pick'),()=>desktopApp.postMessage('RUNNER\tpick')));box.append(acts)
 };
 box.draw();if(runnerApp())desktopApp.postMessage('RUNNERS');
 const more=el('section','','port-more');page.append(more);portsList().then(rows=>{if(!rows.length)return;const grid=el('div','','server-grid');grid.append(...rows.filter(p=>!p.multi).map(portCard));more.append(el('h3',pw('name')),el('p',pw('text'),'hint'),grid)}).catch(()=>{})
}
async function clubInvite(code){
 let c;try{c=await api('club?invite='+encodeURIComponent(code))}catch(e){notify(e.status===404?w('badInvite'):e.message);return false}
 const mine=myClub(c.id),b=button('',()=>mine?($('modal').close(),openClub(mine)):enterClub({code}),'primary');
 b.textContent=w(mine?'open':state.user?'join':'signIn');
 const page=el('div','','club-invite');page.append(el('p',w('invited',c.owner)),clubCard(c,[b],code));
 // On a PC, in a browser: open it in the Windows app, install the app, or stay here.
 if(/Windows/.test(navigator.userAgent)&&!window.chrome?.webview){
   const box=el('div','','invite-app'),open=link(rw('open'),'vicelinkapp://invite/'+code,'primary'),get=link(rw('get'),'/Vimp/Download/VIceLink-Setup.exe'),acts=el('div');get.onclick=()=>notify(rw('after'));open.prepend(icon('exit'));get.prepend(icon('download'));acts.append(open,get);box.append(el('b',rw('app')),el('small',rw('note')),acts);page.append(box)
 }
 show(w('invitation'),page);return true
}
// --- Create and edit
async function shrink(file,width,height,heavy,whole=false){
 heavy=bigOk()&&heavy;
 // A picture is cut to the right shape and made light before it is sent. An animated GIF stays as it is.
 // With "heavy" (banners) a film or a heavy GIF is sent first: the site then only gets its number.
 if(heavy&&(isFilm(file)||file.type==='image/gif'&&file.size>2097152))return {data:await sendBig(file,heavy),url:URL.createObjectURL(file)+(isFilm(file)?'#film':'')};
 if(file.type==='image/gif')return {data:await readPicture(file,2),url:URL.createObjectURL(file)};
 if(!formats.split(',').includes(file.type)||file.size>(heavy?150:25)*1048576)throw Error('format');
 const img=await createImageBitmap(file),scale=whole?Math.min(1,width/img.width,height/img.height):Math.max(width/img.width,height/img.height),canvas=el('canvas');if(whole){width=Math.round(img.width*scale);height=Math.round(img.height*scale)}canvas.width=width;canvas.height=height;
 const pen=canvas.getContext('2d');pen.imageSmoothingQuality='high';pen.drawImage(img,(width-img.width*scale)/2,(height-img.height*scale)/2,img.width*scale,img.height*scale);img.close();
 const blob=await new Promise(done=>canvas.toBlob(done,'image/webp',.88));if(!blob||blob.size>2097152)throw Error('size');
 return {data:await readPicture(new File([blob],'x',{type:blob.type}),2),url:URL.createObjectURL(blob)}
}
const clubTints=['#ff3d9a','#2de2ff','#a56bff','#ff8a4c','#ffd166','#5ff0ac','#5b8cff','#ff5d6c'];
// A new community is named after who makes it, until they write another name.
function clubFirstName(){const who=state.user?.name||'',v=/^[aeiouyàâéèêëîïôûh]/i.test(who);return who?words('Communauté '+(v?'d’':'de ')+who,who+'’s community','Community von '+who,'Comunidad de '+who,'Community di '+who,'Сообщество '+who).slice(0,40):''}
function clubForm(c,submit,send){
 const f={game:c?(c.game||'global'):(directoryGame||'global'),name:c?.name||(c?'':clubFirstName()),about:c?.about||'',kind:c?.kind||'play',public:c?c.public:true,flags:[...c?.flags||[]],adult:!!c?.adult,color:c?.color||clubTints[0]},pic={};
 const page=el('form','','club-form'),left=el('div','','club-fields'),right=el('div','','club-side');
 const field=(title,...nodes)=>{const box=el('div','','account-field');box.append(el('b',title),...nodes);return box};
 const paintCard=()=>{const old=right.querySelector('.club-card'),card=clubCard({id:c?.id||0,version:c?.version||0,members:c?.members||1,online:c?.online||1,...f,icon:pic.icon===null?false:c?.icon,banner:pic.banner===null?false:c?.banner,iconUrl:pic.icon?.url||c?.iconUrl,bannerUrl:pic.banner?.url||c?.bannerUrl});old?old.replaceWith(card):right.append(card)};
 const name=el('input');name.name='club';name.maxLength=40;name.minLength=2;name.required=true;name.value=f.name;name.placeholder=w('namePlace');name.oninput=()=>{f.name=name.value;paintCard()};
 const about=el('textarea');about.name='about';about.maxLength=300;about.rows=3;about.value=f.about;about.placeholder=w('aboutPlace');about.oninput=()=>{f.about=about.value;paintCard()};
 const choose=(options,key,cls)=>{const box=el('div','','choices '+(cls||''));for(const [value,build] of options){const b=button('',()=>{f[key]=value;for(const o of box.children)o.setAttribute('aria-pressed',String(o===b));paintCard()});build(b);b.setAttribute('aria-pressed',String(f[key]===value));box.append(b)}return box};
 const kinds=choose(Object.keys(clubKinds).map(k=>[k,b=>b.textContent=kindName(k)]),'kind');
 const doors=choose([[true,'public','compass'],[false,'private','lock']].map(([value,key,shape])=>[value,b=>{const text=el('span');text.append(el('b',w(key)),el('small',w(key+'Text')));b.append(icon(shape),text)}]),'public','club-doors');
 const colours=choose(clubTints.map(x=>[x,b=>{b.style.background=x;b.title=x;b.setAttribute('aria-label',w('colour')+' '+x)}]),'color','swatches');
 const pictures=el('div','','photo-actions club-photos');
 for(const [key,width,height] of [['icon',256,256],['banner',1200,420]]){
   const clear=ico(w('clear'),'remove',()=>{pic[key]=null;clear.hidden=true;paintCard()});clear.hidden=!c?.[key];
   const b=button('',()=>picker(async file=>{go.disabled=true;try{pic[key]=await shrink(file,width,height,key==='banner'&&(()=>page.isConnected));clear.hidden=false;paintCard()}catch(e){key==='icon'?badPic(2):badBig(e)}finally{go.disabled=false}},key==='banner'));b.append(icon('plus'),w(key));pictures.append(b,clear)
 }
 const flagBox=el('div','','flag-pick'),drawFlags=()=>{
   const more=el('select');more.append(new Option(flw('add'),''),...flagsSorted(flagCodes.filter(x=>!f.flags.includes(x))).map(x=>new Option(flagName(x),x)));more.setAttribute('aria-label',flw('add'));more.disabled=f.flags.length>2;
   more.onchange=()=>{if(more.value){f.flags=[...f.flags,more.value];drawFlags();paintCard()}};
   flagBox.replaceChildren(...f.flags.map(x=>{const b=button('',()=>{f.flags=f.flags.filter(y=>y!==x);drawFlags();paintCard()});b.title=w('clear');b.append(clubFlag(x),el('span',flagName(x)),icon('remove'));return b}),more)
 };drawFlags();
 left.append(field(w('name'),name),field(w('about'),about),field(words('Catégorie','Category','Kategorie','Categoría','Categoria','Категория'),kinds),field(flw('title'),flagBox,el('small',flw('hint'))),...(!c||c.role==='owner'?[field(w('who'),doors),toggleLine(ageWords('mark'),f.adult,on=>{f.adult=on;paintCard()},ageWords('markText'))]:[]));
 const go=el('button',submit,'primary');go.type='submit';right.append(el('b',w('preview')));paintCard();if(!c)right.append(el('p',w('starts'),'club-note'),el('p',words('Si aucun membre ne se connecte pendant 6 mois, la communauté est archivée : il faudra nous demander de la réactiver.','If no member signs in for 6 months, the community is archived: you will have to ask us to reopen it.','Wenn sich 6 Monate lang kein Mitglied anmeldet, wird die Community archiviert: Dann musst du uns um die Reaktivierung bitten.','Si ningún miembro se conecta en 6 meses, la comunidad se archiva: tendrás que pedirnos que la reactivemos.','Se nessun membro si collega per 6 mesi, la community viene archiviata: dovrai chiederci di riattivarla.','Если 6 месяцев никто из участников не заходит, сообщество уходит в архив: нужно будет попросить нас открыть его снова.'),'club-note'));right.append(field(w('pictures'),pictures),field(w('colour'),colours),go);
 const game=gameSelect(f.game,'club');game.onchange=()=>{f.game=game.value;paintCard()};page.classList.add('vl-appearance');kinds.classList.add('vl-categories');left.children[1].after(field(gameTitle(),game,el('small',words('Tu peux changer de jeu à tout moment ici. Les membres et les salons restent en place.','Change the game here at any time. Members and channels stay in place.','Spiel jederzeit hier ändern. Mitglieder und Kanäle bleiben erhalten.','Cambia el juego aquí cuando quieras. Se conservan miembros y canales.','Cambia gioco qui quando vuoi. Membri e canali restano invariati.','Игру можно сменить здесь в любой момент. Участники и каналы сохранятся.'))));page.append(left,right);
 page.onsubmit=async e=>{
   e.preventDefault();go.disabled=true;const body={game:game.value,name:f.name.trim(),about:f.about.trim(),kind:f.kind,color:f.color};if(String(f.flags)!==String(c?.flags||[]))body.flags=f.flags;
   if(!c||c.role==='owner'){body.public=f.public;if(f.adult!==!!c?.adult)body.adult=f.adult}
   for(const key of ['icon','banner'])if(pic[key]!==undefined)body[key]=pic[key]?.data??null;
   try{await send(body)}catch(err){if(err.status===451)return ageGate(()=>send(body));notify(!c&&err.status===409?w('tooMany'):err.message)}finally{go.disabled=false}
 };
 return page
}
function clubCreate(){
 const [text,news,talk,group,mod]=w('rooms3').split('|');
 show(w('createLong'),clubForm(null,w('createLong'),async body=>{
   const {id,room:target}=await api('club',{op:'create',...body,invites:true,rooms:[text,news,talk],group,mod});
   state=await api('state');location.hash=target;route();clubShare(myClub(id),true)
 }))
}
function codeLines(code){
 const box=el('div','','club-codes');
 for(const [title,shown,value,cls] of [[w('id'),showCode(code),showCode(code),'big'],[w('link'),inviteLink(code).replace(/^https?:\/\//,''),inviteLink(code),'']]){
   const line=el('div','','club-copy '+cls),text=el('div');text.append(el('small',title),el('code',shown));const b=button('Copier',()=>copy(value),cls?'':'primary');line.append(text,b);box.append(line)
 }
 return box
}
function limitedInvite(id,done){
 const box=el('form','','club-limited'),hours=el('select'),most=el('select'),go=el('button',w('makeInvite')),line=el('div');go.type='submit';
 for(const [v,k] of [['1','hour'],['24','day'],['168','week'],['720','month'],['','forever']])hours.append(new Option(w(k),v));hours.value='24';
 for(const v of ['1','5','10','25','100',''])most.append(new Option(v||w('forever'),v));
 const wrap=(title,node)=>{const l=el('label',title);l.append(node);return l};line.append(wrap(w('lasts'),hours),wrap(w('uses'),most),go);
 box.append(el('b',w('temp')),el('p',w('tempText')),line);
 box.onsubmit=async e=>{e.preventDefault();go.disabled=true;try{const {code}=await api('club',{op:'invite',id,hours:hours.value?Number(hours.value):null,most:most.value?Number(most.value):null});done(code)}finally{go.disabled=false}};
 return box
}
function clubShare(c,fresh=false){
 const page=el('div','','club-share'),made=el('div');
 page.append(...(fresh?[el('p',w('readyText'))]:[]),codeLines(c.code),limitedInvite(c.id,code=>{made.replaceChildren(codeLines(code));made.scrollIntoView({block:'nearest'})}),made);
 if(fresh){const b=button('',()=>$('modal').close(),'primary');b.textContent=w('enter');page.append(b)}
 show(fresh?w('ready'):w('invite')+' · '+c.name,page)
}
const dropButton=c=>{const b=button('',()=>clubDelete(c),'danger club-drop');b.append(icon('remove'),el('span',w('remove')));return b};
function clubDelete(c){
 const page=el('form','','club-share'),name=el('input'),go=el('button',w('remove'),'danger');go.type='submit';name.required=true;name.setAttribute('aria-label',c.name);
 page.append(el('p',w('removeAsk')),el('strong',c.name),name,go);
 page.onsubmit=async e=>{e.preventDefault();if(name.value.trim().toLowerCase()!==c.name.trim().toLowerCase())return notify('Vérifie les champs');await api('club',{op:'delete',id:c.id,name:c.name});$('modal').close();state=await api('state');clubData.delete(c.id);if(exploring==='clubs')exploreList();else location.hash='explore'};
 show(w('remove'),page);name.focus()
}
function clubReport(c){
 show(w('report'),form([['text',w('reason'),'','text',300,5]],'Envoyer',async data=>{await api('club',{op:'report',id:c.id,reason:data.text});$('modal').close();notify(w('reported'))}))
}
// An emoji or a sticker keeps its shape and its transparency, and is made small here. An animated GIF goes as it is.
async function smilePicture(file,side,most){
 if(!formats.split(',').includes(file.type)||file.size>25*1048576)throw Error('format');
 if(file.type==='image/gif'){if(file.size>most)throw Error('size');return readPicture(file,1)}
 const img=await createImageBitmap(file),scale=Math.min(1,side/Math.max(img.width,img.height)),canvas=el('canvas');canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
 const pen=canvas.getContext('2d');pen.imageSmoothingQuality='high';pen.drawImage(img,0,0,canvas.width,canvas.height);img.close();
 const blob=await new Promise(done=>canvas.toBlob(done,'image/webp',.9));if(!blob||blob.size>most)throw Error('size');
 return readPicture(new File([blob],'x',{type:blob.type}),1)
}
function smileName(name,pic,sticker,done,back){
 const f=el('form','','club-share smile-name'),view=new Image(),field=el('input'),go=el('button',t('Enregistrer'),'primary');go.type='submit';
 view.alt='';view.src='data:;base64,'+pic;view.className=sticker?'sticker':'emote jumbo';field.value=name;field.required=true;field.minLength=2;field.maxLength=24;field.pattern='\\w+';field.title='a-z 0-9 _';field.setAttribute('aria-label',w('name'));
 f.append(view,el('b',w('name')),field,go,button(words('Annuler','Cancel','Abbrechen','Cancelar','Annulla','Отмена'),back));
 f.onsubmit=async e=>{e.preventDefault();go.disabled=true;try{await done(field.value.trim())}finally{go.disabled=false}};show(w('tabSmiles'),f);field.select()
}
// --- What a community has planned
const ew=k=>({title:words('Événements','Events','Events','Eventos','Eventi','События'),add:words('Créer un événement','Create an event','Event erstellen','Crear un evento','Crea un evento','Создать событие'),name:words('Nom de l’événement','Event name','Name des Events','Nombre del evento','Nome dell’evento','Название события'),
 when:words('Date et heure','Date and time','Datum und Uhrzeit','Fecha y hora','Data e ora','Дата и время'),where:words('Lieu : un salon vocal, un serveur, un endroit du jeu…','Place: a voice room, a server, a spot in the game…','Ort: Sprachraum, Server, Ort im Spiel…','Lugar: una sala de voz, un servidor, un sitio del juego…','Luogo: stanza vocale, server, un posto nel gioco…','Место: голосовая, сервер, точка в игре…'),
 room:words('Salon vocal (facultatif)','Voice room (optional)','Sprachraum (optional)','Sala de voz (opcional)','Stanza vocale (facoltativa)','Голосовая комната (необязательно)'),about:words('Description (facultatif)','Description (optional)','Beschreibung (optional)','Descripción (opcional)','Descrizione (facoltativa)','Описание (необязательно)'),
 none:words('Rien de prévu pour l’instant.','Nothing planned yet.','Noch nichts geplant.','Nada previsto por ahora.','Niente in programma.','Пока ничего не запланировано.'),go:words('J’y serai','I’m going','Ich bin dabei','Asistiré','Ci sarò','Я приду'),going:words('Tu participes','You’re going','Du bist dabei','Asistirás','Parteciperai','Ты участвуешь'),
 people:words('participants','going','dabei','asistentes','partecipanti','участников'),now:words('En ce moment','Happening now','Läuft gerade','Ahora mismo','In corso','Сейчас'),starts:words('ça commence','it starts now','es geht los','empieza ya','si comincia','начинается'),planned:words('nouvel événement','new event','neues Event','nuevo evento','nuovo evento','новое событие')}[k]);
const eventDate=at=>new Date(at).toLocaleString(locale,{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}),eventNow=e=>e.at<=Date.now();
function eventRail(c){
 const list=c.events||[],may=c.can.includes('announce');if(!list.length&&!may)return [];
 const b=button('',()=>eventsPage(c.id),'event-rail'),text=el('span'),next=list[0];text.append(el('b',next?next.name:ew('title')),el('small',next?(eventNow(next)?ew('now'):eventDate(next.at)):ew('add')));b.append(icon('date'),text);if(list.length)b.append(el('i',String(list.length)));return [b]
}
function eventsPage(id,edit){
 const c=myClub(id);if(!c)return;const page=el('div','','event-page'),may=c.can.includes('announce');
 const act=async(op,more)=>{await api('club',{op,id,...more});state=await api('state');rooms();eventsPage(id)};
 if(edit){
   const f=el('form','','club-share'),name=el('input'),when=el('input'),place=el('input'),voice=el('select'),about=el('textarea'),go=el('button',t('Enregistrer'),'primary'),old=edit.id?edit:null,local=ms=>{const d=new Date(ms);return new Date(ms-d.getTimezoneOffset()*60000).toISOString().slice(0,16)};go.type='submit';
   name.maxLength=60;name.required=true;name.value=old?.name||'';when.type='datetime-local';when.required=true;when.min=local(Date.now());when.value=local(old?.at||Math.ceil((Date.now()+3600000)/3600000)*3600000);place.maxLength=80;place.value=old?.place||'';about.maxLength=600;about.rows=4;about.value=old?.about||'';
   voice.append(new Option('—',''),...c.rooms.filter(r=>r.cap).map(r=>new Option(r.name,r.id)));voice.value=old?.room||'';
   for(const [key,node] of [['name',name],['when',when],['where',place],['room',voice],['about',about]]){node.setAttribute('aria-label',ew(key));f.append(el('b',ew(key)),node)}
   f.append(go,button(words('Annuler','Cancel','Abbrechen','Cancelar','Annulla','Отмена'),()=>eventsPage(id)));
   f.onsubmit=async e=>{e.preventDefault();go.disabled=true;try{await act('addEvent',{...(old?{event:old.id}:{}),name:name.value.trim(),at:new Date(when.value).getTime(),place:place.value.trim(),room:voice.value||null,about:about.value.trim()})}catch(err){notify(err.message)}finally{go.disabled=false}};
   show(old?.name||ew('add'),f);return name.focus()
 }
 if(may){const add=button('',()=>eventsPage(id,{}),'primary');add.append(icon('plus'),el('span',ew('add')));page.append(add)}
 for(const e of c.events||[]){
   const card=el('article','','event-card'),day=el('div','','event-day'),body=el('div'),line=el('div','','event-line'),d=new Date(e.at),go=button('',()=>act('goEvent',{event:e.id,on:!e.going}),e.going?'':'primary');
   day.append(el('small',d.toLocaleDateString(locale,{month:'short'})),el('b',String(d.getDate())));body.append(el('b',e.name),el('small',(eventNow(e)?ew('now')+' · ':'')+eventDate(e.at)));
   if(e.place)body.append(el('span','📍 '+e.place));if(e.room){const v=button('',()=>{$('modal').close();location.hash=e.room});v.append(icon('volume'),el('span',label(e.room)));body.append(v)}
   if(e.about){const p=el('p');rich(p,e.about);body.append(p)}
   go.append(icon(e.going?'check':'plus'),el('span',ew(e.going?'going':'go')));go.setAttribute('aria-pressed',String(e.going));line.append(go,el('small',e.n+' '+ew('people')));
   if(may)line.append(ico('Modifier','edit',()=>eventsPage(id,e)),ico('Supprimer','remove',()=>{if(confirm(e.name+' · '+t('Supprimer')+' ?'))return act('dropEvent',{event:e.id})}));
   body.append(line);card.append(day,body);page.append(card)
 }
 if(!c.events?.length)page.append(el('p',ew('none'),'club-empty'));show(ew('title')+' · '+c.name,page)
}
// Each tab appears for the people who have the right to use it.
const clubTabs=c=>!ordinary()?[]:c.brief?[['look','tabLook',c.can.includes('look')]].filter(x=>x[2]):[['look','tabLook',c.can.includes('look')],['smiles','tabSmiles',c.can.includes('look')],['rooms','tabRooms',c.can.includes('rooms')],['roles','tabRoles',c.role==='owner'],['people','tabPeople',c.role==='owner'||c.can.includes('moderate')],['invites','tabInvites',c.can.includes('invite')],['bots','tabBots',c.can.includes('rooms')]].filter(x=>x[2]);
// What each role may do in a channel. Every line starts as "Everyone".
const permWords={write:['Écrire','Send messages','Schreiben','Escribir','Scrivere','Писать'],topic:['Créer des sujets','Create topics','Themen erstellen','Crear temas','Creare argomenti','Создавать темы'],media:['Images, vidéos, GIF et stickers','Pictures, videos, GIFs and stickers','Bilder, Videos, GIFs und Sticker','Imágenes, vídeos, GIF y stickers','Immagini, video, GIF e sticker','Картинки, видео, GIF и стикеры'],links:['Envoyer des liens','Send links','Links senden','Enviar enlaces','Inviare link','Отправлять ссылки'],react:['Réagir','React','Reagieren','Reaccionar','Reagire','Ставить реакции'],
 enter:['Entrer dans le vocal','Join the voice room','Sprachraum betreten','Entrar en la sala de voz','Entrare nella stanza vocale','Входить в голосовую'],speak:['Parler','Speak','Sprechen','Hablar','Parlare','Говорить'],share:['Partager son écran','Share their screen','Bildschirm teilen','Compartir pantalla','Condividere lo schermo','Показывать экран']};
const permKeys={text:['write','media','links','react'],forum:['write','topic','media','links','react'],voice:['enter','speak','share']};
const mayIn=(right,id=room)=>clubRoom(id)?.may?.[right]!==false;
function permEditor(c,r,kind){
 const box=el('div','','perm-list'),now={};
 for(const key of permKeys[kind]){
   const line=el('div','','perm'),chips=el('div','','choices'),picked=new Set(r?.perms?.[key]||[]);   // an empty list: nobody but the founder and those who run the channels
   let all=!r?.perms?.[key];now[key]=all?null:[...picked];
   const paintAll=()=>{now[key]=all?null:[...picked];for(const b of chips.children)b.setAttribute('aria-pressed',String(b.dataset.role==='none'?!all&&!picked.size:b.dataset.role?!all&&picked.has(b.dataset.role):all))};
   const chip=(role,name,color)=>{const b=button('',()=>{if(!role){all=true;picked.clear()}else if(role==='none'){all=false;picked.clear()}else{all=false;picked.has(role)?picked.delete(role):picked.add(role)}paintAll()});b.dataset.role=role;if(color){const dot=el('i','','role-dot');dot.style.background=color;b.append(dot)}b.append(name);chips.append(b)};
   chip('',t('Tout le monde'));for(const x of c.roles)chip(x.id,x.name,x.color);chip('member',t('Member'));chip('none',words('Personne','Nobody','Niemand','Nadie','Nessuno','Никто'));paintAll();
   line.append(el('b',words(...permWords[key])),chips);box.append(line)
 }
 box.value=()=>({...now});return box
}
// The settings of a channel, one click away: the gear shows when the mouse is on it.
function roomGear(id){
 const c=myClub(clubIn(id));if(!(c?c.can.includes('rooms'):runsHome()))return null;
 const open=e=>{e.preventDefault();e.stopPropagation();if(c)clubManage(c.id,'rooms',id);else homeCentre('rooms')},gear=el('span','','room-gear');
 gear.setAttribute('role','button');gear.title=words('Régler ce salon','Channel settings','Kanal einstellen','Ajustes del canal','Impostazioni del canale','Настройки канала');gear.setAttribute('aria-label',gear.title);gear.append(icon('gear'));gear.onclick=open;gear.onpointerdown=e=>e.stopPropagation();return gear
}
// A community's theme: tried here at once, seen by the others once saved. `force`: everybody wears it there. id 0: the official one.
function themePart(id,club,save){
   let soon=0,now=club()?.theme?{...club().theme}:null;const box=el('div','','own-theme'),on=el('div'),send=async more=>{await save({theme:now&&{base:now.base,accent:now.accent,light:now.light,dim:now.dim,force:!!now.force},...more});state=await api('state');applyLook();return club()?.theme?.ground||0},
     draw=()=>{
       box.hidden=!now;on.replaceChildren(toggleLine(words('Un thème pour la communauté','A theme for the community','Ein Design für die Community','Un tema para la comunidad','Un tema per la community','Тема для сообщества'),!!now,async yes=>{now=yes?{...ownFirst,force:false}:null;await send(yes?{}:{ground:null});draw()},words('Tes couleurs et ton image de fond dans tous ses salons.','Your colours and background in all its channels.','Deine Farben und dein Hintergrund in allen Kanälen.','Tus colores y tu fondo en todos sus canales.','I tuoi colori e il tuo sfondo in tutti i canali.','Твои цвета и фон во всех каналах.')));
       if(!now)return;
       on.append(toggleLine(words('L’imposer à tous les membres','Everybody wears it','Für alle Mitglieder verbindlich','Imponerlo a todos los miembros','Imponilo a tutti i membri','Включить всем участникам'),!!now.force,async yes=>{now.force=yes;await send()},words('Éteint : chacun garde son thème et peut mettre celui-ci d’un clic.','Off: everybody keeps their theme and can wear this one in a click.','Aus: Alle behalten ihr Design und können dieses mit einem Klick wählen.','Apagado: cada uno conserva su tema y puede usar este con un clic.','Spento: ognuno tiene il suo tema e può usare questo con un clic.','Выключено: у каждого своя тема, а эту можно включить одним нажатием.')));
       themeEditor(box,now,now.ground,v=>{now={...now,...v};const live=club();if(live){live.theme={...now,ground:live.theme?.ground||0,force:true};if(place===id&&room)applyLook()}clearTimeout(soon);soon=setTimeout(()=>send().then(()=>notify(words('Thème enregistré','Theme saved','Design gespeichert','Tema guardado','Tema salvato','Тема сохранена')),e=>notify(e.message)),900)},async data=>now.ground=await send({ground:data}),words('Une couleur trop claire ou trop sombre est ajustée pour que le texte reste lisible.','A colour too light or too dark is adjusted so that the text stays readable.','Zu helle oder dunkle Farben werden angepasst, damit der Text lesbar bleibt.','Un color demasiado claro u oscuro se ajusta para que el texto se lea bien.','Un colore troppo chiaro o scuro viene corretto per mantenere leggibile il testo.','Слишком светлый или тёмный цвет подстраивается, чтобы текст читался.'));
     };draw();return [on,box]
}
// --- The settings of one channel, on a page of their own: what it is, who sees it, who does what. One button saves it all.
function saveBar(go,back){const bar=el('div','','save-bar');if(back){const no=button('',back);no.textContent=words('Annuler','Cancel','Abbrechen','Cancelar','Annulla','Отмена');bar.append(no)}bar.append(go);return bar}
function subPage(title,back,...nodes){const box=el('div','','sub-page'),head=el('div','','sub-head'),b=ico('Retour','back',back);head.append(b,el('h3',title));box.append(head,...nodes);return box}
function roomTools(list){const box=el('div','','room-tools');for(const [shape,title,fn,main] of list){const b=button('',fn,main?'primary':'');b.append(icon(shape),el('span',title));box.append(b)}return box}
function roomEditor(c,r,save,back){
 const f=el('form','','room-editor'),part=(title,...nodes)=>{const box=el('section');if(title)box.append(el('h4',title));box.append(...nodes);return box},row=(title,node,note)=>{const l=el('div','','room-line'),said=el('span');said.append(el('b',title));if(note)said.append(el('small',note));l.append(said,node);return l};
 const name=el('input'),about=el('input'),group=el('select'),seats=el('select'),slow=el('select'),go=el('button',r?t('Enregistrer'):w('addRoom'),'primary');go.type='submit';
 name.required=true;name.maxLength=32;name.value=r?.name||'';name.placeholder=w('name');name.setAttribute('aria-label',w('name'));
 about.maxLength=160;about.value=r?.about||'';about.placeholder=words('Description (facultatif)','Description (optional)','Beschreibung (optional)','Descripción (opcional)','Descrizione (facoltativa)','Описание (необязательно)');about.setAttribute('aria-label',about.placeholder);
 let kind=r?.cap?'voice':r?.forum?'forum':'text',emoji=r?.emoji||'',color=r?.color||'',lock=!!r?.lock,perms;
 // What it is: three tiles, chosen once.
 const kinds=el('div','','room-kinds');
 for(const [key,shape,title,note] of [['text','hash',w('text'),words('Une discussion','A chat','Ein Chat','Una conversación','Una chat','Переписка')],['forum','grid',words('Forum','Forum','Forum','Foro','Forum','Форум'),words('Des sujets en tuiles','Topics as tiles','Themen als Kacheln','Temas en mosaico','Argomenti a riquadri','Темы плиткой')],['voice','volume',w('voice'),words('Se parler et partager l’écran','Talk and share the screen','Sprechen und Bildschirm teilen','Hablar y compartir pantalla','Parlare e condividere lo schermo','Голос и экран')]]){
   const b=button('',()=>{kind=key;kindIs()});b.dataset.kind=key;b.disabled=!!r&&key!==kind;const said=el('span');said.append(el('b',title),el('small',note));b.append(icon(shape),said);kinds.append(b)}
 // Its look.
 const face=button('',()=>{const kept=[...$('content').childNodes],title=$('heading').textContent;return emojiPicker(words('Emoji du salon','Channel emoji','Kanal-Emoji','Emoji del canal','Emoji del canale','Эмодзи канала'),e=>{emoji=e;show(title,...kept);faceIs()},[],false)},'room-face'),noFace=ico(words('Retirer l’emoji','Remove the emoji','Emoji entfernen','Quitar el emoji','Rimuovi l’emoji','Убрать эмодзи'),'cross',()=>{emoji='';faceIs()}),faceIs=()=>{face.replaceChildren(emoji||icon('smile'));noFace.hidden=!emoji};face.setAttribute('aria-label','Emoji');faceIs();
 const top=el('div','','room-top');top.append(face,noFace,name);
 const colours=el('div','','choices swatches');for(const x of ['',...clubTints]){const b=button('',()=>{color=x;for(const o of colours.children)o.setAttribute('aria-pressed',String(o===b))});if(x)b.style.background=x;else b.className='none';b.setAttribute('aria-label',w('colour')+' '+(x||'∅'));b.setAttribute('aria-pressed',String(x===color));colours.append(b)}
 for(const g of c.groups)group.append(new Option(g.name,g.id));if(r?.group)group.value=r.group;group.setAttribute('aria-label',w('group'));seatChoices(seats,r?.cap);
 for(const [n,title] of [[0,words('Non','Off','Aus','No','No','Нет')],[5,'5 s'],[15,'15 s'],[60,'1 min'],[300,'5 min'],[3600,'1 h']])slow.append(new Option(title,n));slow.value=r?.slow||0;slow.setAttribute('aria-label',words('Mode lent','Slow mode','Langsam-Modus','Modo lento','Modalità lenta','Медленный режим'));
 // Who sees it: everybody, or the roles picked.
 const picked=new Set(r?.only?.length?r.only:[]);let all=!r?.only;const see=el('div','','choices'),seeIs=()=>{for(const b of see.children)b.setAttribute('aria-pressed',String(b.dataset.role?!all&&picked.has(b.dataset.role):all))};
 const chip=(role,title,tint)=>{const b=button('',()=>{if(!role){all=true;picked.clear()}else{all=false;picked.has(role)?picked.delete(role):picked.add(role);if(!picked.size)all=true}seeIs()});b.dataset.role=role;if(tint){const dot=el('i','','role-dot');dot.style.background=tint;b.append(dot)}b.append(title);see.append(b)};
 chip('',t('Tout le monde'));for(const x of c.roles)chip(x.id,x.name,x.color);chip('owner',words('Moi seulement','Only me','Nur ich','Solo yo','Solo io','Только я'));picked.delete('owner');if(r?.only&&!picked.size)picked.add('owner');seeIs();
 const rowGroup=row(w('group'),group),rowSeats=row(w('seats'),seats),rowSlow=row(slow.getAttribute('aria-label'),slow,words('Le temps à attendre entre deux messages.','The time to wait between two messages.','Wartezeit zwischen zwei Nachrichten.','El tiempo de espera entre dos mensajes.','L’attesa tra due messaggi.','Пауза между сообщениями.')),rowLock=toggleLine(words('Salon d’annonces','Announcement channel','Ankündigungskanal','Canal de anuncios','Canale annunci','Канал объявлений'),lock,on=>lock=on,words('Seuls les rôles autorisés écrivent.','Only the allowed roles write.','Nur erlaubte Rollen schreiben.','Solo escriben los roles autorizados.','Scrivono solo i ruoli autorizzati.','Пишут только разрешённые роли.'));
 const rights=el('details','','room-rights'),rightsIn=el('div'),custom=!!r?.perms&&Object.values(r.perms).some(Boolean);rights.append(el('summary',words('Permissions du salon','Channel permissions','Kanalrechte','Permisos del canal','Permessi del canale','Права в канале')),el('p',words('Qui peut faire quoi ici. Le fondateur et ceux qui gèrent les salons gardent tout.','Who can do what here. The founder and those who manage channels keep everything.','Wer darf hier was. Gründer und Kanalverwalter behalten alles.','Quién puede hacer qué aquí. El fundador y quienes gestionan los canales conservan todo.','Chi può fare cosa qui. Il fondatore e chi gestisce i canali mantengono tutto.','Кто что может. Основатель и управляющие каналами сохраняют все права.'),'club-note'),rightsIn);rights.open=custom;
 const kindIs=()=>{for(const b of kinds.children)b.setAttribute('aria-pressed',String(b.dataset.kind===kind));const v=kind==='voice';rowGroup.hidden=rowSlow.hidden=rowLock.hidden=v;rowSeats.hidden=!v;perms=permEditor(c,r,kind);rightsIn.replaceChildren(perms)};kindIs();
 const roles=()=>all?[]:[...picked].filter(x=>x!=='owner').length?[...picked].filter(x=>x!=='owner'):['owner'];
 f.append(part('',kinds),part(words('Général','General','Allgemein','General','Generale','Основное'),top,about,row(w('colour'),colours),rowGroup,rowSeats),part(w('sees'),see),part(words('Règles','Rules','Regeln','Reglas','Regole','Правила'),rowSlow,rowLock,rights),saveBar(go,back));
 f.onsubmit=async e=>{e.preventDefault();go.disabled=true;const v=kind==='voice';try{await save({room:r?.id,name:name.value.trim(),cap:v?Number(seats.value):0,forum:kind==='forum',about:about.value.trim(),emoji,color,slow:v?0:Number(slow.value),perms:perms.value(),lock:!v&&lock,group:v?0:Number(group.value),only:roles()});notify(words('Enregistré','Saved','Gespeichert','Guardado','Salvato','Сохранено'))}finally{go.disabled=false}};
 return subPage(r?r.name:w('addRoom'),back,f)
}
async function clubManage(id,tab,open){
 const managed=adminMode()&&!myClub(id)?.brief;
 const data=managed?await api('club?id='+id+'&manage=1'):await loadClub(id);
 if(!data||managed&&!adminMode())return;
 const c=managed?data.settings:myClub(id);if(!c)return;
 const lead=c.role==='owner'&&ordinary(),request=(op,more)=>api('club',{op,id,...more,...(managed?{manage:true}:{})});
 const act=async(op,more)=>{await request(op,more);state=await api('state');route(true);if(managed||myClub(id))await clubManage(id,tab);else $('modal').close()};
 const page=el('div','','account-page club-page'),tabs=c.brief&&clubTabs(c).length?clubTabs(c):[...clubTabs(c),['more',clubTabs(c).length?'tabMore':'infos']];
 if(!tabs.some(x=>x[0]===tab))tab=tabs[0][0];
 const field=(title,...nodes)=>{const box=el('div','','account-field');box.append(el('b',title),...nodes);return box};
 const check=(text,on)=>{const l=el('label','','toggle'),i=el('input');i.type='checkbox';i.checked=on;l.append(i,document.createTextNode(text));return l};
 const ask=(text,fn)=>()=>{if(confirm(text))return fn()};
 if(tab==='look'&&c.brief)page.append(el('p',words('Clique sur l’icône ou sur le fond pour les changer.','Click the icon or the background to change them.','Klicke auf das Symbol oder den Hintergrund, um sie zu ändern.','Haz clic en el icono o en el fondo para cambiarlos.','Clicca sull’icona o sullo sfondo per cambiarli.','Нажми на значок или фон, чтобы изменить их.'),'club-note'));
 else if(tab==='look'){
   page.append(clubForm(c,t('Enregistrer'),body=>act('edit',body)));
   page.append(field(words('Thème','Theme','Design','Tema','Tema','Тема'),...themePart(id,()=>managed?c:myClub(id),body=>request('theme',body))));
 }
 if(tab==='smiles'){
   page.append(el('p',words('Les membres s’en servent partout sur VIceLink, même en message privé, gratuitement. Les GIF restent animés.','Members can use them everywhere on VIceLink, even in private messages, for free. GIFs stay animated.','Mitglieder können sie überall auf VIceLink nutzen, auch in privaten Nachrichten, kostenlos. GIFs bleiben animiert.','Los miembros pueden usarlos en todo VIceLink, también en mensajes privados, gratis. Los GIF siguen animados.','I membri possono usarli ovunque su VIceLink, anche nei messaggi privati, gratis. Le GIF restano animate.','Участники могут использовать их везде в VIceLink, даже в личных сообщениях, бесплатно. GIF остаются анимированными.'),'club-note'));
   for(const [sticker,most,side,title] of [[false,60,128,words('Emojis','Emojis','Emojis','Emojis','Emoji','Эмодзи')],[true,30,320,smileWords.stickers()]]){
     const list=c.emojis.filter(e=>e.sticker===sticker),grid=el('div','',sticker?'sticker-grid':'smile-grid'),add=button('',()=>picker(async file=>{
       const name=file.name.replace(/\.[^.]*$/,'').normalize('NFD').replace(/[^\w]+/g,'_').replace(/^_+|_+$/g,'').slice(0,24);let pic;
       try{pic=await smilePicture(file,side,sticker?524288:262144)}catch{return notify(words('Image invalide ou trop grande','Invalid or oversized image','Bild ungültig oder zu groß','Imagen no válida o demasiado grande','Immagine non valida o troppo grande','Неверная или слишком большая картинка')+' · PNG, JPG, WebP, GIF · '+(sticker?'512':'256')+' Ko')}
       smileName(name.length>1?name:'emoji',pic,sticker,async chosen=>{try{await act('addEmoji',{sticker,name:chosen,pic})}catch(e){notify(e.status===409?words('Ce nom est déjà pris, ou la liste est pleine.','This name is taken, or the list is full.','Name vergeben oder Liste voll.','Nombre en uso o lista llena.','Nome già usato o lista piena.','Имя занято или список заполнен.'):e.message)}},()=>clubManage(id,tab))
     }),'primary');
     add.append(icon('plus'),el('span',sticker?words('Ajouter un sticker','Add a sticker','Sticker hinzufügen','Añadir un sticker','Aggiungi uno sticker','Добавить стикер'):words('Ajouter un emoji','Add an emoji','Emoji hinzufügen','Añadir un emoji','Aggiungi un’emoji','Добавить эмодзи')));add.disabled=list.length>=most;
     for(const e of list){const box=el('div','','smile-item');box.append(smileImage(e.key,e.name,''),el('small',':'+e.name+':'),ico('Supprimer','remove',ask(':'+e.name+': · '+t('Supprimer')+' ?',()=>act('dropEmoji',{key:e.key}))));grid.append(box)}
     page.append(field(title+' · '+list.length+' / '+most,grid,add))
   }
 }
 if(tab==='rooms'){
   const voice=c.rooms.filter(r=>r.cap),zones=c.groups.map(g=>({id:g.id,name:g.name,rooms:c.rooms.filter(r=>!r.cap&&r.group===g.id)}));
   page.append(el('p',w('picHint'),'club-note'));
   const layout=()=>act('layout',{groups:zones.map(g=>({id:g.id,rooms:g.rooms.map(r=>r.id)})),voice:voice.map(r=>r.id)});
   const swap=(list,i,step)=>{[list[i],list[i+step]]=[list[i+step],list[i]];return layout()};
   const arrows=(first,last,go)=>{const up=ico(w('up'),'up',()=>go(-1)),down=ico(w('down'),'down',()=>go(1));up.disabled=first;down.disabled=last;return [up,down]};
   const nameForm=(old,submit)=>{const f=el('form','','club-room-form'),line=el('div'),name=el('input'),go=el('button',t('Enregistrer'),'primary');go.type='submit';name.required=true;name.maxLength=32;name.value=old;name.placeholder=w('name');name.setAttribute('aria-label',w('name'));line.append(name,go);f.append(line);f.onsubmit=e=>{e.preventDefault();return submit(name.value.trim())};return f};
   const edit=r=>roomEditor(c,r,body=>act('room',body),()=>clubManage(id,tab));
   const roomRow=(r,...move)=>{
     const row=el('div','','club-row');
     row.append(artThumb(r.id,r.name,clubPicture(c),()=>clubManage(id,tab)),r.emoji?el('span',r.emoji,'room-emoji'):icon(r.cap?'volume':r.only?'lock':r.lock?'megaphone':r.forum?'chatOn':'hash'),el('b',r.name),el('small',r.cap?seatsText(r.cap):r.forum?words('Forum','Forum','Forum','Foro','Forum','Форум'):''),...move,
       ico('Modifier','edit',()=>page.replaceChildren(edit(r))),ico('Supprimer','remove',ask(w('dropRoom'),()=>act('dropRoom',{room:r.id}))));row.ondblclick=e=>{if(!e.target.closest('button'))page.replaceChildren(edit(r))};return row
   };
   zones.forEach((g,i)=>{
     const box=el('div','','club-rows'),head=el('div','','club-row club-zone-row');
     head.append(artThumb('c'+id+':'+g.id,g.name,picUrl(pictureOf(g.name)),()=>clubManage(id,tab)),el('b',g.name),...arrows(!i,i===zones.length-1,step=>swap(zones,i,step)),ico('Modifier','edit',()=>head.replaceWith(nameForm(g.name,name=>act('group',{group:g.id,name})))),
       ico('Supprimer','remove',()=>g.rooms.length||zones.length<2?notify(w('fullGroup')):act('dropGroup',{group:g.id})));
     box.append(head,...g.rooms.map((r,n)=>roomRow(r,...arrows(!i&&!n,i===zones.length-1&&n===g.rooms.length-1,step=>{
       if(g.rooms[n+step])return swap(g.rooms,n,step);
       g.rooms.splice(n,1);const next=zones[i+step].rooms;step<0?next.push(r):next.unshift(r);return layout()
     }))));page.append(box)
   });
   if(voice.length){const box=el('div','','club-rows'),head=el('div','','club-row club-zone-row');head.append(el('b',t('Salons vocaux')));box.append(head,...voice.map((r,n)=>roomRow(r,...arrows(!n,n===voice.length-1,step=>swap(voice,n,step)))));page.append(box)}
   const first=page.firstChild,addGroup=nameForm('',name=>act('group',{name}));addGroup.hidden=true;
   first.replaceWith(roomTools([['plus',w('addRoom'),()=>page.replaceChildren(edit()),1],['box',w('addGroup'),()=>{addGroup.hidden=!addGroup.hidden;if(!addGroup.hidden)addGroup.querySelector('input').focus()}],['people',hiWords('title'),()=>page.replaceChildren(subPage(hiWords('title'),()=>clubManage(id,tab),welcomeForm(c.rooms.filter(r=>!r.cap&&!r.forum).map(r=>[r.id,r.name]),c.welcome,c.name,set=>act('welcome',set))))]]),addGroup,el('p',w('picHint'),'club-note'));
   const wanted=open&&c.rooms.find(r=>r.id===open);if(wanted)page.replaceChildren(edit(wanted))
 }
 if(tab==='roles'){
   const list=el('div','','club-rows');
   const edit=r=>{
     const f=el('form','','club-room-form'),line=el('div'),name=el('input'),go=el('button',t('Enregistrer'),'primary'),colours=el('div','','choices swatches'),rights=el('fieldset');let color=r?.color||clubTints[1];go.type='submit';
     name.required=true;name.maxLength=28;name.value=r?.name||'';name.placeholder=w('rolePlace');name.setAttribute('aria-label',w('name'));line.append(name,go);
     for(const x of clubTints){const b=button('',()=>{color=x;for(const o of colours.children)o.setAttribute('aria-pressed',String(o===b))});b.style.background=x;b.setAttribute('aria-label',w('colour')+' '+x);b.setAttribute('aria-pressed',String(x===color));colours.append(b)}
     rights.append(el('legend',w('rightsOf')));for(const [key,text] of [['moderate','moderate'],['rooms','rooms'],['look','look'],['invite','inviting'],['announce','announce']]){const l=check(w(text),!!r?.rights.includes(key));l.firstChild.value=key;rights.append(l)}
     f.append(line,colours,rights);f.onsubmit=e=>{e.preventDefault();return act('setRole',{role:r?.id,name:name.value.trim(),color,rights:[...rights.querySelectorAll('input:checked')].map(i=>i.value)})};return f
   };
   c.roles.forEach((r,i)=>{
     const row=el('div','','club-row'),dot=el('i','','role-dot'),move=step=>{const ids=c.roles.map(x=>x.id);[ids[i],ids[i+step]]=[ids[i+step],ids[i]];return act('orderRoles',{roles:ids})},up=ico(w('up'),'up',()=>move(-1)),down=ico(w('down'),'down',()=>move(1));
     up.disabled=!i;down.disabled=i===c.roles.length-1;dot.style.background=r.color;
     row.append(dot,el('b',r.name),el('small',plural(data.members.filter(m=>m.role===r.id).length)),up,down,ico('Modifier','edit',()=>row.replaceWith(edit(r))),ico('Supprimer','remove',ask(w('dropRole'),()=>act('dropRole',{role:r.id}))));list.append(row)
   });
   page.append(el('p',w('founderAll')),list,field(w('addRole'),edit()))
 }
 if(tab==='people'){
   const list=el('div','','club-rows'),order=['owner',...c.roles.map(r=>r.id),'member'];
   for(const m of data.members.sort((a,b)=>order.indexOf(a.role)-order.indexOf(b.role))){
     const row=el('div','','club-row'),his=c.roles.find(r=>r.id===m.role),title=m.role==='owner'?w('owner'):his?.name||'';row.append(avatar(m.name),el('b',m.name));
     const tool=(title,key,op)=>{const b=ico(w(title),key,ask(w(title)+' · '+m.name+' ?',()=>act(op,{uid:m.id})));if(op!=='transfer')b.classList.add('warn');return b};
     const other=m.id!==state.user.id&&m.role!=='owner';
     if(lead&&other){
       const pick=el('select');pick.setAttribute('aria-label',w('role')+' · '+m.name);pick.append(new Option(t('Member'),'member'),...c.roles.map(r=>new Option(r.name,r.id)));pick.value=m.role;pick.onchange=()=>act('role',{uid:m.id,role:pick.value});
       row.append(pick);if(myClub(id)?.role==='owner')row.append(tool('give','crown','transfer'))
     }else{const s=el('small',title);if(his)s.style.color=readable(his.color);row.append(s)}
     if(other&&c.can.includes('moderate')&&(lead||!his?.rights.length||state.user.role==='admin'))row.append(tool('kick','kick','kick'),tool('ban','ban','ban'));
     list.append(row)
   }
   page.append(list);
   if(data.bans?.length)page.append(field(w('banned'),...data.bans.map(m=>{const row=el('div','','club-row'),b=button('',()=>act('unban',{uid:m.id}));b.textContent=w('unban');row.append(el('b',m.name),b);return row})))
 }
 if(tab==='invites'){
   const change=button('',ask(w('newIdAsk'),()=>act('newCode')));change.textContent=w('newId');page.append(codeLines(c.code),change);
   if(lead&&!c.public){const l=check(w('anyInvite'),c.invites);l.firstChild.onchange=()=>act('edit',{invites:l.firstChild.checked});page.append(l)}
   page.append(limitedInvite(id,()=>clubManage(id,'invites')));
   const list=el('div','','club-rows');
   for(const i of data.list||[]){
     const row=el('div','','club-row');row.append(icon('link'),el('b',showCode(i.code)),el('small',[i.used+(i.most?' / '+i.most:'')+' '+w('used'),i.expires?w('until')+' '+new Date(i.expires).toLocaleString(locale,{dateStyle:'short',timeStyle:'short'}):'',i.name].filter(Boolean).join(' · ')),ico('Copier le lien','link',()=>copy(inviteLink(i.code))),ico('Supprimer','remove',()=>act('dropInvite',{code:i.code})));list.append(row)
   }
   if(data.list?.length)page.append(list)
 }
 if(tab==='bots')await clubBots(page,id);
 if(tab==='more'){
   const line=el('div','','photo-actions');
   if(tabs.length===1){page.append(clubCard(c));if(c.code)page.append(codeLines(c.code))}
   if(!lead){
     const leave=button('',ask(w('leave')+' ?',async()=>{await api('club',{op:'leave',id});$('modal').close();location.hash='explore'}),'danger'),flag=button('',()=>clubReport(c));leave.textContent=w('leave');flag.textContent=w('report');line.append(leave,flag);page.append(line)
   }
 }
 // Deleting is at the end of the first tab and of the last one.
 if(!c.brief&&(managed||lead&&ordinary())&&tab==='more'){const end=el('div','','club-end');if(myClub(id)?.role==='owner')end.append(el('p',w('ownerLeaves')));end.append(dropButton(c));page.append(end)}
 const change=(key,width,height)=>()=>picker(async file=>{let pic;try{pic=await shrink(file,width,height,key==='banner'&&(()=>true))}catch(e){return key==='icon'?badPic(2):badBig(e)}await act('edit',{[key]:pic.data})},key==='banner'),may=c.can.includes('look');
 centreShow(c.name,{rename:may&&!c.brief?name=>act('edit',{name}):null,tab,tabs,go:key=>clubManage(id,key),picture:clubPicture(c),face:clubIcon(c),line:plural(c.members)+(c.online?' · '+c.online+' '+w('online'):''),banner:may?change('banner',1200,420):null,logo:may?change('icon',256,256):null,clear:may&&c.banner?()=>act('edit',{banner:null}):null},page)
}
// --- Mods and tools ---------------------------------------------------------------------------------
// A member sends a ZIP, somebody of the staff looks at it, and only then does it appear for everybody.
const modWords={
 title:['Mods et outils','Mods and tools','Mods und Tools','Mods y herramientas','Mod e strumenti','Моды и инструменты'],
 text:['Les créations des membres. L’équipe vérifie chaque fichier avant de le publier.','Made by members. The team checks every file before it is published.','Von Mitgliedern gemacht. Das Team prüft jede Datei vor der Veröffentlichung.','Hechos por los miembros. El equipo revisa cada archivo antes de publicarlo.','Creati dai membri. Lo staff controlla ogni file prima di pubblicarlo.','Работы участников. Команда проверяет каждый файл перед публикацией.'],
 send:['Envoyer une création','Submit your work','Eigenes Werk einreichen','Enviar una creación','Invia una creazione','Отправить работу'],
 search:['Rechercher un mod','Search mods','Mod suchen','Buscar un mod','Cerca una mod','Найти мод'],
 public:['Publiés','Published','Veröffentlicht','Publicados','Pubblicati','Опубликованные'],mine:['Mes envois','My uploads','Meine Uploads','Mis envíos','I miei invii','Мои файлы'],toCheck:['À vérifier','To review','Zu prüfen','Por revisar','Da controllare','На проверку'],
 recent:['Les plus récents','Newest','Neueste','Más recientes','Più recenti','Новые'],top:['Les plus téléchargés','Most downloaded','Meist geladen','Más descargados','Più scaricati','Популярные'],all:['Tous','All','Alle','Todos','Tutti','Все'],
 waiting:['En attente','Pending','Ausstehend','Pendiente','In attesa','На проверке'],online:['Publié','Published','Veröffentlicht','Publicado','Pubblicato','Опубликован'],refused:['Refusé','Refused','Abgelehnt','Rechazado','Rifiutato','Отклонён'],
 waitText:['Un membre de l’équipe va le vérifier. Tu verras ici s’il est publié.','A team member will check it. You will see here when it is published.','Ein Teammitglied prüft es. Hier siehst du, wenn es veröffentlicht ist.','Alguien del equipo lo revisará. Aquí verás si se publica.','Qualcuno dello staff lo controllerà. Qui vedrai quando è pubblicato.','Кто-то из команды проверит файл. Здесь будет видно, когда он опубликован.'],
 none:['Rien ici pour l’instant.','Nothing here yet.','Hier ist noch nichts.','Aún no hay nada aquí.','Ancora niente qui.','Здесь пока пусто.'],
 type:['Type','Type','Art','Tipo','Tipo','Тип'],version:['Version','Version','Version','Versión','Versione','Версия'],by:['par','by','von','de','di','от'],downloads:['téléchargements','downloads','Downloads','descargas','download','загрузок'],
 aboutPlace:['À quoi ça sert, comment l’installer, et avec quelle version du jeu ça marche.','What it does, how to install it, and which game version it works with.','Was es macht, wie man es installiert und mit welcher Spielversion es läuft.','Qué hace, cómo se instala y con qué versión del juego funciona.','A cosa serve, come si installa e con quale versione del gioco funziona.','Что делает, как установить и с какой версией игры работает.'],
 file:['Fichier ZIP, .asi ou .dll, 250 Mo au maximum','ZIP, .asi or .dll file, 250 MB at most','ZIP-, .asi- oder .dll-Datei, höchstens 250 MB','Archivo ZIP, .asi o .dll, 250 MB como máximo','File ZIP, .asi o .dll, 250 MB al massimo','Файл ZIP, .asi или .dll, не больше 250 МБ'],choose:['Choisir le fichier','Choose the file','Datei wählen','Elegir el archivo','Scegli il file','Выбрать файл'],
 picture:['Image de présentation','Cover picture','Vorschaubild','Imagen de portada','Immagine di copertina','Обложка'],
 rights:['Je l’ai créé ou j’ai le droit de le partager. Il ne contient aucun fichier du jeu.','I made it or have the right to share it. It contains no game files.','Ich habe es erstellt oder darf es teilen. Es enthält keine Spieldateien.','Lo he creado o tengo derecho a compartirlo. No contiene archivos del juego.','L’ho creato o ho il diritto di condividerlo. Non contiene file del gioco.','Это моя работа, или у меня есть право ею делиться. Файлов игры внутри нет.'],
 go:['Envoyer pour vérification','Send for review','Zur Prüfung senden','Enviar a revisión','Invia per il controllo','Отправить на проверку'],sending:['Envoi','Sending','Wird gesendet','Enviando','Invio','Отправка'],
 sent:['C’est envoyé, en attente de vérification.','Sent, waiting for review.','Gesendet, wartet auf Prüfung.','Enviado, pendiente de revisión.','Inviato, in attesa di controllo.','Отправлено, ждёт проверки.'],
 saveHow:['Choisis ton dossier Content\\data\\7952987A\\saves, ou un ZIP de ce dossier. Ferme le jeu avant.','Choose your folder Content\\data\\7952987A\\saves, or a ZIP of it. Close the game first.','Wähle deinen Ordner Content\\data\\7952987A\\saves oder ein ZIP davon. Schließe vorher das Spiel.','Elige tu carpeta Content\\data\\7952987A\\saves, o un ZIP de ella. Cierra antes el juego.','Scegli la cartella Content\\data\\7952987A\\saves, o uno ZIP di quella cartella. Prima chiudi il gioco.','Выбери папку Content\\data\\7952987A\\saves или её ZIP. Сначала закрой игру.'],
 saveFolder:['Choisir mon dossier saves','Choose my saves folder','Meinen saves-Ordner wählen','Elegir mi carpeta saves','Scegli la mia cartella saves','Выбрать папку saves'],
 badSave:['Ce n’est pas une sauvegarde de VI-Engine, ou il y en a deux dans le ZIP.','This is not a VI-Engine save, or the ZIP holds two of them.','Das ist kein VI-Engine-Spielstand, oder das ZIP enthält zwei.','No es una partida de VI-Engine, o hay dos en el ZIP.','Non è un salvataggio di VI-Engine, oppure ce ne sono due nello ZIP.','Это не сохранение VI-Engine, или в ZIP их два.'],
 saveAsk:['Jouer avec « {0} » ? Ta sauvegarde est mise de côté, tu pourras la remettre en un clic. Les succès de cette partie ne comptent pas sur ton compte.','Play with “{0}”? Your own save is set aside and one click brings it back. Achievements from this game do not count on your account.','Mit „{0}“ spielen? Dein eigener Spielstand wird beiseitegelegt, ein Klick holt ihn zurück. Erfolge aus diesem Spielstand zählen nicht für dein Konto.','¿Jugar con «{0}»? Tu partida se guarda aparte y vuelve con un clic. Los logros de esta partida no cuentan en tu cuenta.','Giocare con «{0}»? Il tuo salvataggio viene messo da parte e torna con un clic. Gli obiettivi di questa partita non contano sul tuo account.','Играть с «{0}»? Твоё сохранение будет отложено и вернётся одним щелчком. Достижения этой игры не засчитываются твоему аккаунту.'],
 saveDone:['{0} est en place. Lance le mode Histoire. Ta sauvegarde t’attend dans « Dans mon jeu ».','{0} is in place. Start Story Mode. Your own save waits in “In my game”.','{0} ist bereit. Starte den Story-Modus. Dein eigener Spielstand wartet unter „In meinem Spiel“.','{0} está lista. Inicia el modo Historia. Tu partida te espera en «En mi juego».','{0} è pronto. Avvia la modalità Storia. Il tuo salvataggio ti aspetta in «Nel mio gioco».','{0} на месте. Запускай режим истории. Твоё сохранение ждёт в разделе «В моей игре».'],
 saveBack:['Remettre ma sauvegarde','Bring my save back','Meinen Spielstand zurückholen','Recuperar mi partida','Rimetti il mio salvataggio','Вернуть моё сохранение'],
 saveBackAsk:['Remettre ta sauvegarde ? La partie en cours est gardée dans le dossier saves-shared.','Bring your own save back? The current one is kept in the saves-shared folder.','Deinen eigenen Spielstand zurückholen? Der aktuelle bleibt im Ordner saves-shared.','¿Recuperar tu partida? La actual se guarda en la carpeta saves-shared.','Rimettere il tuo salvataggio? Quello attuale resta nella cartella saves-shared.','Вернуть своё сохранение? Текущее останется в папке saves-shared.'],
 saveNow:['Tu joues avec cette sauvegarde','You are playing with this save','Du spielst mit diesem Spielstand','Juegas con esta partida','Stai giocando con questo salvataggio','Ты играешь с этим сохранением'],
 closeGame:['Ferme le jeu, puis recommence.','Close the game, then try again.','Schließe das Spiel und versuch es noch einmal.','Cierra el juego y vuelve a intentarlo.','Chiudi il gioco e riprova.','Закрой игру и попробуй снова.'],
 useAppSave:['Avec l’application VIceLink ou le lanceur, cette sauvegarde se met en place en un clic.','With the VIceLink app or the launcher, this save is put in place in one click.','Mit der VIceLink-App oder dem Launcher ist dieser Spielstand mit einem Klick bereit.','Con la aplicación VIceLink o el launcher, esta partida se pone con un clic.','Con l’app VIceLink o il launcher, questo salvataggio si mette con un clic.','В приложении VIceLink или лаунчере это сохранение ставится одним щелчком.'],
 badFile:['Ce n’est pas un ZIP valide, ou il est protégé par un mot de passe.','Not a valid ZIP, or it is password-protected.','Kein gültiges ZIP oder passwortgeschützt.','No es un ZIP válido o tiene contraseña.','Non è uno ZIP valido o è protetto da password.','Это не ZIP или он защищён паролем.'],
 tooBig:['Fichier trop lourd : 250 Mo au maximum.','File too large: 250 MB at most.','Datei zu groß: höchstens 250 MB.','Archivo demasiado grande: 250 MB como máximo.','File troppo grande: 250 MB al massimo.','Файл слишком большой: не больше 250 МБ.'],
 tooMany:['Tu as déjà 3 envois en attente.','You already have 3 uploads pending.','Du hast schon 3 Uploads in Prüfung.','Ya tienes 3 envíos pendientes.','Hai già 3 invii in attesa.','У тебя уже 3 файла на проверке.'],
 inside:['Contenu : {0} fichiers','Contents: {0} files','Inhalt: {0} Dateien','Contenido: {0} archivos','Contenuto: {0} file','Внутри: {0} файлов'],risky:['Fichiers qui peuvent exécuter du code : {0}','Files that can run code: {0}','Dateien, die Code ausführen können: {0}','Archivos que pueden ejecutar código: {0}','File che possono eseguire codice: {0}','Файлы, которые могут запускать код: {0}'],
 checkHow:['Avant d’accepter : télécharge-le, vérifie son empreinte sur VirusTotal et essaie-le.','Before accepting: download it, check its hash on VirusTotal and try it.','Vor dem Annehmen: herunterladen, Prüfsumme bei VirusTotal prüfen und testen.','Antes de aceptar: descárgalo, comprueba su huella en VirusTotal y pruébalo.','Prima di accettare: scaricalo, controlla l’impronta su VirusTotal e provalo.','Перед одобрением скачай файл, проверь его хеш на VirusTotal и попробуй.'],
 accept:['Accepter et publier','Accept and publish','Annehmen und veröffentlichen','Aceptar y publicar','Accetta e pubblica','Одобрить и опубликовать'],refuse:['Refuser','Refuse','Ablehnen','Rechazar','Rifiuta','Отклонить'],why:['Pourquoi ? La personne verra ce texte.','Why? The person will see this text.','Warum? Die Person sieht diesen Text.','¿Por qué? La persona verá este texto.','Perché? La persona vedrà questo testo.','Почему? Автор увидит этот текст.'],
 update:['Nouvelle version','New version','Neue Version','Nueva versión','Nuova versione','Новая версия'],isUpdate:['Mise à jour d’un mod déjà publié','Update of a published mod','Update eines veröffentlichten Mods','Actualización de un mod publicado','Aggiornamento di una mod pubblicata','Обновление опубликованного мода'],
 inGame:['Dans mon jeu','In my game','In meinem Spiel','En mi juego','Nel mio gioco','В моей игре'],
 install:['Installer dans le jeu','Install in the game','Ins Spiel installieren','Instalar en el juego','Installa nel gioco','Установить в игру'],installing:['Installation','Installing','Installation','Instalando','Installazione','Установка'],
 turnOn:['Activer','Turn on','Aktivieren','Activar','Attiva','Включить'],turnOff:['Désactiver','Turn off','Deaktivieren','Desactivar','Disattiva','Выключить'],isOn:['Activé','On','Aktiv','Activado','Attiva','Включён'],isOff:['Désactivé','Off','Aus','Desactivado','Disattivata','Выключен'],
 upgrade:['Mettre à jour','Update','Aktualisieren','Actualizar','Aggiorna','Обновить'],folder:['Ouvrir le dossier des mods','Open the mods folder','Mod-Ordner öffnen','Abrir la carpeta de mods','Apri la cartella delle mod','Открыть папку модов'],byHand:['Ajouté à la main','Added by hand','Von Hand hinzugefügt','Añadido a mano','Aggiunta a mano','Добавлен вручную'],
 gameText:['Chaque mod a son dossier dans Content\\mods. En mode Histoire seulement, jamais en multijoueur.','Each mod has its folder in Content\\mods. Story Mode only, never in multiplayer.','Jeder Mod hat seinen Ordner in Content\\mods. Nur im Story-Modus, nie im Mehrspieler.','Cada mod tiene su carpeta en Content\\mods. Solo en el modo Historia, nunca en multijugador.','Ogni mod ha la sua cartella in Content\\mods. Solo in modalità Storia, mai in multigiocatore.','У каждого мода своя папка в Content\\mods. Только в режиме истории, не в мультиплеере.'],
 done:['{0} est installé et activé.','{0} is installed and on.','{0} ist installiert und aktiv.','{0} está instalado y activado.','{0} è installata e attiva.','{0} установлен и включён.'],
 nowLive:['Si le jeu tourne, il arrive dans quelques secondes.','If the game is running, it comes in a few seconds.','Wenn das Spiel läuft, kommt er in ein paar Sekunden.','Si el juego está abierto, llega en unos segundos.','Se il gioco è aperto, arriva in pochi secondi.','Если игра запущена, он появится через несколько секунд.'],nextStart:['Il sera là au prochain lancement du jeu.','It will be there the next time the game starts.','Er ist beim nächsten Spielstart da.','Estará en el próximo inicio del juego.','Ci sarà al prossimo avvio del gioco.','Он появится при следующем запуске игры.'],
 badNet:['Le téléchargement a échoué. Réessaie.','The download failed. Try again.','Der Download ist fehlgeschlagen. Versuch es noch einmal.','La descarga ha fallado. Inténtalo de nuevo.','Il download non è riuscito. Riprova.','Не удалось скачать. Попробуй ещё раз.'],
 badSum:['Le fichier reçu n’est pas celui que l’équipe a vérifié. Rien n’a été installé.','The file received is not the one the team checked. Nothing was installed.','Die Datei ist nicht die vom Team geprüfte. Nichts wurde installiert.','El archivo recibido no es el que revisó el equipo. No se ha instalado nada.','Il file ricevuto non è quello controllato dallo staff. Non è stato installato nulla.','Полученный файл не совпадает с проверенным командой. Ничего не установлено.'],
 badZip:['Ce ZIP ne peut pas être installé tout seul. Télécharge-le et lis ses instructions.','This ZIP cannot be installed by itself. Download it and read its instructions.','Dieses ZIP lässt sich nicht automatisch installieren. Lade es herunter und lies die Anleitung.','Este ZIP no se puede instalar solo. Descárgalo y lee sus instrucciones.','Questo ZIP non si installa da solo. Scaricalo e leggi le istruzioni.','Этот ZIP нельзя установить автоматически. Скачай его и прочитай инструкцию.'],
 badLib:['Un fichier .asi ou .dll de ce mod n’est pas fait pour le jeu (64 bits). Rien n’a été installé.','An .asi or .dll file of this mod is not made for the game (64-bit). Nothing was installed.','Eine .asi- oder .dll-Datei passt nicht zum Spiel (64 Bit). Nichts wurde installiert.','Un archivo .asi o .dll no es para el juego (64 bits). No se ha instalado nada.','Un file .asi o .dll non è adatto al gioco (64 bit). Non è stato installato nulla.','Файл .asi или .dll не подходит для игры (64 бита). Ничего не установлено.'],
 badVirus:['Ton antivirus a bloqué ce mod. Rien n’a été installé. Préviens l’équipe.','Your antivirus blocked this mod. Nothing was installed. Tell the team.','Dein Antivirenprogramm hat diesen Mod blockiert. Nichts wurde installiert. Sag dem Team Bescheid.','Tu antivirus ha bloqueado este mod. No se ha instalado nada. Avisa al equipo.','Il tuo antivirus ha bloccato questa mod. Non è stato installato nulla. Avvisa lo staff.','Антивирус заблокировал этот мод. Ничего не установлено. Сообщи команде.'],
 badGame:['Le jeu utilise ce mod. Ferme le jeu, puis recommence.','The game is using this mod. Close the game, then try again.','Das Spiel benutzt diesen Mod. Schließe das Spiel und versuch es noch einmal.','El juego está usando este mod. Ciérralo y vuelve a intentarlo.','Il gioco sta usando questa mod. Chiudilo e riprova.','Игра использует этот мод. Закрой её и попробуй снова.'],
 badEngine:['Ce mod demande la dernière version de VI-Engine. Mets le jeu à jour, puis recommence.','This mod needs the latest VI-Engine. Update the game, then try again.','Dieser Mod braucht das neueste VI-Engine. Aktualisiere das Spiel und versuch es noch einmal.','Este mod necesita la última versión de VI-Engine. Actualiza el juego y vuelve a intentarlo.','Questa mod richiede l’ultima versione di VI-Engine. Aggiorna il gioco e riprova.','Этому моду нужна последняя версия VI-Engine. Обнови игру и попробуй снова.'],
 badDisk:['Impossible d’écrire dans le dossier des mods.','Cannot write in the mods folder.','In den Mod-Ordner kann nicht geschrieben werden.','No se puede escribir en la carpeta de mods.','Impossibile scrivere nella cartella delle mod.','Не удаётся записать в папку модов.'],
 useApp:['Avec l’application VIceLink, ce mod s’installe dans le jeu en un clic.','With the VIceLink app, this mod installs in the game in one click.','Mit der VIceLink-App lässt sich dieser Mod mit einem Klick installieren.','Con la aplicación VIceLink, este mod se instala con un clic.','Con l’app VIceLink, questa mod si installa con un clic.','В приложении VIceLink этот мод ставится в игру одним щелчком.'],
 care:['Vérifié à la main par l’équipe, sans garantie : garde ton antivirus actif.','Checked by hand by the team, without guarantee: keep your antivirus on.','Vom Team von Hand geprüft, ohne Garantie: Lass dein Antivirenprogramm an.','Revisado a mano por el equipo, sin garantía: mantén el antivirus activo.','Controllato a mano dallo staff, senza garanzia: tieni attivo l’antivirus.','Проверено командой вручную, без гарантии: не отключай антивирус.']
};
const mw=(key,value)=>modWords[key][Object.keys(locales).indexOf(locale)].replace('{0}',value??'');
const modKinds={mod:['🎮',['Mod','Mod','Mod','Mod','Mod','Мод']],save:['💾',['Sauvegarde','Save','Spielstand','Partida guardada','Salvataggio','Сохранение']],map:['🗺️',['Map','Map','Map','Mapa','Mappa','Карта']],tool:['🔧',['Outil','Tool','Tool','Herramienta','Strumento','Инструмент']],server:['🖥️',['Ressource serveur','Server resource','Server-Ressource','Recurso de servidor','Risorsa server','Ресурс сервера']],other:['📦',['Autre','Other','Anderes','Otro','Altro','Другое']]};
const modKind=id=>modKinds[id][0]+' '+words(...modKinds[id][1]);
const sizeText=n=>n>=1048576?(n/1048576).toLocaleString(locale,{maximumFractionDigits:1})+' '+words('Mo','MB','MB','MB','MB','МБ'):Math.max(1,Math.round(n/1024)).toLocaleString(locale)+' '+words('Ko','KB','KB','KB','KB','КБ');
const modLook={show:'online',kind:'',q:'',sort:'new',from:0};let modSerial=0,modTimer;
const isStaff=()=>ordinary()&&!!state.moderate;
// Over the game (the launcher says INGAME): one bar for what friends need while they play. F6 sends a picture of the game (SHOT), which
// leaves only once a place is chosen. A lobby is a private community of its own: a channel to write and a voice room for 8.
const gw=k=>({general:words('Chat général','General chat','Allgemeiner Chat','Chat general','Chat generale','Общий чат'),friends:words('Amis','Friends','Freunde','Amigos','Amici','Друзья'),
 group:words('Groupe','Group','Gruppe','Grupo','Gruppo','Группа'),lobby:words('Lobby vocal','Voice lobby','Sprach-Lobby','Lobby de voz','Lobby vocale','Голосовое лобби'),make:words('Créer un lobby','Create a lobby','Lobby erstellen','Crear un lobby','Crea una lobby','Создать лобби'),
 mic:words('Couper / activer mon micro','Mute / unmute me','Mikro an / aus','Silenciar / activar mi micro','Attiva / disattiva microfono','Микрофон вкл. / выкл.'),quit:words('Quitter le vocal','Leave the call','Anruf verlassen','Salir de la llamada','Esci dalla chiamata','Выйти из звонка'),manage:words('Membres du lobby','Lobby members','Lobby-Mitglieder','Miembros del lobby','Membri della lobby','Участники лобби'),
 shot:words('Tes touches : lanceur, Paramètres, Clavier','Your keys: launcher, Settings, Keyboard','Deine Tasten: Launcher, Einstellungen, Tastatur','Tus teclas: launcher, Ajustes, Teclado','I tuoi tasti: launcher, Impostazioni, Tastiera','Твои клавиши: лаунчер, Настройки, Клавиатура'),share:words('Partager la capture','Share the picture','Bild teilen','Compartir la captura','Condividi l’immagine','Поделиться снимком'),
 name:words('Nom du lobby','Lobby name','Name der Lobby','Nombre del lobby','Nome della lobby','Название лобби'),who:words('Qui vient ?','Who is coming?','Wer kommt?','¿Quién viene?','Chi viene?','Кто придёт?'),
 none:words('Ajoute d’abord des amis, ou crée-le et partage son code.','Add friends first, or create it and share its code.','Füge erst Freunde hinzu, oder erstelle sie und teile den Code.','Añade amigos primero, o créalo y comparte su código.','Aggiungi prima degli amici, o creala e condividi il codice.','Сначала добавь друзей или создай лобби и поделись кодом.'),
 come:words('Rejoins mon lobby :','Join my lobby:','Komm in meine Lobby:','Únete a mi lobby:','Entra nella mia lobby:','Заходи в моё лобби:'),text:words('Ajouter un mot (facultatif)','Add a word (optional)','Text hinzufügen (optional)','Añadir un texto (opcional)','Aggiungi un testo (facoltativo)','Добавить текст (необязательно)'),
 sent:words('Capture partagée','Picture shared','Bild geteilt','Captura compartida','Immagine condivisa','Снимок отправлен'),only:words('Tout le monde la verra','Everyone will see it','Alle sehen es','Todos la verán','La vedranno tutti','Увидят все')}[k]);
const myLobbies=()=>(state.clubs||[]).filter(c=>c.brief),lobbyRoom=(c,voice)=>c.rooms.find(r=>!!r.cap===voice&&(voice||!r.lock))?.id;
// The lobby last opened, or the first one.

// The page itself has it all: no bar of its own over the game any more (31/12/2026, the user).
function gameBar(on){document.documentElement.classList.toggle('in-game',on);if(on)overGame('gta6')}
// The page has just opened over a game: the first time, the tab of the communities of that game (31/12/2026, the user). Then it stays where it was left.
let overLast=null;
function overGame(id){
 if(!state?.user||overLast===id)return;overLast=id;
 if(directoryGame!==id){directoryGame=id;keep('vl-directory-game',id);serverPick.app='';serversShown=30;modLook.show='online';modLook.kind='';modLook.from=0;$('explore').dataset.drawn=''}
 const at=tabs?tabs.findIndex(x=>x.h==='explore'):-1;
 if(!tabs||(tabs[tabOn]?.h==='explore'))changeDirectory(id);else if(at>=0)useTab(at);else if(tabs.length<maxTabs)openTab('explore');else drawBand()
}
const plainName=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const overExe=exe=>askBook().then(by=>{const name=plainName(exe==='gta6'?directoryGames.gta6:by.get(exe)||'');overGame(Object.keys(directoryGames).find(k=>plainName(directoryGames[k])===name)||'')});
const lw=k=>({title:words('Lobbies','Lobbies','Lobbys','Lobbies','Lobby','Лобби'),
 text:words('Un vocal et un chat, pour jouer ensemble tout de suite. Entre, et tu es en vocal.','One call and one chat, to play together right away. Come in and you are in the call.','Ein Gespräch und ein Chat, um sofort zusammen zu spielen. Du trittst ein und bist im Gespräch.','Una llamada y un chat, para jugar juntos enseguida. Entras y ya estás en la llamada.','Una chiamata e una chat, per giocare subito insieme. Entri e sei in chiamata.','Звонок и чат, чтобы сразу играть вместе. Заходишь — и ты в звонке.'),
 mine:words('Mes lobbies','My lobbies','Meine Lobbys','Mis lobbies','Le mie lobby','Мои лобби'),open:words('Ouverts en ce moment','Open right now','Gerade offen','Abiertos ahora','Aperte adesso','Открыты сейчас'),
 noMine:words('Tu n’as pas encore de lobby.','You have no lobby yet.','Du hast noch keine Lobby.','Aún no tienes ningún lobby.','Non hai ancora una lobby.','У тебя пока нет лобби.'),noOpen:words('Aucun lobby ouvert pour l’instant. Ouvre le tien à tes amis ou à tout le monde.','No open lobby right now. Open yours to your friends or to everyone.','Gerade keine offene Lobby. Öffne deine für Freunde oder alle.','No hay lobbies abiertos ahora. Abre el tuyo a tus amigos o a todos.','Nessuna lobby aperta adesso. Apri la tua agli amici o a tutti.','Сейчас нет открытых лобби. Открой своё друзьям или всем.'),
 who:words('Qui peut le voir et entrer ?','Who can see it and come in?','Wer darf sie sehen und eintreten?','¿Quién puede verlo y entrar?','Chi può vederla ed entrare?','Кто видит его и может войти?'),0:words('Sur invitation','By invitation','Auf Einladung','Con invitación','Su invito','По приглашению'),1:words('Mes amis','My friends','Meine Freunde','Mis amigos','I miei amici','Мои друзья'),2:words('Tout le monde','Everyone','Alle','Todos','Tutti','Все'),
 brief:words('Quitter le vocal ou fermer l’onglet te fait quitter le lobby. Quand il n’y a plus personne, il est supprimé.','Leaving the call or closing the tab leaves the lobby. Once nobody is in it, it is deleted.','Wer auflegt oder den Tab schließt, verlässt die Lobby. Ist niemand mehr da, wird sie gelöscht.','Salir de la llamada o cerrar la pestaña te saca del lobby. Cuando no queda nadie, se elimina.','Se esci dalla chiamata o chiudi la scheda, lasci la lobby. Quando non c’è più nessuno, viene eliminata.','Выход из звонка или закрытие вкладки — выход из лобби. Когда никого нет, оно удаляется.'),
 tab:words('Fermer cet onglet te fait quitter le lobby. Continuer ?','Closing this tab leaves the lobby. Go on?','Wenn du diesen Tab schließt, verlässt du die Lobby. Weiter?','Cerrar esta pestaña te saca del lobby. ¿Seguir?','Chiudendo questa scheda lasci la lobby. Continuare?','Закрытие вкладки — выход из лобби. Продолжить?'),out:words('Quitter le lobby','Leave the lobby','Lobby verlassen','Salir del lobby','Lascia la lobby','Выйти из лобби'),
 close:words('Fermer le lobby','Close the lobby','Lobby schließen','Cerrar el lobby','Chiudi la lobby','Закрыть лобби'),sure:words('Fermer ce lobby ? Ses messages sont effacés.','Close this lobby? Its messages are deleted.','Diese Lobby schließen? Ihre Nachrichten werden gelöscht.','¿Cerrar este lobby? Sus mensajes se borran.','Chiudere questa lobby? I messaggi vengono cancellati.','Закрыть это лобби? Его сообщения удалятся.'),
 talking:words('En vocal','In voice','Im Sprachraum','En voz','In vocale','В голосовом')}[k]);
// Who sees a lobby is its owner's choice: nothing of a lobby by invitation is shown to anybody else.
function lobbyDoors(now,change){
 const box=el('div','','choices');for(const k of [0,1,2]){const b=button('',async()=>{await change(k);for(const o of box.children)o.setAttribute('aria-pressed',String(o===b))});b.textContent=lw(k);b.setAttribute('aria-pressed',String(k===now));box.append(b)}return box
}
// --- Servers: VIceLink's own and the players', as the directory gives them (/api/servers). Join opens the launcher in multiplayer (vimp://join/), Story Mode installed or not.
const serverPort=30120;
const sw=k=>({title:words('Serveurs','Servers','Server','Servidores','Server','Серверы'),
 text:words('Choisis un serveur pour jouer à plusieurs.','Pick a multiplayer server.','Wähle einen Multiplayer-Server.','Elige un servidor multijugador.','Scegli un server multigiocatore.','Выбери сервер для сетевой игры.'),
 ours:words('Nos serveurs','Our servers','Unsere Server','Nuestros servidores','I nostri server','Наши серверы'),
 theirs:words('Serveurs des joueurs','Players’ servers','Server der Spieler','Servidores de los jugadores','Server dei giocatori','Серверы игроков'),
 none:words('Aucun serveur de joueur en ligne. Sois le premier.','No player server online. Be the first.','Kein Spieler-Server online. Sei der Erste.','Ningún servidor de jugadores en línea. Sé el primero.','Nessun server dei giocatori online. Sii il primo.','Серверов игроков пока нет. Стань первым.'),addText:words('Avec son adresse et son port.','With its address and its port.','Mit Adresse und Port.','Con su dirección y su puerto.','Con indirizzo e porta.','По адресу и порту.'),
 off:words('La liste des serveurs ne répond pas. Elle se recharge toute seule.','The server list does not answer. It reloads by itself.','Die Serverliste antwortet nicht. Sie lädt von selbst neu.','La lista de servidores no responde. Se recarga sola.','La lista dei server non risponde. Si ricarica da sola.','Список серверов не отвечает. Он обновится сам.'),
 make:words('Créer mon serveur','Create my server','Meinen Server erstellen','Crear mi servidor','Crea il mio server','Создать свой сервер'),
 direct:words('Connexion directe','Direct connect','Direkt verbinden','Conexión directa','Connessione diretta','Прямое подключение'),
 directText:words('Pour un serveur qui n’est pas dans la liste. Change le port seulement si le serveur n’utilise pas ','For a server that is not in the list. Change the port only if the server does not use ','Für einen Server, der nicht in der Liste steht. Ändere den Port nur, wenn der Server nicht diesen nutzt: ','Para un servidor que no está en la lista. Cambia el puerto solo si el servidor no usa ','Per un server che non è in lista. Cambia la porta solo se il server non usa ','Для сервера не из списка. Меняй порт, только если сервер не использует ')+serverPort+'.',
 badAddress:words('Adresse incorrecte : il faut quatre nombres séparés par des points, puis un port.','Wrong address: it needs four numbers separated by dots, then a port.','Falsche Adresse: vier Zahlen mit Punkten dazwischen, dann ein Port.','Dirección incorrecta: hacen falta cuatro números separados por puntos y un puerto.','Indirizzo errato: servono quattro numeri separati da punti e una porta.','Неверный адрес: нужны четыре числа через точку и порт.'),
 others:words('Autres projets','Other projects','Andere Projekte','Otros proyectos','Altri progetti','Другие проекты'),othersText:words('Un serveur VIceLink s’ouvre avec VI-Engine. Les autres s’ouvrent avec le logiciel de leur projet : le bouton « Installer » y mène.','A VIceLink server opens with VI-Engine. The others open with their own project’s program: the “Install” button leads to it.','Ein VIceLink-Server öffnet sich mit VI-Engine. Die anderen öffnen sich mit dem Programm ihres Projekts: „Installieren“ führt dorthin.','Un servidor VIceLink se abre con VI-Engine. Los demás se abren con el programa de su proyecto: el botón «Instalar» lleva a él.','Un server VIceLink si apre con VI-Engine. Gli altri si aprono con il programma del loro progetto: il pulsante «Installa» ci porta.','Сервер VIceLink открывается через VI-Engine. Остальные — программой своего проекта: к ней ведёт кнопка «Установить».'),
 all:words('Tous','All','Alle','Todos','Tutti','Все'),find:words('Chercher un serveur','Search servers','Server suchen','Buscar un servidor','Cerca un server','Искать сервер'),theirOpening:words('Le lanceur de ce projet s’ouvre… S’il ne vient pas, installe-le avec le bouton à côté.','This project’s launcher is opening… If it does not come, install it with the button beside.','Der Launcher dieses Projekts öffnet sich… Falls nicht, installiere ihn von dessen Website.','El launcher de este proyecto se está abriendo… Si no aparece, instálalo desde su sitio.','Il launcher di questo progetto si apre… Se non arriva, installalo dal suo sito.','Лаунчер этого проекта открывается… Если нет, установи его с сайта проекта.'),
 add:words('Ajouter un serveur','Add a server','Server hinzufügen','Añadir un servidor','Aggiungi un server','Добавить сервер'),
 app:words('Nom du portage','Port name','Name der Portierung','Nombre del port','Nome del port','Название порта'),
 appText:words('Un serveur d’un autre logiciel s’ouvre avec son propre lanceur : ici, on copie son adresse.','A server of another program opens with its own launcher: here you copy its address.','Ein Server eines anderen Programms öffnet sich mit dessen Launcher: Hier kopierst du die Adresse.','Un servidor de otro programa se abre con su propio launcher: aquí se copia su dirección.','Un server di un altro programma si apre con il suo launcher: qui si copia l’indirizzo.','Сервер другой программы открывается её лаунчером: здесь можно скопировать адрес.'),
 link:words('Page du logiciel (https)','Program’s page (https)','Seite des Programms (https)','Página del programa (https)','Pagina del programma (https)','Страница программы (https)'),
 site:words('Voir le site','Open the site','Website öffnen','Ver el sitio','Apri il sito','Открыть сайт'),
 getIt:words('Installer','Install','Installieren','Instalar','Installa','Установить'),theirList:words('Voir leurs serveurs','See their servers','Ihre Server ansehen','Ver sus servidores','Vedi i loro server','Смотреть их серверы'),ownPage:words('Sa liste de serveurs est sur son propre site.','Its server list is on its own site.','Die Serverliste steht auf der eigenen Website.','Su lista de servidores está en su propio sitio.','La lista dei server è sul suo sito.','Список серверов на сайте проекта.'),
 copy:words('Copier l’adresse','Copy the address','Adresse kopieren','Copiar la dirección','Copia l’indirizzo','Скопировать адрес'),copied:words('Adresse copiée.','Address copied.','Adresse kopiert.','Dirección copiada.','Indirizzo copiato.','Адрес скопирован.'),
 waits:words('En attente de l’équipe','Waiting for the team','Wartet auf das Team','Pendiente del equipo','In attesa del team','Ожидает проверки'),sent:words('Serveur envoyé. Il s’affichera quand l’équipe l’aura accepté.','Server sent. It will show once the team has accepted it.','Server gesendet. Er erscheint, sobald das Team ihn annimmt.','Servidor enviado. Aparecerá cuando el equipo lo acepte.','Server inviato. Apparirà quando il team lo accetterà.','Сервер отправлен. Он появится после одобрения командой.'),
 there:words('Ce serveur est déjà dans la liste, ou tu en as déjà 3.','This server is already in the list, or you already have 3.','Dieser Server steht schon in der Liste, oder du hast bereits 3.','Este servidor ya está en la lista, o ya tienes 3.','Questo server è già in lista, o ne hai già 3.','Сервер уже в списке, или у тебя их уже 3.'),
 full:words('Complet','Full','Voll','Completo','Pieno','Заполнен'),lock:words('Mot de passe demandé','Password needed','Passwort nötig','Pide contraseña','Richiede password','Нужен пароль'),
 opening:words('Le lanceur s’ouvre… S’il ne vient pas, installe VI-Engine sur vimp.fr.','The launcher is opening… If it does not come, install VI-Engine from vimp.fr.','Der Launcher öffnet sich… Falls nicht, installiere VI-Engine von vimp.fr.','El launcher se está abriendo… Si no aparece, instala VI-Engine desde vimp.fr.','Il launcher si apre… Se non arriva, installa VI-Engine da vimp.fr.','Лаунчер открывается… Если его нет, установи VI-Engine с vimp.fr.')}[k]);
function joinServer(address){notify(sw('opening'));location.href='vimp://join/'+address}
function viewPhoto(img){
 const dlg=el('dialog','','vl-lightbox'),pic=new Image(),exit=button('×',()=>dlg.close());
 exit.setAttribute('aria-label',t('Fermer'));pic.src=img.currentSrc||img.src;pic.alt=img.alt;
 dlg.append(pic,exit);dlg.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dlg.close()}};dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onclose=()=>dlg.remove();document.body.append(dlg);dlg.showModal()
}
function nativeHand({game,app}){return (game||'gta6')==='gta6' && /^(?:vice[\s-]*link|vi[\s-]*engine)?$/i.test((app||'').trim())}
function serverAdd(external=false){
 if(!state.user)return auth();
 if(!directoryGame||directoryGame==='gta6'){
   if(external!==true){
     const pane=el('div','','server-add');
     pane.append(el('b','VIceLink · Grand Theft Auto VI'),el('p',words('Ajoute ta clé dans server.cfg, mets public = 1 et démarre ton serveur. Il apparaît automatiquement après vérification de la clé.','Set your key and public = 1 in server.cfg, then start the server. It appears automatically once verified.','Schlüssel und public = 1 in server.cfg eintragen und Server starten. Nach Prüfung erscheint er automatisch.','Pon tu clave y public = 1 en server.cfg e inicia el servidor. Aparecerá al verificarse.','Inserisci la chiave e public = 1 in server.cfg e avvia il server. Comparirà dopo la verifica.','Укажи ключ и public = 1 в server.cfg и запусти сервер. После проверки он появится автоматически.')),
       button(t('Mes serveurs'),hosts,'primary'),button(words('Autre jeu ou portage','Other game or port','Anderes Spiel oder Port','Otro juego o port','Altro gioco o port','Другая игра или порт'),()=>serverAdd(true)));
     return show(sw('add'),pane)
   }
 }
 const f=el('form','','server-add'),input=(name,label,max,type='text')=>{const i=el('input'),l=el('label',label);i.name=name;i.type=type;i.maxLength=max;l.append(i);f.append(l);return i},team=isStaff();
 const game=gameSelect(directoryGame||'gta6');f.append(game);const name=input('name',t('Nom'),60),ip=input('ip','IP',15),port=input('port','Port',5,'number'),app=input('app',sw('app'),40);f.append(el('small',sw('appText')));const about=input('about',w('about'),200),link=team?input('link',sw('link'),200,'url'):null;
 const updateGame=()=>{app.required=game.value==='gta6';app.parentNode.hidden=app.parentNode.nextElementSibling.hidden=game.value!=='gta6';port.value=game.value==='gta6'?serverPort:''};game.onchange=updateGame;
 name.required=ip.required=port.required=true;name.minLength=3;ip.placeholder='0-255 . 0-255 . 0-255 . 0-255';port.min=1;port.max=65535;updateGame();const go=el('button',sw('add'),'primary');go.type='submit';f.append(go);
 f.onsubmit=async e=>{e.preventDefault();if(nativeHand({game:game.value,app:app.value}))return hosts();go.disabled=true;try{const r=await api('handserver',{op:'add',game:game.value,name:name.value,address:ip.value.trim()+':'+Number(port.value),app:app.value,about:about.value,...(link?{link:link.value.trim()}:{})});$('modal').close();if(!r.ok)notify(sw('sent'));serversPage()}catch(err){notify(err.status===409?sw('there'):err.status===400?sw('badAddress'):err.message)}finally{go.disabled=false}};
 show(sw('add'),f);name.focus()
}
// All the servers together (29/12/2026, the user): ours first, then everybody's, the fullest first; a search and one button a project.
let vimpRows=null,otherData={projects:[],servers:[]},serversShown=30;const serverPick={app:'',q:''};
// A project without any server to show has no place in the list (29/12/2026, the user).
async function otherServersList(serial){const r=await fetch('/api/other-servers');if(!r.ok)return;const got=await r.json();got.projects=got.projects.filter(p=>got.servers.some(s=>s.app===p.app));otherData=got;if(serverPick.app&&!['VIceLink','#ports','community'].includes(serverPick.app)&&!got.projects.some(p=>p.app===serverPick.app))serverPick.app='';await portsList().catch(()=>{});if(serial===playSerial)serversDraw()}
const noBanner=new Map();
// The software a server is played with, always written the same way: "Port : VI-Engine".
const portLabel=s=>s.game&&s.game!=='gta6'?directoryGames[s.game]:words('Port : ','Port: ','Port: ','Port: ','Port: ','Порт: ')+(s.app||'VI-Engine');
const serverKey=s=>(s.app||'')+'|'+(s.address||s.name);
let serverChosen='';
function serverDetails(s){
 const side=$('serverSide');if(!side)return;
 if(!s){side.replaceChildren(el('p',words('Clique sur un serveur pour voir ses détails.','Click a server to see its details.','Klick auf einen Server für Details.','Haz clic en un servidor para ver sus detalles.','Fai clic su un server per i dettagli.','Нажми на сервер, чтобы увидеть подробности.'),'club-empty'));return}
 const card=serverCard(s,true),facts=el('dl','','server-facts'),fact=(name,value,cls='')=>{if(value===undefined||value===null||value==='')return;const dd=el('dd','',cls);dd.append(value);facts.append(el('dt',name),dd)},yes=v=>v===true?words('Oui','Yes','Ja','Sí','Sì','Да'):v===false?words('Non','No','Nein','No','No','Нет'):'';
 if(Number.isInteger(s.players))fact(words('Joueurs','Players','Spieler','Jugadores','Giocatori','Игроки'),s.players+(s.maxPlayers?' / '+s.maxPlayers:''));
 if(typeof s.locked==='boolean')fact(words('Accès','Access','Zugang','Acceso','Accesso','Доступ'),s.locked?words('Mot de passe','Password','Passwort','Contraseña','Password','Пароль'):words('Ouvert à tous','Open to all','Offen für alle','Abierto a todos','Aperto a tutti','Открыт для всех'),s.locked?'locked':'open');
 fact(words('Mode','Mode','Modus','Modo','Modalità','Режим'),s.mode);
 fact(words('Adresse','Address','Adresse','Dirección','Indirizzo','Адрес'),s.address);
 fact(words('Pays','Country','Land','País','Paese','Страна'),/^[A-Z]{2}$/.test(s.country||'')?new Intl.DisplayNames([locale],{type:'region'}).of(s.country):'');
 if(Number.isFinite(s.relayPingMs))fact('Ping',s.relayPingMs+' ms');
 fact(words('Version','Version','Version','Versión','Versione','Версия'),s.version);
 fact(words('Passants et circulation','People and traffic','Passanten und Verkehr','Gente y tráfico','Passanti e traffico','Прохожие и движение'),yes(s.ambient));
 const foot=card.querySelector('.server-foot');foot.before(facts);
 if(s.resources?.length){const chips=el('div','','server-line');chips.append(...s.resources.slice(0,18).map(x=>el('span',x)));if(s.resources.length>18)chips.append(el('span','+ '+(s.resources.length-18)));foot.before(el('b',words('Ressources','Resources','Ressourcen','Recursos','Risorse','Ресурсы'),'server-sub'),chips)}
 if(s.locked)foot.before(el('p',s.other||s.app?words('Un mot de passe est demandé à l’entrée.','A password is asked at the door.','Beim Beitritt wird ein Passwort verlangt.','Se pide una contraseña al entrar.','All’ingresso serve una password.','При входе нужен пароль.'):words('Le lanceur te demandera le mot de passe.','The launcher will ask you for the password.','Der Launcher fragt nach dem Passwort.','El launcher te pedirá la contraseña.','Il launcher ti chiederà la password.','Лаунчер спросит пароль.'),'server-lock'));
 const close=button('×',()=>{serverChosen='';for(const x of document.querySelectorAll('.server-card.chosen'))x.classList.remove('chosen');side.classList.remove('up');serverDetails(null)},'server-close');close.setAttribute('aria-label',t('Fermer'));card.append(close);
 side.replaceChildren(el('h3',words('Serveur choisi','Chosen server','Gewählter Server','Servidor elegido','Server scelto','Выбранный сервер')),card)
}
function serverCard(s,whole=false){
 const box=el('article','','server-card'),head=el('div','','server-head'),name=el('b',s.name),line=el('div','','server-line'),foot=el('div','','server-foot'),full=s.maxPlayers>0&&s.players>=s.maxPlayers,copy=async()=>{await navigator.clipboard.writeText(s.address);notify(sw('copied'))};
 const out=(text,url,cls)=>{const a=link(text,url,cls);a.target='_blank';a.rel='noopener noreferrer nofollow';a.classList.add('server-site');return a};
 if(s.locked){const i=icon('lock');i.setAttribute('aria-label',sw('lock'));name.prepend(i);name.title=sw('lock')}
 head.append(name);if(Number.isInteger(s.players))head.append(el('span',s.players+(s.maxPlayers?' / '+s.maxPlayers:''),'server-count'));
 line.append(el('span',portLabel(s),'server-app'));if(s.ok===false)line.append(el('span',sw('waits'),'server-port'));
 if(s.country&&/^[A-Z]{2}$/.test(s.country))line.append(el('span',s.country));if(s.mode&&!whole)line.append(el('span',s.mode));if(Number.isFinite(s.relayPingMs)&&!whole)line.append(el('span',s.relayPingMs+' ms'));
 // Join on the left, the address to copy on its right. What is missing to join is offered on the ports' page.
 const join=async()=>{
   await askRunners();const there=runnerFor(s);
   if(!s.app){if(!there)return portsFor(s);joinServer(s.address)}
   else if(!s.join||runnerApp()&&runnersTold()&&!there)return portsFor(s);
   else{notify(sw('theirOpening'));location.href=s.join}
   // A browser does not know what is installed: nothing took its place in front, so nothing opened.
   if(!runnerApp())setTimeout(()=>{if(!document.hidden&&document.hasFocus())portsFor(s)},2600)
 };
 const go=button(full?sw('full'):w('join'),join,'primary');go.disabled=full;
 if(!s.other&&s.app){if(s.link)foot.append(out(sw('site'),s.link,'primary'))}else foot.append(go);
 if(s.address)foot.append(ico(sw('copy'),'copy',copy));
 if(!s.other){if(!s.app&&s.link)foot.append(out(sw('site'),s.link));
   if(s.id){if(s.ok===false&&isStaff())foot.append(ico(words('Accepter','Accept','Annehmen','Aceptar','Accetta','Принять'),'check',async()=>{await api('handserver',{op:'accept',id:s.id});serversPage()}));if(s.mine)foot.append(ico('Supprimer','remove',async()=>{if(!confirm(t('Confirmer ?')))return;await api('handserver',{op:'remove',id:s.id});serversPage()}))}
   else if(adminMode())foot.append(ico(s.official?words('Retirer de nos serveurs','Remove from our servers','Aus unseren Servern entfernen','Quitar de nuestros servidores','Togli dai nostri server','Убрать из наших серверов'):words('Mettre dans nos serveurs','Add to our servers','Zu unseren Servern hinzufügen','Añadir a nuestros servidores','Metti tra i nostri server','Добавить в наши серверы'),s.official?'cross':'crown',async()=>{await api('ownserver',{address:s.address,on:!s.official});serversPage()}))
 }
 const art=el('div','','server-art'),pic=new Image(),own=s.official?/pvp/i.test(s.name)?'/vl-street.jpeg':'/vl-coast.jpeg':picFile(coverPictures[[...(s.address||s.name)].reduce((n,c)=>n*31+c.charCodeAt(0)>>>0,7)%coverPictures.length]);pic.alt='';pic.loading='lazy';pic.src=own;art.append(pic);
 // The server's own banner over our drawing, once it is there.
 if((s.bannerUrl||s.app==='VI:MP')&&!(noBanner.get(s.address)>Date.now())){const real=new Image();real.alt='';real.loading='lazy';real.onerror=()=>{noBanner.set(s.address,Date.now()+1800000);real.remove()};real.src='/api/server-banner?address='+encodeURIComponent(s.address);art.append(real)}
 if(whole){art.onclick=()=>viewPhoto(art.querySelector('img:last-of-type'));art.style.cursor='zoom-in'}
 else{
   // A click anywhere but on its buttons shows the server on the right.
   box.tabIndex=0;box.classList.toggle('chosen',serverChosen===serverKey(s));
   const pick=()=>{serverChosen=serverKey(s);for(const x of box.parentNode.children)x.classList.toggle('chosen',x===box);serverDetails(s);$('serverSide')?.classList.add('up')};
   box.onclick=e=>{if(!e.target.closest('button,a'))pick()};box.onkeydown=e=>{if(e.key==='Enter'&&e.target===box)pick()}
 }
 if(s.official)art.append(el('span',words('Officiel','Official','Offiziell','Oficial','Ufficiale','Официальный'),'server-own'));
 box.append(art,head,line);if(s.description&&s.description!==s.name)box.append(el('p',s.description));box.append(foot);return box
}
// The programs that run the game (29/12/2026, the user): their last version, on the page of their author. The version taken here is remembered
// on this device: a newer one says "update".
let portRows=null;
const portsTaken=()=>{try{return JSON.parse(localStorage.getItem('vl-ports'))||{}}catch{return {}}};
const pw=k=>({page:words('Source','Source','Quelle','Fuente','Fonte','Источник'),name:words('Portages','Ports','Ports','Ports','Port','Порты'),text:words('Le logiciel qui fait tourner le jeu sur PC. Chacun est fait par son auteur : le bouton prend sa dernière version chez lui. Un .zip se décompresse, puis « Jouer » le retrouve.','The program that runs the game on a PC. Each one is made by its author: the button takes its last version from them. Unzip a .zip, then “Play” finds it.','Das Programm, das das Spiel auf dem PC ausführt. Jedes stammt von seinem Autor: Der Knopf öffnet dessen Seite mit der neuesten Version.','El programa que hace funcionar el juego en PC. Cada uno es de su autor: el botón abre su página, con su última versión.','Il programma che fa girare il gioco su PC. Ognuno è del suo autore: il pulsante apre la sua pagina, con l’ultima versione.','Программа, которая запускает игру на ПК. У каждой свой автор: кнопка открывает его страницу с последней версией.'),
 update:words('Mettre à jour','Update','Aktualisieren','Actualizar','Aggiorna','Обновить'),again:words('Retélécharger','Download again','Erneut laden','Descargar de nuevo','Scarica di nuovo','Скачать снова'),taken:words('Déjà téléchargé','Already downloaded','Schon geladen','Ya descargado','Già scaricato','Уже скачано'),fresh:words('Nouvelle version','New version','Neue Version','Nueva versión','Nuova versione','Новая версия'),
 off:words('La liste des portages ne répond pas. Réessaie dans un instant.','The list of ports does not answer. Try again in a moment.','Die Liste der Ports antwortet nicht. Versuch es gleich noch einmal.','La lista de ports no responde. Inténtalo en un momento.','La lista dei port non risponde. Riprova tra poco.','Список портов не отвечает. Попробуй чуть позже.')}[k]);
async function portsList(){if(!portRows){const r=await fetch('/api/ports');if(!r.ok)throw Error();const rows=await r.json();if(rows.length)portRows=rows}return portRows||[]}
function portGet(p,cls){
 const f=p.files?.[0],a=link('',f&&p.files.length===1?f.url:p.url,cls);a.target='_blank';a.rel='noopener noreferrer nofollow';a.classList.add('server-site');return a
}
function portCard(p){
 const box=el('article','','server-card small port-card'),head=el('div','','server-head'),line=el('div','','server-line'),foot=el('div','','server-foot'),had=portsTaken()[p.name],newer=!!had&&had!==p.version;
 head.append(el('b',p.name));line.append(el('span',p.version,'server-app'));if(p.date)line.append(el('span',new Date(p.date+'T12:00').toLocaleDateString(locale)));if(p.cards)line.append(el('span',p.cards));
 // The file itself when its author gives one for Windows; one button for each make of card when they differ.
 const taken=()=>{const all=portsTaken();all[p.name]=p.version;keep('vl-ports',JSON.stringify(all));setTimeout(()=>{if(box.isConnected)box.replaceWith(portCard(p))},300)},files=p.files||[];
 if(files.length>1)for(const f of files){const a=link(f.card,f.url,!had||newer?'primary':'');a.target='_blank';a.rel='noopener noreferrer nofollow';a.classList.add('server-site');a.title=f.name+' · '+sizeText(f.size);a.onclick=taken;foot.append(a)}
 else{const get=portGet(p,!had||newer?'primary':'');get.textContent=newer?pw('update'):had?pw('again'):t('Télécharger');if(files[0])get.title=files[0].name+' · '+sizeText(files[0].size);get.onclick=taken;foot.append(get)}
 if(files.length){const page=link(pw('page'),p.url);page.target='_blank';page.rel='noopener noreferrer nofollow';page.classList.add('server-site');foot.append(page)}
box.append(head,line);if(had)box.append(el('p',newer?pw('fresh')+' · '+had+' → '+p.version:pw('taken')));box.append(foot);return box
}
function portsDraw(grid){
 if(portRows)return grid.replaceChildren(el('p',pw('text'),'server-note wide'),...portRows.filter(p=>!p.multi).map(portCard));
 grid.replaceChildren(loading());portsList().catch(()=>[]).then(rows=>{if(!grid.isConnected||serverPick.app!=='#ports')return;rows.length?portsDraw(grid):grid.replaceChildren(el('p',pw('off'),'club-empty'))})
}
const serverPages=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting&&e.target.isConnected)){serverPages.disconnect();serversShown+=60;serversDraw()}},{rootMargin:'500px'});
function serversDraw(){
 const grid=$('serverList'),chips=$('serverApps');if(!grid||!chips)return;const q=serverPick.q.trim().toLowerCase(),apps=['','VIceLink','community'],nameOf=app=>app==='community'?words('Communauté','Community','Community','Comunidad','Comunità','Сообщество'):app||sw('all');
 if([...chips.children].map(b=>b.textContent).join()!==apps.map(nameOf).join())chips.replaceChildren(...apps.map(app=>{const b=button('',()=>{serverPick.app=app;serversShown=30;for(const o of chips.children)o.setAttribute('aria-pressed',String(o===b));serversDraw()});b.textContent=nameOf(app);if(app==='#ports')b.classList.add('ports-chip');b.setAttribute('aria-pressed',String(serverPick.app===app));return b}));
 if(serverPick.app==='#ports'){if(!grid.querySelector('.port-card'))portsDraw(grid);return}
 const list=[...(vimpRows||[]),...otherData.servers.map(s=>({...s,other:true}))].filter(s=>(!directoryGame||(s.game||'gta6')===directoryGame)&&(!serverPick.app||serverPick.app==='#ports'||(s.official?'VIceLink':s.other||s.app?'community':'VIceLink')===serverPick.app)&&(!q||(s.name+' '+(directoryGames[s.game||'gta6']||'')+' '+(s.description||'')+' '+(s.mode||'')+' '+(s.app||'VIceLink')).toLowerCase().includes(q)));
 list.sort((a,b)=>Number(!!b.official)-Number(!!a.official)||Number(!!(a.other||a.app))-Number(!!(b.other||b.app))||(b.players||0)-(a.players||0)||a.name.localeCompare(b.name,locale,{numeric:true}));
 const plus=button('',serverAdd,'lobby-new');plus.append(icon('plus'),el('b',sw('add')),el('small',directoryGame&&directoryGame!=='gta6'?sw('addText'):words('Automatique avec ta clé VIceLink','Automatic with your VIceLink key','Automatisch mit VIceLink-Schlüssel','Automático con tu clave VIceLink','Automatico con chiave VIceLink','Автоматически по ключу VIceLink')));
 let tile=plus;
 if(directoryGame==='gta6'){
   tile=el('div','','vl-server-tools');
   const manage=button('',hosts,'vl-host-manage');
   manage.append(icon('rack'),el('span',words('Gérer mes serveurs','Manage my servers','Meine Server verwalten','Gestionar mis servidores','Gestisci i miei server','Управление серверами')));
   tile.append(plus,manage)
 }
 const cards=list.slice(0,serversShown).map(s=>serverCard(s));if(!q)cards.unshift(tile);   // first, at the left (31/12/2026, the user)
 if(vimpRows===null&&(!serverPick.app||serverPick.app==='VIceLink'))cards.unshift(el('p',sw('off'),'server-note wide'));
 if(!cards.length)cards.push(el('p',t('Aucun résultat'),'club-empty'));if(list.length>serversShown){
   const tail=el('div','','vl-tail');cards.push(tail);
   serverPages.disconnect();serverPages.observe(tail)
 }
 grid.replaceChildren(...cards);
 const shown=list.find(s=>serverKey(s)===serverChosen);
 // Nothing chosen yet: the first one, on a wide window.
 if(shown||!serverChosen)serverDetails(shown||list[0]);if(!serverChosen&&list[0]&&innerWidth>1180){serverChosen=serverKey(list[0]);grid.querySelector('.server-card')?.classList.add('chosen')}
}
let playAgain,playSerial=0;
async function serversPage(){
 // No game chosen: no server of any (30/12/2026, the user).
 if(!directoryGame){location.hash='explore';return gameGallery()}
 const serial=++playSerial,page=$('explore');
 if(exploring!=='play'||page.dataset.drawn!=='play '+locale){
   openShelf('play');page.dataset.drawn='play '+locale;
   const hero=el('div','','club-hero'),said=el('div'),make=button('',hostGuidePanel,'primary'),body=el('div','','server-page server-grid'),filters=el('div','','club-filters'),find=el('label','','search'),seek=el('input'),apps=el('div','','choices'),form=el('form','','server-direct'),ip=el('input'),port=el('input'),go=el('button',w('join'),'primary');
   make.append(icon('plus'),el('span',sw('make')));const acts=el('div','','server-acts'),play=button('',()=>desktopApp.postMessage('RUNNER\tplay'));play.id='playNow';play.hidden=true;play.append(icon('pad'),el('span',rw('play')));acts.append(make,play);if(runnerApp())desktopApp.postMessage('RUNNERS');said.append(el('h1',sw('title')),el('p',sw('text')),acts);hero.append(said);body.id='serverList';body.append(loading());apps.id='serverApps';seek.type='search';seek.maxLength=40;seek.placeholder=sw('find');seek.setAttribute('aria-label',sw('find'));seek.value=serverPick.q;seek.oninput=()=>{serverPick.q=seek.value;serversShown=30;serversDraw()};find.append(icon('search'),seek);filters.append(find,apps);
   ip.name='ip';ip.placeholder='0-255 . 0-255 . 0-255 . 0-255';ip.maxLength=15;ip.required=true;ip.setAttribute('aria-label','IP');port.name='port';port.type='number';port.min=1;port.max=65535;port.required=true;port.value=serverPort;port.setAttribute('aria-label','Port');
   const box=(name,node)=>{const l=el('label');l.append(el('small',name),node);return l};go.type='submit';form.append(box('IP',ip),box('Port',port),go);
   form.onsubmit=e=>{e.preventDefault();const a=ip.value.trim(),p=Number(port.value);if(!/^\d{1,3}(?:\.\d{1,3}){3}$/.test(a)||a.split('.').some(n=>Number(n)>255||String(Number(n))!==n)||!Number.isInteger(p)||p<1||p>65535)return notify(sw('badAddress'));joinServer(a+':'+p)};
   const direct=el('section','','server-direct-box');direct.append(el('h2',sw('direct')),el('p',sw('directText')),form);if(!directoryGame||directoryGame==='gta6'){direct.querySelector('h2').textContent+=' · GTA VI';hero.append(direct)}
   else{said.querySelector('h1').textContent=directoryGames[directoryGame];said.querySelector('p').textContent=sw('addText');acts.replaceChildren(button(sw('add'),serverAdd,'primary'))}
   const split=el('div','','server-split'),side=el('aside');side.id='serverSide';split.append(body,side);page.replaceChildren(hero,filters,split);page.prepend(voiceBar)
 }
 otherServersList(serial).catch(()=>{});rooms();clearTimeout(playAgain);playAgain=setTimeout(()=>{if(exploring==='play'&&!document.hidden)serversPage().catch(()=>{})},30000);
 let list=null;const byHand=api('handservers').catch(()=>[]);try{const r=await fetch('/api/servers',{cache:'no-store'});if(r.ok)list=(await r.json()).servers}catch{}
 const hand=(await byHand).filter(h=>!nativeHand(h)&&!list?.some(s=>s.address===h.address&&(h.game||'gta6')==='gta6'));if(!list&&hand.length)list=[];
 if(serial!==playSerial||exploring!=='play'||!$('serverList'))return;
 vimpRows=Array.isArray(list)?[...list,...hand]:null;serversDraw()
}
let lobbySerial=0,lobbyAgain;
async function lobbiesPage(){
 const serial=++lobbySerial,page=$('explore');
 if(exploring!=='lobbies'||page.dataset.drawn!=='lobbies '+locale){
   openShelf('lobbies');page.dataset.drawn='lobbies '+locale;const hero=el('div','','club-hero'),said=el('div'),make=button('',lobbyForm,'primary'),body=el('div','','lobby-page');body.id='lobbyList';
   make.append(icon('plus'),el('span',gw('make')));said.append(el('h1',lw('title')),el('p',lw('text')),make);hero.append(said);body.append(loading());page.replaceChildren(hero,body);page.prepend(voiceBar)
 }
 rooms();const {mine,open}=await api('lobbies'),body=$('lobbyList');if(serial!==lobbySerial||exploring!=='lobbies'||!body)return;
 const card=c=>{
   const my=myClub(c.id),go=button('',()=>my?(location.hash=lobbyRoom(my,false)||lobbyRoom(my,true),lobbyVoice(c.id)):enterClub({id:c.id}),my?'club-open':'primary'),acts=[go];go.textContent=w(my?'open':'join');
   if(!my){const flag=ico(w('report'),'megaphone',()=>clubReport(c));acts.push(flag)}
   if(my?.role==='owner')acts.push(ico(lw('close'),'cross',async()=>{if(!confirm(lw('sure')))return;await api('club',{op:'delete',id:c.id,name:c.name});state=await api('state');clubData.delete(c.id);lobbiesPage()}));
   const box=clubCard(c,acts),in_=el('div','','lobby-in');box.classList.add('lobby-card');
   in_.append(el('small',c.owner));if(c.talking.length){in_.append(icon('volume'),...c.talking.map(n=>avatar(n)));in_.title=lw('talking')+' : '+c.talking.join(', ')}
   box.querySelector('.club-line').after(in_);if(my?.role==='owner'){const doors=el('div','','lobby-doors');doors.append(el('small',lw('who')),lobbyDoors(c.lobby,async lobby=>{await api('club',{op:'edit',id:c.id,lobby})}));in_.after(doors)}
   return box
 };
 // One list: mine first, then those I may enter, then the tile that makes one.
 const grid=el('div','','club-grid'),plus=button('',lobbyForm,'lobby-new');plus.append(icon('plus'),el('b',gw('make')),el('small',open.length?lw('brief'):lw('noOpen')));grid.append(...[...mine,...open].map(card),plus);body.replaceChildren(grid);
 clearTimeout(lobbyAgain);lobbyAgain=setTimeout(()=>{if(exploring==='lobbies'&&!document.hidden&&!$('modal').open)lobbiesPage().catch(()=>{})},20000)
}
function lobbyForm(){
 let seen=0;
 const page=el('form','','club-share'),name=el('input'),go=el('button',gw('make'),'primary'),list=el('div','','lobby-people'),picked=new Set();go.type='submit';
 name.maxLength=40;name.minLength=2;name.required=true;name.value='Lobby '+state.user.name;name.setAttribute('aria-label',gw('name'));
 const friends=(state.friends||[]).filter(f=>f.ok).sort((a,b)=>Number(isOnline(b.name))-Number(isOnline(a.name)));
 for(const f of friends){const b=button('',()=>{picked.has(f.id)?picked.delete(f.id):picked.add(f.id);b.setAttribute('aria-pressed',String(picked.has(f.id)))});b.setAttribute('aria-pressed','false');b.append(presenceFace(f.name),el('span',f.name));list.append(b)}
 page.append(el('b',gw('name')),name,el('b',gw('who')),friends.length?list:el('p',gw('none')),el('b',lw('who')),lobbyDoors(0,k=>{seen=k}),el('p',lw('brief'),'hint'),go);
 page.onsubmit=async e=>{
   e.preventDefault();go.disabled=true;
   try{
     const [text,news,talk,group,mod]=w('rooms3').split('|'),{id,room:target}=await api('club',{op:'create',name:name.value.trim(),about:'',kind:'play',color:clubTints[0],public:false,lobby:seen,brief:true,invites:true,rooms:[text,talk],group,mod});
     state=await api('state');keep('vl-lobby',id);const c=myClub(id);let told=0;
     // The invitation goes as a private message, encrypted like the others: only when this device holds the key.
     if(picked.size&&await keyState().catch(()=>'')==='ready')for(const peer of picked)try{const {key}=await api('dm?peer='+peer);await api('dm',{op:'send',peer,text:await sealMessage(gw('come')+' '+inviteLink(c.code),peer,key)});told++}catch{}
     $('modal').close();location.hash=target;route();lobbyVoice(id,true).catch(e=>notify(e.message));
     if(!told||told<picked.size)clubShare(c,true)
   }catch(err){notify(err.status===409?w('tooMany'):err.message)}finally{go.disabled=false}
 };
 show(gw('make'),page);name.select()
}
function shotPage(data){
 if(!state?.user||!data)return;
 const page=el('form','','shot-page'),view=new Image(),text=el('input'),go=el('button',gw('share'),'primary'),to=el('div','','lobby-people'),last=saved('vl-shot','');let target;go.type='submit';
 view.alt='';view.src=URL.createObjectURL(new Blob([raw(data)],{type:'image/jpeg'}));view.onload=()=>URL.revokeObjectURL(view.src);text.maxLength=300;text.placeholder=gw('text');text.setAttribute('aria-label',gw('text'));
 const places=[...myLobbies().map(c=>[lobbyRoom(c,false),c.name,()=>clubIcon(c)]),...(state.access.includes('general')?[['general',gw('general')+' · '+gw('only'),()=>icon('hash')]]:[]),...(state.clubs||[]).filter(c=>!c.brief).map(c=>[lobbyRoom(c,false),c.name,()=>clubIcon(c)])].filter(x=>x[0]);
 for(const [id,name,face] of places){const b=button('',()=>{target=id;for(const o of to.children)o.setAttribute('aria-pressed',String(o===b));go.disabled=false});b.append(face(),el('span',name));b.setAttribute('aria-pressed','false');to.append(b);if(id===last)b.click()}
 go.disabled=!target;page.append(view,to,text,go);
 page.onsubmit=async e=>{e.preventDefault();if(!target)return;go.disabled=true;try{celebrate((await api('post',{room:target,text:text.value,image:data,topic:null})).won);keep('vl-shot',JSON.stringify(target));$('modal').close();notify(gw('sent'));if(location.hash!=='#'+target)location.hash=target}catch(err){notify(err.message);go.disabled=false}};
 show(gw('share'),page);go.focus()
}
// --- The map of the game: ours, redrawn in simple shapes (vl-map.jpeg and its pieces). Everybody may leave notes on it.
// Position of the game -> point of the drawing: 862.9 + x/12, 888.4 - y/12 (1240 x 1640).
// The known places come from Menyoo DX12 (joeplenty, MIT licence).
Object.assign(paths,{map:'M9 4L3 6V20L9 18L15 20L21 18V4L15 6ZM9 4V18M15 6V20',flag:'M5 21V4H18L15 8.500L18 13H5',car:'M3 16V12L5 7H19L21 12V16ZM3 16V19H6V16M18 16V19H21V16M3 12H21',gun:'M3 7H21V11H12L10 13H8L6 19H3L5 11H3ZM12 11V13',home:'M3 11L12 4L21 11M5 10V20H19V10M10 20V14H14V20',eye2:'M2 12Q12 3 22 12Q12 21 2 12M15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',night:'M12 21V14M8 21H16M4 4H20L12 14Z',plane:'M12 3L14 10L21 14V16L14 14V19L16 21H8L10 19V14L3 16V14L10 10Z',boat:'M3 15H21L18 20H6ZM12 15V3L19 12H12',star:'M12 3L14.500 9L21 9.500L16 14L17.500 21L12 17L6.500 21L8 14L3 9.500L9.500 9Z',cash:'M3 6H21V18H3ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0M6 9V9.100M18 15V15.100',police:'M12 3L20 6V12Q20 18 12 21Q4 18 4 12V6Z',gym:'M3 9V15M6 7V17M18 7V17M21 9V15M6 12H18',meet:'M12 21Q5 14 5 9A7 7 0 0 1 19 9Q19 14 12 21M14.500 9a2.500 2.500 0 1 1-5 0a2.500 2.500 0 1 1 5 0',secret:'M9 9A3 3 0 1 1 12 12V14M12 18V18.100M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0'});
const mapKinds={place:['flag','#ff9ccb',['Lieu connu','Landmark','Bekannter Ort','Lugar conocido','Luogo noto','Известное место']],view:['eye2','#7be9ff',['Point de vue','Viewpoint','Aussicht','Mirador','Punto panoramico','Смотровая']],house:['home','#b9f27c',['Planque','Safehouse','Unterschlupf','Refugio','Rifugio','Укрытие']],night:['night','#d69bff',['Sortie','Nightlife','Nachtleben','Ocio','Vita notturna','Ночная жизнь']],plane:['plane','#ffffff',['Aérien','Airfield','Flugplatz','Aéreo','Aereo','Аэродром']],boat:['boat','#6fb7ff',['Mer et îles','Sea and islands','Meer und Inseln','Mar e islas','Mare e isole','Море и острова']],gun:['gun','#ff8a6b',['Armes','Weapons','Waffen','Armas','Armi','Оружие']],car:['car','#ffc04d',['Véhicule','Vehicle','Fahrzeug','Vehículo','Veicolo','Транспорт']],cash:['cash','#8ff0a4',['Argent','Money','Geld','Dinero','Soldi','Деньги']],police:['police','#8fa8ff',['Police','Police','Polizei','Policía','Polizia','Полиция']],gym:['gym','#e6c8a0',['Sport','Gym','Sport','Deporte','Sport','Спорт']],race:['gauge','#ff6f91',['Course','Race','Rennen','Carrera','Gara','Гонка']],secret:['secret','#fff07a',['Secret','Secret','Geheimnis','Secreto','Segreto','Секрет']],meet:['meet','#ff5fae',['Rendez-vous','Meeting point','Treffpunkt','Punto de encuentro','Ritrovo','Место встречи']]};
const spotKinds=['place','view','house','night','plane','boat','gun','car','cash','police','gym'],mapSpots='0|3rd Eye Psychic|-5609|6785~0|Ambrosia Raceway Park|-2979|4639~0|Aqua Stadium|597|-1857~0|Badger Data Center|-760|437~0|Boone Speedway|-3165|-3465~0|Capri Country Club|-7228|166~0|Cellerica Center (Meditation Room)|-1295|2700~0|Circles of Hell House|-6337|4373~0|Druthers State Bank|-1393|2803~0|Fleeca Bank|-942|-1102~0|Galina Opera House|-492|701~0|Gellhorn Drive-In|-6537|3976~0|Goliath Global|-4803|-308~0|Grassrivers Center|-2531|-4599~0|King Gator Adventure Golf|-3887|699~0|Leonida Hydroelectric Dam|-3405|5109~0|Mount Hailes Club|-1147|5338~0|North Vice Mall Food Court|-193|3995~0|Port Gellhorn Int’l Raceway|-6786|2331~0|Port VC Terminal|384|-388~0|Research Facility|-3957|-4101~0|Sahara Arena|-355|424~0|Sixth & Harper Shopping Mall|1565|217~0|St. Vitus Medical|1027|2079~0|Swampy Sal’s Safari|-3303|1403~0|Synthetics Lab|-1034|95~0|Underwater Research Facility|-8784|-6748~0|Vice City Hall|-972|-2166~0|Vice City Hospital|-1100|947~0|Vice City Oceanarium|132|-1599~0|Vice Civic Center|-915|90~0|Wildland Zoo|379|425~0|Yard Wrestling Ring|-2828|-3349~1|Acai Dreams Skybar|1969|-294~1|Anglin Courthouse Roof|-709|801~1|BAWSAQ Tower Rooftop|-744|-1014~1|Firewatch Tower (Mount Kalaga)|-4253|6547~1|Kalaga Cell Tower Peak|-5245|5572~1|Land of Plenty Ridge|-2433|6481~1|Limit Tower Rooftop|-901|-134~1|Lombank Tower Rooftop|-1136|-1449~1|Maven Tower Rooftop|-513|530~1|Mount Kalaga Ranger Station|-4747|5979~1|Redshaw’s Highland Overlook|-3153|6973~1|ShoreFront HQ Rooftop|-425|-497~1|Switchback Point Overlook|-2674|6287~1|Three Needles Overlook|-4761|5469~2|Banner Hotel & Spa|-735|-462~2|Big Day Motel|-2787|4520~2|Boardwalk Hotel|1916|575~2|Cecilia’s Mansion|-1417|3368~2|Grayson Motel|-4238|7338~2|Jason’s House|-2352|-5523~2|Kingfishers Stilt House|79|-3049~2|Manatee Motel|-3018|-4119~2|Pegassi Residences|-28|-941~2|Port Gellhorn Stash House|-6365|4329~2|Raul’s Houseboat|-785|-1985~2|San4San Stash House|-785|1704~2|Southside Trap House|-1721|-2163~2|Starlet Motel|-5339|3505~2|Sunlite Motel|1915|415~2|The High Life Hotel|1964|-270~2|Velvet Palm Motel|-1140|-972~2|Watson Bay Safehouse|-4583|-2946~3|Delights Cabaret (Strip Club)|-6361|3588~3|Doigt d’Or (Beach Club)|1942|1154~3|Jack of Hearts (Club)|-677|1232~3|Jacob’s Tavern|-1107|6478~3|Kingpin Bowling|-6415|3216~3|NINE1NINE (Nightclub)|-670|473~3|Shore Club|-386|1045~3|The Rusty Anchor|-2246|-5274~3|The Thirsty Wolf|-2023|3900~3|The Vault (Nightclub)|-785|489~3|Vice City Casino|-108|3137~4|Autograph Aviation|-2707|-56~4|Flying Whale|-6557|-439~4|H J Edwards Airport|-5918|-2384~4|Hangar Services Vice|-1929|-348~4|J. F. Seaplane Base|-1514|4477~4|VCIA Airfield Apron|-1628|-1281~4|VCIA Central Terminal|-2337|-763~4|Wild Hog Airfield|-7241|3421~5|Abismo Key State Park|-4805|-7303~5|Calypso Yacht|1287|-25~5|Gabriella (Offshore Ship)|-6501|-4390~5|Island Dreams|-2013|-5711~5|Jetsam Arielle (Cargo Ship)|559|-850~5|Key Lento Canoes & Kayaks|-2313|-5732~5|Lazaretto Cruise Ship|340|-290~5|Mula de Los Mares (Ship)|1122|-809~5|Otaria Superyacht|352|1682~5|Overkeel Boatyard|-1166|7614~5|Platypus IV (Northern Ship)|-720|6926~5|Swaffelaar (Deep Ocean Ship)|4705|-3719~6|Barrage Gun Supply|-6421|-6346~6|Biff’s Gun Supply|-3298|4247~6|Chuck’s Tackle & Shot|-2138|-5535~6|Gellhorn Outfitters|-6746|4041~6|Griffin Range|-2320|1240~6|Guns Aplenty!|-4834|-3372~6|Iron & Oak Firearms|-266|1847~6|Phil’s Ammu-Nation|-1790|-2474~6|Prestige Firearms|1673|1381~6|Rodgers Ranch|-5960|4544~6|Tactical Outlet Guns|-2015|2811~6|Tequesta Guns|-1176|-1200~7|Capri Classic|-6638|-149~7|Coastal Auto Care|-3093|-6608~7|Dirt Merchants|-6403|2788~7|Euroform Automotive|-1166|-135~7|Ledford Motorcycles|-5518|6948~7|Lowballers Customs|-2234|298~7|New Wave Customs|-2100|-5687~7|One Eyed Willie’s Paint Shop|-1850|5649~7|Rideout Customs|-864|964~7|Sky Garage (Penthouse)|-18|-900~7|Stockyard Speedshop|-250|1947~7|Two Wheel Fury Motorsports|-2074|-2098~7|Vice Auto Customs|-1621|412~7|Vice Vinyl|-401|1674~7|Wasteland Off-Road|-6306|4216~7|Whisler Motorsport|-6417|2586~7|Ziggy’s Auto Shop|-1010|1260~8|Andrews Antiques (Fence)|-6846|189~8|Brian’s Marina|-2519|-5888~8|Buddy’s Auto Scrap|-2502|607~8|Hoopla Construction (Fence)|1950|1745~8|Leonida Auto World|-2642|826~8|Slator Towing (Chop Shop)|-1436|-1347~8|Tropik Haze (Fence)|-1216|84~8|Waste Services (Vehicle Fence)|-2375|2515~8|Watkins Auto Parts|-6451|3273~8|Wyman’s Auto Salvage|-5982|-177~9|Dept. Of Corrections|-2775|-2902~9|Fire Station 9|-801|1746~9|Hamlet Police Dept.|-2645|-3518~9|Highway Patrol|-2529|7934~9|IAA Black Site|-5708|-1637~9|Leonida State Prison|-5212|1638~9|M. Station Radar Base|-4932|-2544~9|Maroon Key Air Force Station|-4473|-6928~9|Mile Zero Air Station|-7357|-6384~9|National Coast Guard|-7557|1985~9|Presidential Bunker|132|5294~9|Vice City Police Department|-1276|-1415~9|Vice-Dale Police Dept.|-794|804~10|Ajax Gym|1408|1776~10|Dynamix Fitness|-367|1511~10|Venus Fitness|1600|366~10|Zenith|-818|-567'.split('~').map((x,i)=>{const [k,title,px,py]=x.split('|');return {id:'s'+i,kind:spotKinds[k],title,x:Number(px),y:Number(py)}});
const mapAreas=[[800,930,'Vice City',2],[1012,800,'Vice Beach',1],[640,955,'Aéroport|Airport|Flughafen|Aeropuerto|Aeroporto|Аэропорт',0],[697,492,'Lac Leonida|Lake Leonida|Leonidasee|Lago Leonida|Lago Leonida|Озеро Леонида',0],[520,345,'Mount Kalaga',1],[262,555,'Port Gellhorn',1],[560,1215,'Grassrivers',1],[560,1395,'Leonida Keys',1],[612,600,'Ambrosia',0]];
const mapPoint=(x,y)=>[862.9+x/12,888.4-y/12],mapPlace=(px,py)=>[Math.round((px-862.9)*12),Math.round((888.4-py)*12)];
const pw_=k=>({title:words('Carte','Map','Karte','Mapa','Mappa','Карта'),text:words('Note un bon endroit pour les autres : clique sur « Ajouter », puis sur la carte.','Leave a good place for the others: click “Add”, then the map.','Zeig anderen einen guten Ort: Klick auf „Hinzufügen“, dann auf die Karte.','Marca un buen sitio para los demás: pulsa «Añadir» y luego el mapa.','Segna un bel posto per gli altri: clicca «Aggiungi», poi la mappa.','Отметь хорошее место: нажми «Добавить», затем на карту.'),
 add:words('Ajouter','Add','Hinzufügen','Añadir','Aggiungi','Добавить'),pick:words('Clique l’endroit sur la carte','Click the place on the map','Klick den Ort auf der Karte','Haz clic en el lugar del mapa','Clicca il punto sulla mappa','Нажми место на карте'),name:words('Nom','Name','Name','Nombre','Nome','Название'),note:words('Ta note : quoi, quand, comment y aller…','Your note: what, when, how to get there…','Deine Notiz: was, wann, wie kommt man hin…','Tu nota: qué, cuándo, cómo llegar…','La tua nota: cosa, quando, come arrivarci…','Заметка: что, когда, как добраться…'),
 mine:words('Notes des joueurs','Players’ notes','Notizen der Spieler','Notas de jugadores','Note dei giocatori','Заметки игроков'),known:words('Lieux connus','Known places','Bekannte Orte','Lugares conocidos','Luoghi noti','Известные места'),wait:words('En attente de validation','Waiting for approval','Wartet auf Freigabe','Pendiente de validación','In attesa di approvazione','Ждёт проверки'),sent:words('Ta note attend une validation : tu en as déjà 5 sur la carte.','Your note waits for approval: you already have 5 on the map.','Deine Notiz wartet auf Freigabe: Du hast schon 5 auf der Karte.','Tu nota espera validación: ya tienes 5 en el mapa.','La tua nota attende l’approvazione: ne hai già 5 sulla mappa.','Заметка ждёт проверки: у тебя уже 5 на карте.'),
 done:words('Ajouté sur la carte','Added to the map','Zur Karte hinzugefügt','Añadido al mapa','Aggiunto alla mappa','Добавлено на карту'),ok:words('Valider','Approve','Freigeben','Validar','Approva','Одобрить'),copy:words('Copier la position','Copy the position','Position kopieren','Copiar la posición','Copia la posizione','Копировать координаты'),link:words('Copier le lien','Copy the link','Link kopieren','Copiar el enlace','Copia il link','Копировать ссылку'),slow:words('Doucement : une note toutes les 20 secondes.','Slow down: one note every 20 seconds.','Langsam: eine Notiz alle 20 Sekunden.','Despacio: una nota cada 20 segundos.','Piano: una nota ogni 20 secondi.','Помедленнее: одна заметка в 20 секунд.')})[k];
let mapPins=[],mapOff=new Set(saved('vl-map-off',[])),mapView=null,mapAsked=0;
const mapStaff=()=>adminMode();
const mapVersion=5;
async function mapPage(goal=0){
 if(!hasGameMap()){location.hash='creations';return}
 if(directoryGame!=='gta6')goal=0;
 if(!goal&&directoryGame&&directoryGame!=='gta6'){modLook.kind='map';modLook.show='online';modLook.q='';return modsPage()}
 openShelf('map');const page=$('explore');page.dataset.drawn='map '+locale;
 const wrap=el('div','','map-page'),side=el('aside','','map-side'),box=el('div','','map-box'),sheet=el('div','','map-sheet'),img=new Image(),layer=el('div','','map-layer'),card=el('div','','map-card'),zoom=el('div','','map-zoom'),hint=el('div',pw_('pick'),'map-hint'),find=el('input'),list=el('div','','map-kinds'),results=el('div','','map-results');
 card.hidden=hint.hidden=true;img.src='/vl-map.jpeg?v='+mapVersion;img.alt='';img.draggable=false;sheet.append(img);if(!img.complete){const ring=loading();ring.classList.add('over');box.append(ring);img.onload=()=>ring.remove();img.onerror=()=>{ring.replaceChildren(el('b',words('La carte n’a pas pu charger.','The map could not load.','Die Karte konnte nicht geladen werden.','No se pudo cargar el mapa.','Impossibile caricare la mappa.','Не удалось загрузить карту.')))}}box.append(sheet,layer,hint,card,zoom);
 const v=mapView??={x:570,y:805,z:0};let adding=false,open=null,draft=null;
 const fit=()=>Math.min(box.clientWidth/1060,box.clientHeight/1470),least=()=>fit()*.85;
 // A pin keeps its size: only its place follows the drawing.
 // Closer, the fine pieces come over the whole map: only those in sight, once each.
 // Far away, or while the map moves, they are left alone: drawing them again at each step is what made it slow.
 const fine=new Map(),near=el('div','','map-fine');let settle=0;sheet.append(near);
 const sharpen=()=>{
   sheet.style.willChange='';const w2=box.clientWidth/2,h2=box.clientHeight/2;if(!w2)return;
   if(v.z*devicePixelRatio<1.9){near.hidden=true;return}near.hidden=false;
   const at=(px,py)=>[Math.floor(px/77.5),Math.floor(py/82)],[x0,y0]=at(v.x-w2/v.z,v.y-h2/v.z),[x1,y1]=at(v.x+w2/v.z,v.y+h2/v.z),seen=new Set();
   for(let x=Math.max(0,x0);x<=Math.min(15,x1);x++)for(let y=Math.max(0,y0);y<=Math.min(19,y1);y++){const key=x+'-'+y;seen.add(key);if(fine.has(key))continue;const p=new Image();fine.set(key,p);p.className='map-piece';p.alt='';p.draggable=false;p.decoding='async';p.style.left=x*77.5+'px';p.style.top=y*82+'px';p.onload=()=>p.classList.add('there');p.onerror=()=>{p.remove();fine.delete(key)};p.src='/vl-map-'+key+'.svg?v='+mapVersion;near.append(p)}
   for(const [key,p] of fine)if(!seen.has(key)){p.remove();fine.delete(key)}
 };
 const nodes=new Map(),draw=()=>{
   v.z=Math.max(least(),Math.min(16,v.z||fit()));const w2=box.clientWidth/2,h2=box.clientHeight/2;v.x=Math.max(0,Math.min(1240,v.x));v.y=Math.max(0,Math.min(1640,v.y));
   sheet.style.transform=`translate(${w2-v.x*v.z}px,${h2-v.y*v.z}px) scale(${v.z})`;layer.classList.toggle('far',v.z<fit()*1.8);sheet.style.willChange='transform';if(v.z*devicePixelRatio<1.9)near.hidden=true;clearTimeout(settle);settle=setTimeout(sharpen,110);
   for(const [n,p] of nodes){const x=w2+(p[0]-v.x)*v.z,y=h2+(p[1]-v.y)*v.z,out=x<-60||y<-60||x>w2*2+60||y>h2*2+60;n.style.display=out?'none':'';if(!out)n.style.transform=`translate(${x}px,${y}px)`}
 };
 const zoomAt=(f,cx=box.clientWidth/2,cy=box.clientHeight/2)=>{const was=v.z,dx=cx-box.clientWidth/2,dy=cy-box.clientHeight/2;v.z=Math.max(least(),Math.min(16,v.z*f));v.x+=dx/was-dx/v.z;v.y+=dy/was-dy/v.z;draw()};
 for(const [shape,f] of [['plus',1.5],['minus',1/1.5]]){const b=button(shape==='plus'?'+':'−',()=>zoomAt(f));b.setAttribute('aria-label',b.textContent);zoom.append(b)}
 box.addEventListener('wheel',e=>{if(card.contains(e.target))return;e.preventDefault();const r=box.getBoundingClientRect();zoomAt(Math.exp(-e.deltaY*.0016),e.clientX-r.left,e.clientY-r.top)},{passive:false});
 const fingers=new Map();let moved=0,apart=0;
 box.onpointerdown=e=>{if(card.contains(e.target)||zoom.contains(e.target)||e.button)return;fingers.set(e.pointerId,[e.clientX,e.clientY]);moved=0;apart=0};
 box.onpointermove=e=>{
   const p=fingers.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];moved+=Math.abs(dx)+Math.abs(dy);if(moved>5&&!box.hasPointerCapture(e.pointerId))box.setPointerCapture(e.pointerId);
   fingers.set(e.pointerId,[e.clientX,e.clientY]);
   if(fingers.size===2){const [a,b]=[...fingers.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),r=box.getBoundingClientRect();if(apart)zoomAt(d/apart,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top);apart=d;return}
   v.x-=dx/v.z;v.y-=dy/v.z;draw()
 };
 box.onpointercancel=e=>fingers.delete(e.pointerId);
 box.onpointerup=e=>{
   if(!fingers.delete(e.pointerId)||moved>5)return;const r=box.getBoundingClientRect(),px=v.x+(e.clientX-r.left-box.clientWidth/2)/v.z,py=v.y+(e.clientY-r.top-box.clientHeight/2)/v.z;
   if(adding){if(px<0||py<0||px>1240||py>1640)return;const [x,y]=mapPlace(px,py);form(x,y)}else if(!e.target.closest('.map-pin')){close()}
 };
 const close=()=>{card.hidden=true;open=null;draft?.remove();nodes.delete(draft);draft=null;layer.querySelector('.on')?.classList.remove('on')};
 const mode=on=>{adding=on;hint.hidden=!on;box.classList.toggle('adding',on);add.setAttribute('aria-pressed',String(on));if(on)close()};
 const pin=(kind,title,x,y,cls,go)=>{const [shape,colour]=mapKinds[kind]||mapKinds.place,b=button('',go,'map-pin '+cls);b.style.setProperty('--c',colour);b.title=title;b.append(icon(shape),el('span',title));nodes.set(b,mapPoint(x,y));return b};
 const back=()=>{const x=ico(words('Fermer','Close','Schließen','Cerrar','Chiudi','Закрыть'),'cross',close);x.classList.add('map-close');return x};
 function details(p,node){
   close();open=p.id;node?.classList.add('on');const [shape,colour,names]=mapKinds[p.kind],head=el('div','','map-head'),mark=el('i'),said=el('div'),acts=el('div','','map-acts'),known=String(p.id)[0]==='s';
   mark.style.setProperty('--c',colour);mark.append(icon(shape));said.append(el('b',p.title),el('small',words(...names)));head.append(mark,said,back());card.replaceChildren(head);
   if(p.note)card.append(el('p',p.note));if(!p.ok&&!known)card.append(el('p',pw_('wait'),'map-wait'));
   if(!known){const who=button('',()=>profile(p.name),'map-who');who.append(avatar(p.name,false),el('span',p.name),el('time',shortTime(p.ts)));card.append(who)}
   card.append(el('small','x '+p.x+' · y '+p.y,'map-xy'));
   if(!known&&!p.ok&&mapStaff())acts.append(button(pw_('ok'),()=>send({op:'ok',id:p.id}),'primary'));
   acts.append(ico(pw_('copy'),'copy',()=>copy(p.x+', '+p.y)));if(!known){acts.append(ico(pw_('link'),'link',()=>copy(location.origin+'/visocial#map/'+p.id)));
     if(state.user&&(p.uid===state.user.id||isStaff()))acts.append(ico(t('Supprimer'),'remove',()=>confirm(t('Supprimer')+' ?')&&send({op:'drop',id:p.id})));
     else if(state.user)acts.append(ico(w('report'),'megaphone',()=>confirm(w('report')+' ?')&&send({op:'report',id:p.id}).then(()=>notify(words('Merci, l’équipe va regarder.','Thanks, the team will look.','Danke, das Team schaut es sich an.','Gracias, el equipo lo revisará.','Grazie, il team controllerà.','Спасибо, команда проверит.')))))}
   card.append(acts);card.hidden=false
 }
 function form(x,y){
   mode(false);let kind=saved('vl-map-kind','place');const f=el('form','','map-form'),head=el('div','','map-head'),said=el('div'),name=el('input'),note=el('textarea'),kinds=el('div','','map-pick'),go=el('button',pw_('add'),'primary');
   const mark=()=>{draft?.remove();nodes.delete(draft);draft=pin(kind,'',x,y,'on draft',()=>{});layer.append(draft);draw()};
   said.append(el('b',pw_('add')),el('small','x '+x+' · y '+y));head.append(said,back());name.required=true;name.minLength=2;name.maxLength=40;name.placeholder=pw_('name');name.setAttribute('aria-label',pw_('name'));note.maxLength=300;note.rows=3;note.placeholder=pw_('note');note.setAttribute('aria-label',pw_('note'));go.type='submit';
   for(const [k,[shape,colour,names]] of Object.entries(mapKinds)){const b=button('',()=>{kind=k;keep('vl-map-kind',JSON.stringify(k));for(const o of kinds.children)o.setAttribute('aria-pressed',String(o===b));mark()});b.style.setProperty('--c',colour);b.title=words(...names);b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(k===kind));b.append(icon(shape));kinds.append(b)}
   f.append(head,name,kinds,note,go);f.onsubmit=async e=>{e.preventDefault();go.disabled=true;try{const done=await api('map',{op:'add',x,y,kind,title:name.value.trim(),note:note.value.trim()});close();notify(pw_(done.ok?'done':'sent'));await read()}catch(err){notify(err.status===429?pw_('slow'):err.message)}finally{go.disabled=false}};
   close();card.replaceChildren(f);card.hidden=false;mark();name.focus()
 }
 const send=async body=>{await api('map',body);close();await read()};
 const paintPins=()=>{
   nodes.clear();layer.replaceChildren();
   for(const [x,y,name,big] of mapAreas){const parts=name.split('|'),n=el('span',parts.length>1?words(...parts):name,'map-area'+(big?' big'+big:''));nodes.set(n,[x,y]);layer.append(n)}
   if(!mapOff.has('known'))for(const p of mapSpots)if(!mapOff.has(p.kind)){const n=pin(p.kind,p.title,p.x,p.y,'known',()=>details(p,n));layer.append(n)}
   if(!mapOff.has('mine'))for(const p of mapPins)if(!mapOff.has(p.kind)){const n=pin(p.kind,p.title,p.x,p.y,p.ok?'':'wait',()=>details(p,n));layer.append(n)}
   if(draft)layer.append(draft);draw()
 };
 const toggle=key=>{mapOff.has(key)?mapOff.delete(key):mapOff.add(key);keep('vl-map-off',JSON.stringify([...mapOff]));kindsList();paintPins()};
 const kindsList=()=>{list.replaceChildren(...['mine','known'].map(k=>{const b=button('',()=>toggle(k),'wide');b.append(icon(k==='mine'?'people':'flag'),el('span',pw_(k)),el('small',String(k==='mine'?mapPins.length:mapSpots.length)));b.setAttribute('aria-pressed',String(!mapOff.has(k)));return b}),...Object.entries(mapKinds).map(([k,[shape,colour,names]])=>{const b=button('',()=>toggle(k));b.style.setProperty('--c',colour);b.append(icon(shape),el('span',words(...names)));b.setAttribute('aria-pressed',String(!mapOff.has(k)));return b}))};
 const show_=p=>{for(const k of [p.kind,String(p.id)[0]==='s'?'known':'mine'])if(mapOff.has(k))toggle(k);const [x,y]=mapPoint(p.x,p.y);v.x=x;v.y=y;v.z=Math.max(v.z,fit()*3.4);paintPins();details(p,[...nodes.keys()].find(n=>n.title===p.title))};
 const search=()=>{const q=find.value.trim().toLowerCase(),found=q?[...mapPins,...mapSpots].filter(p=>(p.title+' '+(p.note||'')+' '+(p.name||'')).toLowerCase().includes(q)).slice(0,12):mapStaff()?mapPins.filter(p=>!p.ok):[];
   results.replaceChildren(...(!q&&found.length?[el('b',pw_('wait')+' · '+found.length)]:[]),...found.map(p=>{const [shape,colour]=mapKinds[p.kind],b=button('',()=>show_(p));b.style.setProperty('--c',colour);b.append(icon(shape),el('span',p.title),el('small',p.name||''));return b}))};
 async function read(){const asked=++mapAsked,ring=nodes.size?null:loading();if(ring){ring.classList.add('over');box.append(ring)}let got;try{got=await api('map')}finally{ring?.remove()}if(asked!==mapAsked||exploring!=='map'||!box.isConnected)return;mapPins=got.filter(p=>mapKinds[p.kind]);kindsList();search();paintPins()}
 const add=button('',()=>state.user?mode(!adding):auth(true),'primary');add.append(icon('plus'),el('span',pw_('add')));find.type='search';find.placeholder=words('Chercher un lieu','Find a place','Ort suchen','Buscar un lugar','Cerca un luogo','Найти место');find.setAttribute('aria-label',find.placeholder);find.oninput=search;
 side.append(el('h1',pw_('title')),el('p',pw_('text')),add,find,results,list);wrap.append(side,box);page.replaceChildren(wrap);page.prepend(voiceBar);rooms();
 page.mapAgain=()=>card.querySelector('form')?0:read().catch(()=>{});page.mapEscape=()=>{if(adding)mode(false);else close()};
 new ResizeObserver(()=>{if(box.isConnected)draw()}).observe(box);kindsList();paintPins();await read();
 if(goal){const p=mapPins.find(x=>x.id===goal);if(p)show_(p)}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&exploring==='map'&&!$('modal').open)$('explore').mapEscape?.()});
// The members' clips: a room of threads (visocial.mjs) shown as a wall of films. Its comments open as any thread.
const cw=k=>({title:words('Clips','Clips','Clips','Clips','Clip','Клипы'),text:words('Tes meilleurs moments, filmés par toi. Une vidéo de 5 minutes au plus. Les fichiers lourds sont compressés sur ton PC avant l’envoi. Quand la place manque, les plus anciens clips sans réaction partent en premier.','Your best moments, filmed by you. One video of 5 minutes at most. Heavy files are compressed on your PC before they are sent. When room runs out, the oldest clips without a reaction go first.','Deine besten Momente, von dir gefilmt. Ein Video bis 5 Minuten. Große Dateien werden vor dem Senden auf deinem PC komprimiert. Wenn der Platz knapp wird, gehen die ältesten Clips ohne Reaktion zuerst.','Tus mejores momentos, grabados por ti. Un vídeo de 5 minutos como máximo. Los archivos pesados se comprimen en tu PC antes de enviarlos. Si falta espacio, los clips más antiguos sin reacciones se van primero.','I tuoi momenti migliori, ripresi da te. Un video di 5 minuti al massimo. I file pesanti vengono compressi sul tuo PC prima dell’invio. Quando manca spazio, le clip più vecchie senza reazioni vanno via per prime.','Твои лучшие моменты, снятые тобой. Одно видео до 5 минут. Тяжёлые файлы сжимаются на твоём ПК перед отправкой. Когда место заканчивается, первыми уходят самые старые клипы без реакций.'),
 add:words('Partager un clip','Share a clip','Clip teilen','Compartir un clip','Condividi una clip','Поделиться клипом'),name:words('Titre','Title','Titel','Título','Titolo','Название'),about:words('Un mot sur ce clip (facultatif)','A word about this clip (optional)','Ein Wort zum Clip (optional)','Unas palabras sobre el clip (opcional)','Due parole sulla clip (facoltativo)','Пара слов о клипе (необязательно)'),
 file:words('Choisir la vidéo','Choose the video','Video wählen','Elegir el vídeo','Scegli il video','Выбрать видео'),none:words('Aucun clip pour l’instant. Partage le premier.','No clip yet. Share the first one.','Noch kein Clip. Teile den ersten.','Aún no hay clips. Comparte el primero.','Ancora nessuna clip. Condividi la prima.','Клипов пока нет. Поделись первым.'),
 comments:words('Commentaires','Comments','Kommentare','Comentarios','Commenti','Комментарии'),first:words('Écris le premier commentaire.','Write the first comment.','Schreib den ersten Kommentar.','Escribe el primer comentario.','Scrivi il primo commento.','Напиши первый комментарий.'),write:words('Ajouter un commentaire','Add a comment','Kommentar hinzufügen','Añadir un comentario','Aggiungi un commento','Добавить комментарий'),gone:words('Ce clip a été supprimé.','This clip was deleted.','Dieser Clip wurde gelöscht.','Este clip se ha eliminado.','Questa clip è stata eliminata.','Этот клип удалён.'),
 full:words('Le site n’a plus assez de place pour de nouveaux clips. Réessaie plus tard.','The site has no room left for new clips. Try again later.','Die Seite hat keinen Platz mehr für neue Clips. Versuch es später.','El sitio no tiene más espacio para clips nuevos. Inténtalo más tarde.','Il sito non ha più spazio per nuove clip. Riprova più tardi.','На сайте не осталось места для новых клипов. Попробуй позже.'),
 press:words('Compression : laisse cette page ouverte','Compressing: keep this page open','Wird komprimiert: Lass diese Seite offen','Comprimiendo: deja esta página abierta','Compressione: lascia aperta questa pagina','Сжатие: не закрывай эту страницу'),
 recent:words('Récents','Recent','Neu','Recientes','Recenti','Новые'),liked:words('Les plus aimés','Most liked','Beliebteste','Más queridos','Più amati','Самые любимые'),bad:words('Il faut une vidéo MP4 ou WebM de 5 minutes au plus, que ce PC sait lire.','It must be an MP4 or WebM video of 5 minutes at most that this PC can play.','Es muss ein MP4- oder WebM-Video bis 5 Minuten sein, das dieser PC abspielen kann.','Debe ser un vídeo MP4 o WebM de 5 minutos como máximo que este PC pueda reproducir.','Deve essere un video MP4 o WebM di 5 minuti al massimo che questo PC sa riprodurre.','Нужно видео MP4 или WebM до 5 минут, которое воспроизводится на этом ПК.'),
 day:words('Tu as envoyé beaucoup de clips : réessaie demain, ou supprime d’anciens clips.','You sent many clips: try again tomorrow, or delete old ones.','Du hast viele Clips gesendet: Versuch es morgen wieder oder lösche alte.','Has enviado muchos clips: prueba mañana o borra los antiguos.','Hai inviato molte clip: riprova domani o elimina le vecchie.','Ты отправил много клипов: попробуй завтра или удали старые.')}[k]);
let clipSort='recent';
function clipsPage(){
 openShelf('clips');clipOpen=0;const page=$('explore'),hero=el('div','','club-hero'),said=el('div'),grid=el('div','','clip-grid'),sort=el('div','','choices');
 page.dataset.drawn='clips '+locale;said.append(el('h1',cw('title')),el('p',cw('text')));
 const b=button('',()=>state.user?clipForm():auth(true),'primary');b.append(icon('plus'),el('span',cw('add')));said.append(b);hero.append(said);
 for(const k of ['recent','liked']){const o=button(cw(k),()=>{clipSort=k;clipsPage()});o.setAttribute('aria-pressed',String(clipSort===k));sort.append(o)}
 const bar=el('div','','club-filters');bar.append(sort);grid.append(loading());page.replaceChildren(hero,bar,grid);page.prepend(voiceBar);rooms();
 return api('messages?room=clips&limit=120').then(list=>{
   if(exploring!=='clips'||!grid.isConnected)return;
   const likes=m=>m.reactions.reduce((n,r)=>n+r.n,0);list=list.filter(m=>m.image==='video').sort((a,b)=>clipSort==='liked'&&likes(b)-likes(a)||b.id-a.id);
   grid.replaceChildren(...list.map(clipCard));if(!list.length)grid.append(el('p',cw('none'),'club-empty'))
 })
}
function clipCard(m){
 const card=button('',()=>location.hash='clips/'+m.id,'clip-card'),view=el('span','','clip-shot'),v=filmNode(mediaBase+'image?id='+m.id+'#t=0.1'),text=el('span','','clip-text'),who=el('span','','clip-who'),line=el('span','','clip-line');
 v.preload='none';nearClip.observe(v);const play=el('span','','clip-play');play.append(icon('film'));view.append(v,play);
 who.append(avatar(m.name,false),el('span',m.name),el('time',shortTime(m.ts)));
 for(const {emoji,n} of m.reactions.slice(0,4)){const s=el('span');s.append(smileNode(emoji),' '+n);line.append(s)}const talk=el('span');talk.append(icon('chatOn'),el('span',String(m.replies||0)));line.append(talk);
 text.append(el('b',m.title),who,line);card.dataset.tab='clips/'+m.id;card.append(view,text);return card
}
// One clip: its film, what people think of it and their comments. Nobody writes on the wall itself.
let clipOpen=0;
async function clipPage(id){
 openShelf('clips');clipOpen=id;const page=$('explore');page.dataset.drawn='clip '+id+' '+locale;page.replaceChildren(loading());page.prepend(voiceBar);rooms();
 const list=await api('messages?room=clips&topic='+id),head=list.find(m=>m.id===id);if(exploring!=='clips'||clipOpen!==id)return;
 if(!head){page.replaceChildren(el('p',cw('gone'),'club-empty'));return}
 const back=button('',()=>location.hash='clips','clip-back'),left=el('div','','clip-main'),right=el('aside','','clip-talk'),v=filmNode(mediaBase+'image?id='+id,true),who=button('',()=>profile(head.name),'clip-who'),marks=el('div','','reactions'),line=el('div','','clip-line'),said=el('div','','clip-said'),count=el('h2');
 back.append(icon('back'),el('span',cw('title')));who.append(avatar(head.name,false),el('b',head.name),el('time',shortTime(head.ts)));paintReactions(marks,head,'clips');line.append(marks);
 const mine=m=>state.user&&(state.user.id===m.uid||isStaff()),drop=(m,then)=>ico('Supprimer','remove',async()=>{if(!confirm(t('Supprimer')+' ?'))return;await api('remove',{room:'clips',id:m.id});then()});
 if(mine(head))line.append(drop(head,()=>location.hash='clips'));
 left.append(v,el('h1',head.title));if(head.body){const p=el('p');rich(p,head.body);left.append(p)}left.append(who,line);
 const draw=rows=>{
   const talk=rows.filter(m=>m.id!==id).sort((a,b)=>a.id-b.id);count.textContent=cw('comments')+' · '+talk.length;
   said.replaceChildren(...talk.map(m=>{const row=el('div','','clip-comment'),box=el('div'),by=button('',()=>profile(m.name),'clip-who'),p=el('p');by.append(el('b',m.name),el('time',shortTime(m.ts)));rich(p,m.body);box.append(by,p);row.append(avatar(m.name),box);if(mine(m))row.append(drop(m,again));return row}));
   if(!talk.length)said.append(el('p',cw('first'),'club-empty'));said.scrollTop=said.scrollHeight
 };
 const again=page.clipAgain=async()=>{const rows=await api('messages?room=clips&topic='+id);if(clipOpen===id&&said.isConnected)draw(rows)};
 draw(list);right.append(count,said);
 if(state.user&&!state.locked.includes('clips')){
   const form=el('form','','clip-write'),field=el('textarea'),go=el('button',t('Envoyer'),'primary');go.type='submit';field.maxLength=1800;field.rows=2;field.required=true;field.placeholder=cw('write');field.setAttribute('aria-label',cw('write'));
   field.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit()}};
   form.onsubmit=async e=>{e.preventDefault();const text=field.value.trim();if(!text||go.disabled)return;go.disabled=true;try{celebrate((await api('post',{room:'clips',text:sendSmiles(text),topic:id})).won);field.value='';await again()}catch(err){notify(err.message)}finally{go.disabled=false;field.focus()}};
   form.append(field,go);right.append(form)
 }else if(!state.user){const b=button(t('Connexion'),()=>auth(),'primary');right.append(b)}
 const wrap=el('div','','clip-page');wrap.append(left,right);page.replaceChildren(back,wrap);page.prepend(voiceBar)
}
// A clip loads its first picture when it comes near the screen.
const nearClip=new IntersectionObserver(list=>{for(const {target,isIntersecting:on} of list)if(on&&target.preload==='none'){target.preload='metadata';nearClip.unobserve(target)}},{rootMargin:'300px'});
// A heavy film is made again here before it leaves: 1080p or 720p, about 45 MB at most. It is played once, in real time and without
// a sound: while the page is hidden nothing is drawn, so it waits.
async function lighter(file,going,told){
 const v=el('video'),url=URL.createObjectURL(file),most=62914560;v.playsInline=true;v.preload='auto';v.src=url;let sound,draw=0,timer;
 try{
   await new Promise((ok,no)=>{v.onloadeddata=ok;v.onerror=()=>no(Error('film'))});
   const time=v.duration;if(!(time>0)||!isFinite(time)){if(file.size<=most)return file;throw Error('film')}
   if(time>301)throw Error('film');
   if(file.size<=20971520||file.size<=31457280&&file.size*8/time<6e6)return file;
   const kind=['video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4;codecs=avc1.4d0028,mp4a.40.2','video/webm;codecs=vp9,opus','video/webm'].find(k=>window.MediaRecorder?.isTypeSupported(k));
   if(!kind||!v.requestVideoFrameCallback){if(file.size<=most)return file;throw Error('film')}
   const bits=Math.min(6e6,Math.floor(45*8388608/time)),size=Math.min(1,(bits>=4e6?1920:1280)/Math.max(v.videoWidth,v.videoHeight)),c=el('canvas'),even=n=>Math.max(2,Math.round(n*size/2)*2);
   c.width=even(v.videoWidth);c.height=even(v.videoHeight);const pen=c.getContext('2d',{alpha:false});
   const stream=c.captureStream(30);sound=new AudioContext();await sound.resume();
   const out=sound.createMediaStreamDestination();sound.createMediaElementSource(v).connect(out);stream.addTrack(out.stream.getAudioTracks()[0]);
   const rec=new MediaRecorder(stream,{mimeType:kind,videoBitsPerSecond:bits,audioBitsPerSecond:128000}),parts=[];rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
   const paint=()=>{pen.drawImage(v,0,0,c.width,c.height);draw=v.requestVideoFrameCallback(paint)};pen.drawImage(v,0,0,c.width,c.height);draw=v.requestVideoFrameCallback(paint);
   const wait=()=>{if(document.hidden){v.pause();if(rec.state==='recording')rec.pause()}else{if(rec.state==='paused')rec.resume();v.play().catch(()=>{})}};
   document.addEventListener('visibilitychange',wait);
   try{
     await new Promise((ok,no)=>{
       rec.onerror=()=>no(Error('film'));v.onerror=()=>no(Error('film'));rec.onstop=ok;v.onended=()=>rec.stop();
       timer=setInterval(()=>{if(!going())return no(Error('stopped'));told(Math.min(99,Math.floor(v.currentTime/time*100)))},250);
       rec.start(1000);v.play().catch(no)
     })
   }finally{document.removeEventListener('visibilitychange',wait);if(rec.state!=='inactive')rec.stop()}
   const mp4=kind.startsWith('video/mp4'),made=await filmLength(new Blob(parts),time,mp4);
   if(made.size>=file.size&&file.size<=most)return file;
   return new File([made],mp4?'clip.mp4':'clip.webm',{type:mp4?'video/mp4':'video/webm'})
 }finally{clearInterval(timer);if(draw)v.cancelVideoFrameCallback?.(draw);v.pause();sound?.close();v.removeAttribute('src');v.load();URL.revokeObjectURL(url)}
}
// A recorded film does not know its own length: written in its first part, so that the player's bar works.
async function filmLength(blob,time,mp4){
 const head=new Uint8Array(await blob.slice(0,65536).arrayBuffer()),d=new DataView(head.buffer);
 if(mp4){
   const kind=p=>String.fromCharCode(...head.subarray(p+4,p+8));let scale=1000;
   const put=(p,at0,at1,units)=>{const v1=head[p+8];if(v1)d.setBigUint64(p+at1,BigInt(Math.round(time*units)));else d.setUint32(p+at0,Math.round(time*units))};
   const walk=(from,to)=>{for(let p=from;p+8<=to;){const n=d.getUint32(p),k=kind(p);if(n<8||p+n>to)return;
     if(k==='mvhd'){scale=d.getUint32(p+(head[p+8]?28:20));put(p,24,32,scale)}else if(k==='tkhd')put(p,28,36,scale);else if(k==='mdhd')put(p,24,32,d.getUint32(p+(head[p+8]?28:20)));else if(k==='mehd')put(p,12,12,scale);
     else if(['moov','trak','mdia','mvex'].includes(k))walk(p+8,p+n);p+=n}};
   walk(0,head.length);return new Blob([head,blob.slice(65536)],{type:'video/mp4'})
 }
 // WebM: Info (15 49 A9 66), one size byte or eight; Duration (44 89) goes at its end.
 for(let p=0;p<Math.min(head.length-12,4096);p++)if(d.getUint32(p)===0x1549A966){
   const first=head[p+4],wide=first===1?8:first&0x80?1:0;if(!wide)break;
   let n=0;for(let i=0;i<wide;i++)n=n*256+(i?head[p+4+i]:wide===1?first&0x7f:0);
   const start=p+4+wide,end=start+n;if(end>head.length)break;
   for(let q=start;q<end-1;q++)if(head[q]===0x44&&head[q+1]===0x89)return blob;
   const size=new Uint8Array(8),z=new DataView(size.buffer);z.setUint32(0,0x01000000);z.setUint32(4,n+11);
   const len=new Uint8Array(11),y=new DataView(len.buffer);y.setUint16(0,0x4489);y.setUint8(2,0x88);y.setFloat64(3,time*1000);
   return new Blob([head.subarray(0,p+4),size,head.subarray(start,end),len,blob.slice(end)],{type:'video/webm'})
 }
 return blob
}
function clipForm(){
 const page=el('form','','club-share clip-form'),name=el('input'),about=el('textarea'),pick=button('',()=>{const f=el('input');f.type='file';f.accept='video/mp4,video/webm,.mp4,.webm';f.onchange=()=>take(f.files[0]);f.click()}),view=el('div','','clip-view'),go=el('button',cw('add'),'primary');let file,url,busy=false;
 pick.append(icon('film'),el('span',cw('file')));go.type='submit';go.disabled=true;name.maxLength=90;name.required=true;name.setAttribute('aria-label',cw('name'));about.maxLength=600;about.rows=2;about.placeholder=cw('about');about.setAttribute('aria-label',cw('about'));
 const take=f=>{if(!f||busy)return;if(!/\.(mp4|webm|m4v)$/i.test(f.name)||f.size>4294967296)return notify(cw('bad'));file=f;if(url)URL.revokeObjectURL(url);view.replaceChildren(filmNode(url=URL.createObjectURL(f),true));if(!name.value)name.value=f.name.replace(/\.\w+$/,'').slice(0,90);go.disabled=false};
 page.ondragover=e=>e.preventDefault();page.ondrop=e=>{e.preventDefault();take(e.dataTransfer.files[0])};
 page.append(pick,view,el('b',cw('name')),name,about,go);
 page.onsubmit=async e=>{
   e.preventDefault();if(!file||busy)return;busy=true;go.disabled=pick.disabled=true;
   try{const small=await lighter(file,()=>page.isConnected,x=>go.textContent=cw('press')+' · '+x+' %'),image=await sendBig(small,()=>page.isConnected,x=>go.textContent=x,true);celebrate((await api('post',{room:'clips',title:name.value.trim(),text:about.value.trim(),image,topic:null})).won);URL.revokeObjectURL(url);$('modal').close();if(exploring==='clips')clipsPage();else location.hash='clips'}
   catch(err){if(err.message!=='stopped')notify(err.status===507?cw('full'):err.status===429||err.status===409?cw('day'):err.status===413||err.status===415||['film','format'].includes(err.message)?cw('bad'):err.message)}
   finally{busy=false;go.disabled=pick.disabled=false;go.textContent=cw('add')}
 };
 show(cw('add'),page)
}
// The mods in the game on this PC. Only the Windows app and the launcher can touch them (src/common/mods.inc): the page asks,
// they check the file again, put it in Content\\mods\\<name> and say what is there. An older one never answers: no button.
const modHost=window.chrome?.webview,modGame={there:false,live:false,saves:false,list:[],getting:null,percent:0,serves:false,asks:false};let modWaits=null;
const folderWords={ask:()=>words('VI-Engine n’est pas sur ce PC. Choisis le dossier « mods » du logiciel qui lance ton jeu : VIceLink y mettra ce mod.','VI-Engine is not on this PC. Choose the “mods” folder of the program that runs your game: VIceLink will put this mod there.','VI-Engine ist nicht auf diesem PC. Wähle den Ordner „mods“ des Programms, das dein Spiel startet: VIceLink legt den Mod dort ab.','VI-Engine no está en este PC. Elige la carpeta «mods» del programa que abre tu juego: VIceLink pondrá ahí este mod.','VI-Engine non è su questo PC. Scegli la cartella «mods» del programma che avvia il gioco: VIceLink metterà lì questa mod.','VI-Engine нет на этом ПК. Выбери папку «mods» программы, которая запускает игру: VIceLink положит мод туда.'),
 change:()=>words('Changer le dossier mods','Change the mods folder','Mods-Ordner ändern','Cambiar la carpeta mods','Cambia la cartella mods','Сменить папку mods')};
const serverWords={go:()=>words('Installer dans mon serveur','Install in my server','In meinen Server installieren','Instalar en mi servidor','Installa nel mio server','Установить на мой сервер'),where:()=>words('Choisir un autre serveur','Choose another server','Anderen Server wählen','Elegir otro servidor','Scegli un altro server','Выбрать другой сервер'),
 done:x=>words('Installé dans resources : '+x+'. Redémarre le serveur, ou tape « ensure '+x.split(', ')[0]+' » dans sa console.','Installed in resources: '+x+'. Restart the server, or type “ensure '+x.split(', ')[0]+'” in its console.','In resources installiert: '+x+'. Starte den Server neu oder gib „ensure '+x.split(', ')[0]+'“ in seine Konsole ein.','Instalado en resources: '+x+'. Reinicia el servidor o escribe «ensure '+x.split(', ')[0]+'» en su consola.','Installato in resources: '+x+'. Riavvia il server o scrivi «ensure '+x.split(', ')[0]+'» nella sua console.','Установлено в resources: '+x+'. Перезапусти сервер или введи «ensure '+x.split(', ')[0]+'» в его консоли.'),
 help:()=>words('L’application VIceLink le met toute seule dans resources et ajoute sa ligne « ensure » à server.cfg (une copie est gardée). Tu peux aussi le télécharger.','The VIceLink app puts it in resources by itself and adds its “ensure” line to server.cfg (a copy is kept). You can also download it.','Die VIceLink-App legt es selbst in resources ab und ergänzt die „ensure“-Zeile in server.cfg (eine Kopie bleibt). Du kannst es auch herunterladen.','La app de VIceLink lo pone sola en resources y añade su línea «ensure» a server.cfg (se guarda una copia). También puedes descargarlo.','L’app VIceLink lo mette da sola in resources e aggiunge la riga «ensure» a server.cfg (ne resta una copia). Puoi anche scaricarlo.','Приложение VIceLink само положит его в resources и добавит строку «ensure» в server.cfg (копия сохраняется). Можно и просто скачать.'),
 noserver:()=>words('Ce dossier n’est pas celui d’un serveur VIceLink : il faut celui de « Launch Server.exe ».','This is not a VIceLink server’s folder: choose the one with “Launch Server.exe”.','Das ist kein VIceLink-Serverordner: Wähle den mit „Launch Server.exe“.','Esta carpeta no es de un servidor VIceLink: elige la de «Launch Server.exe».','Questa cartella non è di un server VIceLink: scegli quella con «Launch Server.exe».','Это не папка сервера VIceLink: нужна та, где «Launch Server.exe».'),
 noscript:()=>words('Ce fichier ne contient pas de ressource de serveur (fxmanifest.lua).','This file holds no server resource (fxmanifest.lua).','Diese Datei enthält keine Server-Ressource (fxmanifest.lua).','Este archivo no contiene un recurso de servidor (fxmanifest.lua).','Questo file non contiene una risorsa server (fxmanifest.lua).','В файле нет ресурса сервера (fxmanifest.lua).'),
 taken:()=>words('Une ressource du même nom est déjà dans ton serveur, installée à la main : elle n’a pas été touchée.','A resource with the same name is already in your server, put there by hand: it was left as it is.','Eine gleichnamige Ressource liegt schon von Hand im Server: Sie blieb unverändert.','Ya hay un recurso con ese nombre puesto a mano en tu servidor: no se ha tocado.','C’è già una risorsa con lo stesso nome messa a mano nel server: non è stata toccata.','На сервере уже есть ресурс с таким именем, добавленный вручную: он не изменён.')};
const modBad={net:'badNet',sum:'badSum',zip:'badZip',none:'badZip',library:'badLib',virus:'badVirus',game:'badGame',engine:'badEngine',disk:'badDisk',save:'badSave',twice:'badDisk',gone:'badDisk'};
const modHere=m=>modGame.list.find(x=>x.id===String(m.id));
const modRedraw=()=>{for(const n of document.querySelectorAll('[data-mod]'))n.modDraw?.();if(exploring==='mods'){const known=$('explore').dataset.game;if(known!==String(modGame.there)){delete $('explore').dataset.drawn;modsPage()}else if(modLook.show==='game')modList()}};
modHost?.addEventListener('message',e=>{
 const [what,...p]=String(e.data).split('\t');
 if(what==='MODS'){modGame.there=p[0]==='1';modGame.live=p[1]?.[0]==='1';modGame.saves=!!p[1]?.includes('s');modGame.serves=!!p[1]?.includes('r');modGame.asks=!!p[1]?.includes('m');modGame.list=p.slice(2).map(x=>{const [on,type,id,version,name,folder]=x.split('|');return {on:on==='1',type,id,version,name,folder}});modRedraw();if(modWaits&&modGame.there){const m=modWaits;modWaits=null;modInstall(m)}}
 if(what==='MODSET'&&['folder','nofolder'].includes(p[0])){if(p[0]==='nofolder')modWaits=null;return}
 if(what==='MODSET'&&p[0]==='noserver')notify(serverWords.noserver());else if(what==='MODSET'&&p[0]!=='ok')notify(mw(p[0]==='game'&&modGame.list.some(x=>x.type==='save')?'closeGame':modBad[p[0]]||'badDisk'));
 if(what==='MODGET'){
   if(/^\d+$/.test(p[1])){if(modGame.getting?.id===Number(p[0]))modGame.percent=Number(p[1]);return modRedraw()}
   const m=modGame.getting;if(p[1]==='busy')return;modGame.getting=null;
   if(modQueue.length){if(p[1]==='ok')return modNext();modQueue=[];notify(needWords.failed(m?.name||''));return modRedraw()}
   if(p[1]==='served')notify(serverWords.done(p[2]||''));else if(['noserver','noscript','taken'].includes(p[1]))notify(serverWords[p[1]]());
   else if(m?.plays==='save'&&['ok','game','none'].includes(p[1]))notify(p[1]==='ok'?mw('saveDone',m.name):mw(p[1]==='game'?'closeGame':'badSave'));
   else if(p[1]==='ok'&&m)notify(mw('done',m.name)+' '+mw(modGame.live&&m.plays==='asi'?'nowLive':'nextStart'));else notify(mw(modBad[p[1]]||'badDisk'));
   modRedraw()
 }
});
modHost?.postMessage('MODS');
// The mods another one needs. Installing takes them all, one after the other, the needed ones first.
const needWords={title:()=>words('Mods requis','Required mods','Benötigte Mods','Mods necesarios','Mod necessarie','Нужные моды'),
 add:()=>words('Ajouter un mod requis','Add a required mod','Benötigten Mod hinzufügen','Añadir un mod necesario','Aggiungi una mod necessaria','Добавить нужный мод'),
 text:()=>words('Ils s’installent en même temps que celui-ci.','They are installed together with this one.','Sie werden zusammen mit diesem installiert.','Se instalan junto con este.','Si installano insieme a questa.','Они ставятся вместе с этим модом.'),
 by:list=>words('Nécessite : ','Needs: ','Benötigt: ','Necesita: ','Richiede: ','Нужны: ')+list.filter(x=>x.direct).map(x=>x.name).join(', '),
 failed:name=>name+' : '+words('ce mod requis n’a pas pu être installé, la suite est arrêtée.','this required mod could not be installed, the rest was stopped.','Dieser benötigte Mod konnte nicht installiert werden, der Rest wurde gestoppt.','este mod necesario no se pudo instalar, se detuvo el resto.','questa mod necessaria non è stata installata, il resto è stato fermato.','этот нужный мод не установился, остальное остановлено.')};
let modQueue=[];
const modMissing=m=>(m.needs||[]).filter(n=>n.plays&&n.plays!=='save'&&!(modHere(n)?.on&&modHere(n).version===n.version));
function modInstall(m){
 if(!m.serves&&!modGame.there&&modGame.asks){if(confirm(folderWords.ask())){modWaits=m;modHost.postMessage('MOD\tfolder')}return}
 if(modGame.getting||m.plays==='save'&&!confirm(mw('saveAsk',m.name)))return;
 const first=m.serves||!modGame.there?[]:modMissing(m);for(const n of first){const here=modHere(n);if(here&&!here.on)modSwitch(here,true)}
 modQueue=[...first.filter(n=>modHere(n)?.version!==n.version),m];modNext()
}
function modNext(){
 const m=modQueue.shift();if(!m)return;modGame.getting=m;modGame.percent=0;
 modHost.postMessage(['MOD',m.serves?'serve':'get',m.id,m.sum,m.version,m.name].map(x=>String(x).replace(/[\t\r\n]/g,' ')).join('\t'));modRedraw()
}
const modSwitch=(here,on)=>modHost.postMessage('MOD\t'+(on?'on':'off')+'\t'+here.folder);
// Install, update, on or off: what this mod can do now on this PC. It draws itself again when that changes.
function modButtons(m){
 const box=el('span','','mod-game');box.dataset.mod=m.id;
 box.modDraw=()=>{
   box.replaceChildren();
   if(m.serves){
     if(!modGame.serves||m.status!=='online')return;const busy=modGame.getting?.id===m.id,b=button('',e=>{e.stopPropagation();modInstall(m)},'primary');b.textContent=busy?mw('installing')+' · '+modGame.percent+' %':serverWords.go();b.disabled=!!modGame.getting;box.append(b);return
   }
   if(!modGame.there&&!(modGame.asks&&m.plays==='asi')||!m.plays||m.status!=='online'||m.plays==='save'&&!modGame.saves)return;
   const here=modHere(m),add=(key,fn,cls)=>{const b=button('',e=>{e.stopPropagation();fn()},cls);b.textContent=mw(key);box.append(b);return b};
   if(modGame.getting?.id===m.id){const b=add('installing',()=>{},'primary');b.disabled=true;b.textContent+=' · '+modGame.percent+' %';return}
   if(!here)return void(add('install',()=>modInstall(m),'primary').disabled=!!modGame.getting);
   if(here.version!==m.version)add('upgrade',()=>modInstall(m),'primary').disabled=!!modGame.getting;
   if(m.plays==='save')return void add('saveBack',()=>saveBack());
   const b=add(here.on?'isOn':'isOff',()=>modSwitch(here,!here.on),'mod-switch');b.setAttribute('aria-pressed',String(here.on));b.title=mw(here.on?'turnOff':'turnOn')
 };box.modDraw();return box
}
const saveBack=()=>{if(confirm(mw('saveBackAsk')))modHost.postMessage('MOD\tdrop\t@save')};
function modInGame(grid){
 const box=el('div','','mod-mine'),open=button('',()=>modHost.postMessage('MOD\topen'));open.append(icon('box'),mw('folder'));box.append(el('p',mw('gameText'),'club-note'),open);if(modGame.asks)box.append(button(folderWords.change(),()=>modHost.postMessage('MOD\tfolder')));
 for(const here of modGame.list){
   if(here.type==='save'){const row=el('div','','club-row'),text=el('span'),b=button('',saveBack,'primary');b.textContent=mw('saveBack');text.append(el('b',here.name),el('small',mw('saveNow')));row.append(icon('box'),text,b);box.append(row);continue}
   const row=el('div','','club-row'),text=el('span'),on=button('',()=>modSwitch(here,!here.on),'mod-switch');on.textContent=mw(here.on?'isOn':'isOff');on.title=mw(here.on?'turnOff':'turnOn');on.setAttribute('aria-pressed',String(here.on));
   text.append(el('b',here.name),el('small',here.id?mw('version')+' '+here.version:mw('byHand')));row.append(icon('pad'),text,on);
   if(here.id)row.append(ico('Supprimer','remove',()=>{if(confirm(t('Supprimer')+' · '+here.name+' ?'))modHost.postMessage('MOD\tdrop\t'+here.folder)}));
   box.append(row)
 }
 if(!modGame.list.length)box.append(el('p',mw('none'),'club-empty'));
 grid.replaceChildren(box)
}
// A single .asi or .dll, or the files of a save, go in a ZIP made here (stored as they are): the team and the site always look at a ZIP.
async function modZip(file,list=[file]){
 const table=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^n>>>1:n>>>1;return n});
 const part=(mark,list)=>{const b=new DataView(new ArrayBuffer(list.reduce((n,[size])=>n+size,4)));b.setUint32(0,mark,true);let at=4;for(const [size,v] of list){size===2?b.setUint16(at,v,true):b.setUint32(at,v,true);at+=size}return b.buffer};
 const body=[],dirs=[];let from=0,length=0;
 for(const f of list){
 const name=new TextEncoder().encode(f.path||f.name),data=new Uint8Array(await f.arrayBuffer());let crc=-1;for(const x of data)crc=table[(crc^x)&255]^crc>>>8;crc=~crc>>>0;
 const same=[[2,20],[2,0x800],[2,0],[2,0],[2,0x5c21],[4,crc],[4,data.length],[4,data.length],[2,name.length],[2,0]],head=part(0x04034b50,same),dir=part(0x02014b50,[[2,20],...same,[2,0],[2,0],[2,0],[4,0],[4,from]]);
 body.push(head,name,data);dirs.push(dir,name);from+=head.byteLength+name.length+data.length;length+=dir.byteLength+name.length
 }
 return new File([...body,...dirs,part(0x06054b50,[[2,0],[2,0],[2,list.length],[2,list.length],[4,length],[4,from],[2,0]])],file.name.replace(/\.(asi|dll)$/i,'')+'.zip',{type:'application/zip'})
}
const modPicture=m=>'url("'+(m.picture?mediaBase+'mod-picture?id='+m.id+'&v='+m.ts:picFile(m.drawing||pictureOf(m.name)))+'")';
function modsPage(){
 openShelf('mods');const page=$('explore');
 if(modLook.show==='game'&&(!modGame.there||directoryGame&&directoryGame!=='gta6'))modLook.show='online';
 const maps=location.hash==='#map';if(!maps&&$('explore').dataset.drawn?.startsWith('mods maps '))modLook.kind='';
 const mark='mods '+(maps?'maps ':'')+directoryGame+' '+locale+' '+modLook.show+' '+(state.mods?.waiting||0)+' '+(state.mods?.news||0)+' '+isStaff();
 if(page.dataset.drawn!==mark){
   page.dataset.drawn=mark;page.dataset.game=String(modGame.there);
   const hero=el('div','','club-hero mods-hero'),text=el('div'),send=button('',()=>state.user?modForm():auth(true),'primary');send.append(icon('plus'),el('span',mw('send')));text.append(el('h1',(directoryGames[directoryGame]||gameAll())+' · '+(maps?pw_('title'):mw('title'))),el('p',mw('text')),send);hero.append(text);
   const bar=el('div','','club-filters'),find=el('label','','search'),q=el('input'),sort=el('select'),kinds=el('div','','choices'),views=el('div','','choices');
   q.type='search';q.maxLength=40;q.placeholder=mw('search');q.setAttribute('aria-label',mw('search'));q.value=modLook.q;q.oninput=()=>{clearTimeout(modTimer);modTimer=setTimeout(()=>{modLook.q=q.value.trim();modList()},250)};find.append(icon('search'),q);
   sort.append(new Option(mw('recent'),'new'),new Option(mw('top'),'top'));sort.value=modLook.sort;sort.setAttribute('aria-label',mw('recent'));sort.onchange=()=>{modLook.sort=sort.value;modList()};
   for(const [id,label] of [['',mw('all')],...Object.keys(modKinds).map(k=>[k,modKind(k)])]){const b=button('',()=>{modLook.kind=id;for(const o of kinds.children)o.setAttribute('aria-pressed',String(o===b));modList()});b.textContent=label;b.setAttribute('aria-pressed',String(modLook.kind===id));kinds.append(b)}
   if(state.user||modGame.there)for(const [id,label,n] of [['online','public',0],...(modGame.there&&(!directoryGame||directoryGame==='gta6')?[['game','inGame',0]]:[]),...(state.user?[['mine','mine',state.mods?.news]]:[]),...(isStaff()?[['waiting','toCheck',state.mods?.waiting]]:[])]){const b=button('',()=>{modLook.show=id;modsPage()});b.append(mw(label));if(n)b.append(badge(n));b.setAttribute('aria-pressed',String(modLook.show===id));views.append(b)}
   views.classList.add('mod-views');bar.append(...(!maps&&views.children.length?[views]:[]),...(modLook.show==='online'?[find,sort,...(maps?[]:[kinds])]:[]));
   const grid=el('div','','club-grid');grid.id='modGrid';page.replaceChildren(hero,bar,grid)
 }
 page.prepend(voiceBar);modList();rooms()
}
function modCard(m){
 const card=el('article','','club-card mod-card'),art=el('div','','club-art'),body=el('div','','club-body'),line=el('div','','club-line');
 art.style.backgroundImage=modPicture(m);art.append(el('span',(directoryGames[m.game]||'GTA VI')+' · '+modKind(m.kind),'club-tag'));if(m.status!=='online')art.append(el('span',mw(m.status),'club-tag mod-'+m.status));
 const got=el('span','↓ '+m.downloads.toLocaleString(locale));got.title=m.downloads.toLocaleString(locale)+' '+mw('downloads');line.append(el('span','v'+m.version),...(m.size?[el('span',sizeText(m.size))]:[]),...(m.status==='online'?[got]:[]));
 // The tile opens the mod; only the buttons do something else.
 const title=el('h3'),name=button(m.name,()=>modDetail(m));title.append(name);card.onclick=e=>{if(!e.target.closest('button,a,input'))modDetail(m)};
 const checks=m.status==='waiting'&&modLook.show==='waiting'?[button(mw('toCheck'),()=>modDetail(m),'primary')]:[];
 const does=el('div','','mod-acts');does.append(modButtons(m),...checks);body.append(title,el('small',mw('by')+' '+m.by),el('p',m.about),...(m.needs?.length?[el('p',needWords.by(m.needs),'mod-needs-line')]:[]),line,does);card.append(art,body);return card
}
async function modList(next=false){
 const grid=$('modGrid'),serial=++modSerial;if(!grid)return;
 if(modLook.show==='game')return modInGame(grid);
 modLook.from=next?modLook.from+24:0;const {show:view,...rest}=modLook;
 const {list,more}=await listOf(grid,modList,api('mods?'+new URLSearchParams({...rest,show:view,game:directoryGame})));
 if(serial!==modSerial||exploring!=='mods')return;
 grid.querySelector('.club-more')?.remove();if(!next){grid.replaceChildren();shelfPics=new Set(['workshop'])}
 for(const m of list){if(directoryGame&&(m.game||'gta6')!==directoryGame)continue;if(!m.picture)m.drawing=freePicture(pictureNo(m.name),shelfPics);grid.append(modCard(m))}
 if(!grid.children.length)grid.append(el('p',mw('none'),'club-empty'));
 if(more){const b=button('',()=>modList(true),'club-more');b.textContent=w('more');grid.append(b)}
 if(view==='mine'&&state.mods)state.mods.news=0
}
// The pictures of a mod: small ones in a line, one in large with the arrows.
const shotUrl=id=>mediaBase+'mod-shot?id='+id;
function shotLarge(m,at){
 const box=el('div','','shot-large'),img=new Image(),turn=step=>{at=(at+step+m.shots.length)%m.shots.length;paint()},paint=()=>{img.src=shotUrl(m.shots[at]);img.alt=m.name+' · '+(at+1);count.textContent=(at+1)+' / '+m.shots.length},count=el('b'),line=el('div','','photo-actions'),back=button('Retour',()=>modDetail(m));
 for(const [step,key,name] of [[-1,'back',words('Précédente','Previous','Zurück','Anterior','Precedente','Назад')],[1,'next',words('Suivante','Next','Weiter','Siguiente','Successiva','Вперёд')]]){const b=ico(name,key,()=>turn(step));b.setAttribute('aria-label',name);line.append(b)}line.firstChild.after(count);line.append(back);line.hidden=false;
 img.onclick=()=>turn(1);box.tabIndex=0;box.onkeydown=e=>{if(e.key==='ArrowLeft')turn(-1);if(e.key==='ArrowRight')turn(1)};paint();box.append(img,line);show(m.name,box);box.focus()
}
async function sendShots(id,files){
 for(const f of files){let pic;try{pic=await shrink(f,1920,1440,null,true)}catch{badPic(25);continue}await api('mod',{op:'shot',id,picture:pic.data})}
}
const pickShots=fn=>{const i=el('input');i.type='file';i.multiple=true;i.accept='image/png,image/jpeg,image/webp';i.onchange=()=>i.files.length&&fn([...i.files].slice(0,8));i.click()};
const shotsText=()=>words('Ajouter des images (8 au plus)','Add pictures (8 at most)','Bilder hinzufügen (höchstens 8)','Añadir imágenes (8 como máximo)','Aggiungi immagini (massimo 8)','Добавить картинки (не больше 8)');
function modShots(m,own){
 const box=el('div','','mod-shots');
 (m.shots||[]).forEach((id,i)=>{const cell=el('div'),b=button('',()=>shotLarge(m,i)),img=new Image();img.src=shotUrl(id);img.alt=m.name+' · '+(i+1);img.loading='lazy';b.append(img);cell.append(b);
   if(own||isStaff())cell.append(ico('Supprimer','remove',async()=>{if(!confirm(t('Confirmer ?')))return;await api('mod',{op:'dropShot',id:m.id,shot:id});m.shots=m.shots.filter(x=>x!==id);modDetail(m)}));box.append(cell)});
 if(own&&m.status!=='refused'&&(m.shots||[]).length<8){const add=button('',()=>pickShots(async files=>{add.disabled=true;try{await sendShots(m.id,files.slice(0,8-m.shots.length))}finally{const show_=modLook.show==='mine'?'mine':'online',fresh=(await api('mods?show='+show_)).list.find(x=>x.id===m.id);if(fresh)Object.assign(m,fresh);modDetail(m)}}),'mod-shot-add');add.append(icon('plus'),el('span',shotsText()));box.append(add)}
 return box.children.length?box:''
}
// Choose the mods this one needs, among the published ones. `save` gets the new list.
function needPicker(m,list,save,game){
 const box=el('div','','mod-needs'),row=el('div','','mod-need-list'),q=el('input'),found=el('div','','mod-need-list'),find=el('label','','search');let timer,serial=0;
 const tile=(n,action)=>{const b=button('',action),pic=el('i');pic.style.backgroundImage=modPicture(n);b.type='button';b.append(pic,el('span',n.name));return b};
 const paint=()=>{row.replaceChildren(...list.map(n=>{const b=tile(n,()=>{list.splice(list.indexOf(n),1);paint();save(list)});b.append(icon('remove'));b.title=w('clear');return b}));row.hidden=!list.length};
 const look=async()=>{const s=++serial,text=q.value.trim();if(!text){found.replaceChildren();return}
   const got=(await api('mods?'+new URLSearchParams({game:game?.value||m?.game||'gta6',q:text}))).list.filter(x=>x.id!==m?.id&&!list.some(o=>o.id===x.id)).slice(0,6);if(s!==serial)return;
   found.replaceChildren(...(got.length?got.map(n=>tile(n,()=>{if(list.length>=8)return;list.push({...n,direct:true});q.value='';found.replaceChildren();paint();save(list)})):[el('p',mw('none'),'club-note')]))};
 q.type='search';q.maxLength=40;q.placeholder=needWords.add();q.setAttribute('aria-label',needWords.add());q.oninput=()=>{clearTimeout(timer);timer=setTimeout(look,250)};q.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()};find.append(icon('search'),q);
 if(game)game.onchange=()=>{serial++;needsReset()};function needsReset(){list.length=0;q.value='';found.replaceChildren();paint()}
 paint();box.append(row,find,found,el('p',needWords.text(),'club-note'));return box
}
function modNeeds(m,own){
 const change=m.status!=='refused'&&(own||isStaff()),box=el('section','','mod-need-box'),list=(m.needs||[]).filter(n=>n.direct);if(!change&&!list.length)return '';
 box.append(el('b',needWords.title()));
 if(change)box.append(needPicker(m,list,async now=>{const r=await api('mod',{op:'needs',id:m.id,needs:now.map(n=>n.id)});m.needs=r.needs;if(exploring==='mods')modList()}));
 else{const row=el('div','','mod-need-list');for(const n of list){const b=button('',async()=>{const full=(await api('mods?'+new URLSearchParams({game:m.game||'gta6',q:n.name}))).list.find(x=>x.id===n.id);if(full)modDetail(full)}),pic=el('i');pic.style.backgroundImage=modPicture(n);b.append(pic,el('span',n.name));row.append(b)}box.append(row,el('p',needWords.text(),'club-note'))}
 return box
}
function modEdit(m){
 const f=el('form','','mod-edit'),team=isStaff(),name=el('input'),about=el('textarea'),kinds=el('div','','choices kind'),go=el('button',t('Enregistrer'),'primary'),free=['mod','map','tool','other'];let kind=m.kind;
 const field=(title,node)=>{const box=el('div','','account-field');box.append(el('b',title),node);return box};
 name.value=m.name;name.required=true;name.minLength=3;name.maxLength=60;name.setAttribute('aria-label',w('name'));about.value=m.about;about.required=true;about.minLength=20;about.maxLength=2000;about.rows=7;about.setAttribute('aria-label',w('about'));
 for(const k of free){const b=button('',()=>{kind=k;for(const o of kinds.children)o.setAttribute('aria-pressed',String(o===b))});b.textContent=modKind(k);b.setAttribute('aria-pressed',String(k===kind));kinds.append(b)}
 if(free.includes(m.kind))f.append(field(mw('type'),kinds));if(team)f.append(field(w('name'),name),field(w('about'),about));go.type='submit';f.append(go);
 f.onsubmit=async e=>{e.preventDefault();go.disabled=true;try{const now={kind,...(team?{name:name.value.trim(),about:about.value.trim()}:{})};await api('mod',{op:'edit',id:m.id,...now});Object.assign(m,now);if(exploring==='mods')modList();modDetail(m)}finally{go.disabled=false}};
 show(m.name,f)
}
function modDetail(m){
 const page=el('div','','club-share mod-page'),cover=el('div','','art-view'),line=el('div','','club-line'),acts=el('div','','photo-actions');
 cover.style.setProperty('--pic',modPicture(m));cover.append(el('b',m.name));
 line.append(el('span',modKind(m.kind)),el('span',mw('version')+' '+m.version),el('span',mw('by')+' '+m.by),...(m.size?[el('span',sizeText(m.size))]:[]),el('span',new Date(m.ts).toLocaleDateString(locale)));
 const own=state.user?.name===m.by,review=m.status==='waiting'&&isStaff();page.append(cover,line,modShots(m,own),el('p',m.about,'mod-about'),modNeeds(m,own));
 if(m.replaces)page.append(el('p',mw('isUpdate'),'club-note'));
 if(m.status==='waiting'&&own)page.append(el('p',mw('waitText'),'club-note'));
 if(m.status==='refused')page.append(el('p',mw('refused')+' : '+m.reason,'alert'));
 if(m.inside&&(review||own)){
   const box=el('details','','mod-inside'),list=el('ul');box.append(el('summary',mw('inside',m.inside.count)+' · '+sizeText(m.inside.bytes)));for(const name of m.inside.files)list.append(el('li',name));if(m.inside.count>m.inside.files.length)list.append(el('li','…'));box.append(list);
   if(m.inside.risky.length){const warn=el('div','','mod-risky'),names=el('ul');for(const name of m.inside.risky)names.append(el('li',name));warn.append(el('b',mw('risky',m.inside.risky.length)),names);page.append(warn)}
   page.append(box)
 }
 if(m.status==='online'&&(m.plays&&(modGame.there||modGame.asks)||m.serves&&modGame.serves))acts.append(modButtons(m));
 if(m.size){const get=el('a','','as-button'+(m.plays&&modGame.there||m.serves&&modGame.serves?'':' primary'));get.href=mediaBase+'mod-file?id='+m.id;get.setAttribute('download','');get.textContent=t('Télécharger')+' · '+sizeText(m.size);acts.append(get)}
 if(m.sum&&(review||own)){const check=el('a','VirusTotal ↗','as-button');check.href='https://www.virustotal.com/gui/file/'+m.sum;check.target='_blank';check.rel='noopener noreferrer';acts.append(check)}
 if(own&&m.status==='online'){const next=button('',()=>modForm(m));next.textContent=mw('update');acts.append(next)}
 if(isStaff()||own&&['mod','map','tool','other'].includes(m.kind))acts.append(button('Modifier',()=>modEdit(m)));
 if(own||isStaff()&&m.status==='online'){const drop=button('Supprimer',async()=>{if(!confirm(t('Confirmer ?')))return;await api('mod',{op:'remove',id:m.id});$('modal').close();modList()},'danger');acts.append(drop)}
 page.append(acts);
 if(m.status==='online'&&m.serves){page.append(el('p',serverWords.help(),'club-note'));if(modGame.serves)page.append(button(serverWords.where(),()=>modHost.postMessage('MOD\twhere')))}
 if(m.status==='online'&&m.plays&&!modHost)page.append(el('p',mw(m.plays==='save'?'useAppSave':'useApp'),'club-note'));
 if(m.status==='online')page.append(el('p',mw('care'),'club-note'));
 if(review){
   page.append(el('p',mw('checkHow')));const line2=el('div','','photo-actions'),yes=button('',async()=>{yes.disabled=true;try{await api('mod',{op:'review',id:m.id,ok:true})}finally{yes.disabled=false}$('modal').close();modsPage()},'primary'),no=button('',()=>show(mw('refuse')+' · '+m.name,form([['text',mw('why'),'','text',300,3]],mw('refuse'),async data=>{await api('mod',{op:'review',id:m.id,ok:false,reason:data.text});$('modal').close();modsPage()})),'danger');
   yes.textContent=mw('accept');no.textContent=mw('refuse');line2.append(yes,no);page.append(line2)
 }
 show(mw('title'),page)
}
function modForm(old){
 const f=el('form','','club-form'),left=el('div','','club-fields'),right=el('div','','club-side'),data={kind:old?.kind||modLook.kind||'mod'};let file,picture,cover,shots=[];const needs=(old?.needs||[]).filter(n=>n.direct);
 const field=(title,...nodes)=>{const box=el('div','','account-field');box.append(el('b',title),...nodes);return box};
 const game=gameSelect(old?.game||directoryGame||'gta6');game.disabled=!!old;left.append(field(gameTitle(),game));const name=el('input'),version=el('input'),about=el('textarea'),kinds=el('div','','choices kind'),rights=el('label','','toggle'),ok=el('input'),go=el('button',mw('go'),'primary'),bar=el('progress'),told=el('p','','club-note'),chosen=el('p','','club-note'),view=el('div','','art-view');
 name.name='mod';name.required=true;name.minLength=3;name.maxLength=60;name.value=old?.name||'';name.setAttribute('aria-label',w('name'));version.required=true;version.maxLength=20;version.placeholder='1.0';version.setAttribute('aria-label',mw('version'));about.name='about';about.required=true;about.minLength=20;about.maxLength=2000;about.rows=6;about.value=old?.about||'';about.placeholder=mw('aboutPlace');about.setAttribute('aria-label',w('about'));
 // A save: its folder is taken as it is, and only the files of the game's own saves leave (not the player's settings).
 const saveBox=el('div','','account-field'),saveGo=button('',()=>{const i=el('input');i.type='file';i.webkitdirectory=true;i.onchange=async()=>{
   const list=[...i.files].filter(x=>/[\\/](Player|SARC\d{4})~[0-9a-f]{16}[\\/]v\d+[\\/](manifest|blobs|\d+)$/.test(x.webkitRelativePath));if(!list.length||list.reduce((n,x)=>n+x.size,0)>262143000)return notify(mw('badSave'));
   for(const x of list)x.path=x.webkitRelativePath;file=await modZip({name:'save.zip'},list);chosen.textContent=mw('inside',list.length)+' · '+sizeText(file.size)};i.click()});
 saveGo.append(icon('box'),mw('saveFolder'));saveBox.append(saveGo,el('p',mw('saveHow'),'club-note'));saveBox.hidden=data.kind!=='save';
 for(const k of Object.keys(modKinds)){const b=button('',()=>{data.kind=k;saveBox.hidden=k!=='save';for(const o of kinds.children)o.setAttribute('aria-pressed',String(o===b))});b.textContent=modKind(k);b.setAttribute('aria-pressed',String(data.kind===k));kinds.append(b)}
 const pick=button('',()=>{const i=el('input');i.type='file';i.accept='.zip,.asi,.dll,application/zip';i.onchange=async()=>{let x=i.files[0];if(!x)return;if(/\.(asi|dll)$/i.test(x.name)&&x.size<262143000)x=await modZip(x);if(!/\.zip$/i.test(x.name))return notify(mw('badFile'));if(x.size>262144000)return notify(mw('tooBig'));file=x;chosen.textContent=x.name+' · '+sizeText(x.size)};i.click()});pick.append(icon('plus'),mw('choose'));
 const shot=button('',()=>picker(async x=>{try{const made=await shrink(x,1200,420);picture=made.data;cover=made.url;view.style.setProperty('--pic','url("'+cover+'")')}catch{badPic(25)}}));shot.append(icon('image'),mw('picture'));
 const title=el('b');const paintName=()=>{title.textContent=name.value||mw('title');if(!cover)view.style.setProperty('--pic',old?modPicture(old):picUrl(pictureOf(name.value||'mod')))};name.oninput=paintName;paintName();view.append(title);
 ok.type='checkbox';ok.required=true;rights.append(ok,document.createTextNode(mw('rights')));go.type='submit';bar.max=100;bar.value=0;bar.hidden=true;
 left.append(field(w('name'),name),field(mw('version'),version),field(mw('type'),kinds),field(w('about'),about),field(needWords.title(),needPicker(old,needs,()=>{},game)));const more=button('',()=>pickShots(files=>{shots=files;moreLine.replaceChildren(...files.map(x=>{const i=new Image();i.src=URL.createObjectURL(x);i.alt=x.name;return i}))})),moreLine=el('div','','mod-shots small');more.append(icon('plus'),el('span',shotsText()));right.append(view,shot,more,moreLine,field(mw('file'),saveBox,pick,chosen),rights,bar,told,go);f.append(left,right);
 f.onsubmit=async e=>{
   e.preventDefault();if(!file)return notify(mw('choose'));
   go.disabled=pick.disabled=true;bar.hidden=false;
   try{
     const safe=file.name.normalize('NFKD').replace(/[^\w .()+-]/g,'').replace(/\.zip$/i,'').replace(/\.{2,}/g,'.').trim().slice(0,70)||'mod';
     const {id,part}=await api('mod',{op:'send',game:game.value,name:name.value.trim(),version:version.value.trim(),kind:data.kind,about:about.value.trim(),size:file.size,file:safe+'.zip',rights:ok.checked,...(picture?{picture}:{}),...(old?{replaces:old.id}:{})});
     await sendShots(id,shots);if(needs.length)await api('mod',{op:'needs',id,needs:needs.map(n=>n.id)});
     for(let at=0;at<file.size;at+=part){
       if(!f.isConnected)return;   // the window was closed: the site forgets the piece
       const put=()=>fetch(mediaBase+'mod-piece?id='+id+'&at='+at,{method:'POST',headers:{'Content-Type':'application/octet-stream','X-VIMP':'visocial'},body:file.slice(at,at+part)});
       let res=await put().catch(()=>null);for(let again=1;again<4&&(!res||res.status>=500);again++){await new Promise(r=>setTimeout(r,1500*again));res=await put().catch(()=>null)}
       if(!res?.ok)throw Object.assign(Error('Service indisponible'),{status:res?.status});
       bar.value=Math.min(100,(at+part)/file.size*100);told.textContent=mw('sending')+' · '+Math.round(bar.value)+' %'
     }
     $('modal').close();notify(mw('sent'));modLook.show='mine';if(exploring==='mods')modsPage();else location.hash='creations'
   }catch(err){notify(err.status===422?mw('badSave'):err.status===415?mw('badFile'):err.status===413?mw('tooBig'):err.status===409?mw('tooMany'):err.message)}finally{go.disabled=pick.disabled=false}
 };
 show(old?mw('update')+' · '+old.name:mw('send'),f)
}
// --- What is new: shown once on each device after an update ---
// VIceLink's own news only, never the engine's nor its releases (29/12/2026, the user). `fresh`: what the last update brought, all
// that somebody who already saw the rest is shown.
const newsMark='2912e';
function whatsNew(known=false){
 const page=el('div','','news-page'),list=el('ul'),acts=el('div','','photo-actions');
 for(const [shape,title,text,fresh] of [
   ['pad',words('Ton jeu sur ton profil','Your game on your profile','Dein Spiel im Profil','Tu juego en tu perfil','Il tuo gioco sul profilo','Твоя игра в профиле'),words('L’application reconnaît une soixantaine de jeux connus, montre à quoi tu joues et compte ton temps. À couper dans Options, Confidentialité.','The app recognises about sixty well-known games, shows what you play and counts your time. Turn it off in Settings, Privacy.','Die App erkennt rund sechzig bekannte Spiele, zeigt, was du spielst, und zählt deine Zeit. Abschaltbar unter Optionen, Datenschutz.','La aplicación reconoce unos sesenta juegos conocidos, muestra a qué juegas y cuenta tu tiempo. Se desactiva en Opciones, Privacidad.','L’app riconosce una sessantina di giochi noti, mostra a cosa giochi e conta il tuo tempo. Si disattiva in Opzioni, Privacy.','Приложение узнаёт около шестидесяти известных игр, показывает, во что ты играешь, и считает время. Отключается в «Настройки, Конфиденциальность».'),1],
   ['map',words('La carte, nette à tous les zooms','The map, sharp at every zoom','Die Karte, scharf bei jedem Zoom','El mapa, nítido con cualquier zoom','La mappa, nitida a ogni zoom','Карта, чёткая при любом масштабе'),words('Redessinée en entier : chaque rue, bâtiment, parking et voie ferrée.','Drawn again from the start: every street, building, car park and railway.','Komplett neu gezeichnet: jede Straße, jedes Gebäude, jeder Parkplatz und jedes Gleis.','Dibujado de nuevo por completo: cada calle, edificio, aparcamiento y vía.','Ridisegnata da capo: ogni strada, edificio, parcheggio e ferrovia.','Полностью перерисована: каждая улица, здание, парковка и железная дорога.'),1],
   ['smile',words('Des emojis bien rangés','Emojis in order','Emojis gut sortiert','Emojis bien ordenados','Emoji ben ordinate','Эмодзи по порядку'),words('Par famille, avec tes derniers en premier et une recherche dans ta langue.','By family, your latest first, and a search in your language.','Nach Gruppen, deine letzten zuerst, mit Suche in deiner Sprache.','Por familia, los últimos primero y búsqueda en tu idioma.','Per famiglia, le ultime per prime e ricerca nella tua lingua.','По группам, последние сначала, и поиск на твоём языке.'),1],
   ['volume',words('Écouter de la musique ensemble','Listen to music together','Zusammen Musik hören','Escuchar música juntos','Ascoltare musica insieme','Слушать музыку вместе'),words('En vocal, partage seulement le son d’un programme ou d’un onglet. Avec l’application, le partage d’écran prend aussi le son tout seul.','In a call, share only the sound of a program or a tab. With the app, screen sharing takes the sound by itself too.','Teile im Gespräch nur den Ton eines Programms oder Tabs. In der App nimmt die Bildschirmfreigabe den Ton gleich mit.','En una llamada, comparte solo el sonido de un programa o una pestaña. Con la aplicación, la pantalla compartida toma también el sonido.','In chiamata, condividi solo l’audio di un programma o di una scheda. Con l’app, la condivisione dello schermo prende anche l’audio.','В звонке передавай только звук программы или вкладки. В приложении показ экрана сам берёт и звук.'),1],
   ['box',words('Des mods qui vont ensemble','Mods that go together','Mods, die zusammengehören','Mods que van juntos','Mod che vanno insieme','Моды, которые работают вместе'),words('Un mod peut en demander un autre : « Installer dans le jeu » met les deux, dans le bon ordre.','A mod can need another one: “Install in the game” puts both, in the right order.','Ein Mod kann einen anderen brauchen: „Im Spiel installieren“ nimmt beide, in der richtigen Reihenfolge.','Un mod puede necesitar otro: «Instalar en el juego» pone los dos, en el orden correcto.','Una mod può richiederne un’altra: «Installa nel gioco» le mette entrambe, nell’ordine giusto.','Мод может требовать другой: «Установить в игру» поставит оба в нужном порядке.'),1],
   ['screen',words('Change de fenêtre sans couper','Change window without a cut','Fenster wechseln ohne Unterbrechung','Cambia de ventana sin cortar','Cambia finestra senza interruzioni','Смена окна без обрыва'),words('Le bouton « Changer » garde ton partage ouvert. Si la fenêtre se ferme, les autres voient une carte d’attente au lieu d’un écran gris.','The “Change” button keeps your share open. If the window closes, the others see a waiting card instead of a grey screen.','Der Knopf „Wechseln“ hält deine Freigabe offen. Schließt sich das Fenster, sehen die anderen eine Wartekarte statt Grau.','El botón «Cambiar» mantiene abierta tu pantalla compartida. Si la ventana se cierra, los demás ven una tarjeta de espera.','Il pulsante «Cambia» tiene aperta la condivisione. Se la finestra si chiude, gli altri vedono una scheda di attesa.','Кнопка «Сменить» не прерывает показ. Если окно закроется, другие увидят карточку ожидания, а не серый экран.'),1],
   ['image',words('Deux thèmes : Grande ville et Côte Ouest','Two themes: Big city and West Coast','Zwei Designs: Großstadt und Westküste','Dos temas: Gran ciudad y Costa Oeste','Due temi: Metropoli e Costa Ovest','Две темы: Мегаполис и Западный берег'),words('Options, Affichage : chaque thème est maintenant une petite affiche.','Settings, Display: every theme is now a small poster.','Optionen, Anzeige: Jedes Design ist jetzt ein kleines Plakat.','Opciones, Pantalla: cada tema es ahora un pequeño cartel.','Opzioni, Aspetto: ogni tema ora è un piccolo poster.','Настройки, Вид: каждая тема теперь маленький плакат.'),1],
   ['people',words('Une liste de membres plus claire','A clearer member list','Eine klarere Mitgliederliste','Una lista de miembros más clara','Un elenco membri più chiaro','Понятный список участников'),words('Une ligne par personne, en ligne par rôle, les autres à part.','One line per person, online by role, the others apart.','Eine Zeile pro Person, online nach Rolle, die anderen getrennt.','Una línea por persona, en línea por rol y los demás aparte.','Una riga a persona, online per ruolo, gli altri a parte.','По строке на человека: в сети по ролям, остальные отдельно.'),1],
   ['map',words('La carte','The map','Die Karte','El mapa','La mappa','Карта'),words('Un onglet avec la carte du jeu : 152 lieux connus, et les notes des joueurs. Ajoute les tiennes.','A tab with the map of the game: 152 known places and the players’ notes. Add yours.','Ein Tab mit der Karte des Spiels: 152 bekannte Orte und Notizen der Spieler. Füge deine hinzu.','Una pestaña con el mapa del juego: 152 lugares conocidos y notas de los jugadores. Añade las tuyas.','Una scheda con la mappa del gioco: 152 luoghi noti e le note dei giocatori. Aggiungi le tue.','Вкладка с картой игры: 152 известных места и заметки игроков. Добавь свои.'),0],
   ['people',words('Plusieurs comptes à la fois','Several accounts at once','Mehrere Konten gleichzeitig','Varias cuentas a la vez','Più account insieme','Несколько аккаунтов сразу'),words('Clique sur ton nom, puis « Ajouter un compte » : jusqu’à 5, avec leurs onglets tout en haut.','Click your name, then “Add an account”: up to 5, with their tabs at the very top.','Klick auf deinen Namen, dann „Konto hinzufügen“: bis zu 5, mit Tabs ganz oben.','Haz clic en tu nombre y luego en «Añadir una cuenta»: hasta 5, con sus pestañas arriba del todo.','Clicca il tuo nome, poi «Aggiungi un account»: fino a 5, con le schede in alto.','Нажми на своё имя, затем «Добавить аккаунт»: до 5, с вкладками в самом верху.'),0],
   ['off',words('Couper les notifications','Mute notifications','Stummschalten','Silenciar notificaciones','Silenzia le notifiche','Выключить уведомления'),words('Clic droit sur une communauté ou un salon.','Right click a community or a channel.','Rechtsklick auf eine Community oder einen Kanal.','Clic derecho en una comunidad o un canal.','Clic destro su una community o un canale.','Правая кнопка на сообществе или канале.'),0],
   ['volume',words('Retour en vocal','Back in the call','Zurück ins Gespräch','Volver a la llamada','Ritorno in chiamata','Обратно в звонок'),words('Si ton PC plante, VIceLink te propose de rejoindre le salon où tu étais.','If your PC crashes, VIceLink offers to take you back to your voice room.','Stürzt dein PC ab, bringt dich VIceLink auf Wunsch in deinen Sprachraum zurück.','Si tu PC se cuelga, VIceLink te propone volver a tu sala de voz.','Se il PC si blocca, VIceLink ti propone di tornare nella tua stanza vocale.','Если ПК завис, VIceLink предложит вернуться в голосовую комнату.'),0],
   ['image',words('Ton thème à toi','A theme of your own','Dein eigenes Design','Un tema propio','Un tema tutto tuo','Своя тема'),words('Options, Affichage, Perso : ton image de fond et tes couleurs. Une communauté peut avoir le sien aussi.','Settings, Display, My own: your background picture and your colours. A community can have its own too.','Optionen, Anzeige, Eigenes: dein Hintergrundbild und deine Farben. Auch eine Community kann eins haben.','Opciones, Pantalla, Propio: tu imagen de fondo y tus colores. Una comunidad también puede tener el suyo.','Opzioni, Aspetto, Personale: il tuo sfondo e i tuoi colori. Anche una community può averne uno.','Настройки, Вид, Свой: твой фон и твои цвета. Своя тема может быть и у сообщества.'),0],
   ['menu',words('Le clic droit','The right click','Der Rechtsklick','El clic derecho','Il clic destro','Правая кнопка мыши'),words('Réponds en citant, copie un message, son lien, une image ou un ID. Maj + clic droit garde celui de Windows.','Reply with a quote, copy a message, its link, a picture or an ID. Shift + right click keeps the Windows one.','Antworte mit Zitat, kopiere eine Nachricht, ihren Link, ein Bild oder eine ID. Umschalt + Rechtsklick zeigt das von Windows.','Responde citando, copia un mensaje, su enlace, una imagen o un ID. Mayús + clic derecho muestra el de Windows.','Rispondi citando, copia un messaggio, il suo link, un’immagine o un ID. Maiusc + clic destro mostra quello di Windows.','Отвечай с цитатой, копируй сообщение, ссылку на него, картинку или ID. Shift + правая кнопка открывает меню Windows.'),0],
   ['grid',words('Tes communautés, épinglées ou non','Your communities, pinned or not','Deine Communitys, angeheftet oder nicht','Tus comunidades, fijadas o no','Le tue community, fissate o no','Твои сообщества, закреплённые и нет'),words('Le bouton en haut à gauche les montre toutes. Garde en haut seulement celles que tu veux.','The button at the top left shows them all. Keep only those you want at the top.','Der Knopf oben links zeigt alle. Behalte oben nur, was du willst.','El botón de arriba a la izquierda las muestra todas. Deja arriba solo las que quieras.','Il pulsante in alto a sinistra le mostra tutte. Tieni in alto solo quelle che vuoi.','Кнопка слева вверху показывает все. Сверху оставь только нужные.'),0],
   ['people',words('Bienvenue en image','A welcome in pictures','Willkommen mit Bild','Bienvenida con imagen','Un benvenuto illustrato','Приветствие с картинкой'),words('Ta communauté choisit un salon : la carte de chaque nouveau membre s’y affiche. À régler dans Gérer, Salons.','Your community picks a channel: every new member’s card shows there. Set it in Manage, Channels.','Deine Community wählt einen Kanal: Dort erscheint die Karte jedes neuen Mitglieds. Unter Verwalten, Kanäle.','Tu comunidad elige un canal: allí aparece la tarjeta de cada nuevo miembro. En Gestionar, Canales.','La tua community sceglie un canale: lì appare la scheda di ogni nuovo membro. In Gestisci, Canali.','Сообщество выбирает канал: там появляется карточка каждого нового участника. В разделе управления, «Каналы».'),0],
   ['busy',words('Ton statut','Your status','Dein Status','Tu estado','Il tuo stato','Твой статус'),words('En ligne, occupé sans notification ou invisible : clique sur ta photo en bas à gauche. Absent se met tout seul après 15 minutes.','Online, busy without notifications or invisible: click your picture at the bottom left. Away comes by itself after 15 minutes.','Online, beschäftigt ohne Hinweise oder unsichtbar: Klick unten links auf dein Bild. Abwesend kommt nach 15 Minuten von selbst.','En línea, ocupado sin avisos o invisible: haz clic en tu foto abajo a la izquierda. Ausente se pone solo a los 15 minutos.','Online, occupato senza notifiche o invisibile: clicca la tua foto in basso a sinistra. Assente arriva da solo dopo 15 minuti.','В сети, занят без уведомлений или невидимка: нажми на своё фото слева внизу. «Нет на месте» включается через 15 минут.'),0],
   ['crown',words('Badges et statistiques','Badges and statistics','Abzeichen und Statistik','Insignias y estadísticas','Distintivi e statistiche','Значки и статистика'),words('14 badges à débloquer avec tes VP et à porter sur ton profil, avec tes messages, réactions et temps de jeu. Options, Succès.','14 badges to unlock with your VP and wear on your profile, with your messages, reactions and play time. Settings, Achievements.','14 Abzeichen, die du mit VP freischaltest und im Profil trägst, dazu Nachrichten, Reaktionen und Spielzeit. Optionen, Erfolge.','14 insignias que desbloqueas con tus VP y llevas en tu perfil, con tus mensajes, reacciones y tiempo de juego. Opciones, Logros.','14 distintivi da sbloccare con i VP e mostrare sul profilo, con messaggi, reazioni e tempo di gioco. Opzioni, Obiettivi.','14 значков за VP для твоего профиля, а ещё сообщения, реакции и время в игре. Настройки, Достижения.'),0],
   ['box',words('L’application te demande avant de se mettre à jour','The app asks before it updates','Die App fragt vor dem Update','La app pregunta antes de actualizarse','L’app chiede prima di aggiornarsi','Приложение спрашивает перед обновлением'),words('Une petite fenêtre cherche la dernière version à l’ouverture, et un bouton en haut la propose ensuite. Tu choisis quand.','A small window looks for the latest version when it opens, then a button at the top offers it. You choose when.','Ein kleines Fenster sucht beim Öffnen die neueste Version, danach bietet sie ein Knopf oben an. Du wählst, wann.','Una pequeña ventana busca la última versión al abrir y luego un botón arriba la ofrece. Tú eliges cuándo.','Una finestrella cerca l’ultima versione all’apertura, poi un pulsante in alto la propone. Scegli tu quando.','Маленькое окно ищет новую версию при запуске, потом её предлагает кнопка сверху. Ты решаешь когда.'),0],
   ['mic',words('Une lumière près de l’horloge','A light near the clock','Ein Licht neben der Uhr','Una luz junto al reloj','Una luce vicino all’orologio','Огонёк у часов'),words('En vocal, l’icône de VIceLink s’allume en rose quand tu parles.','In a call, the VIceLink icon lights up pink while you speak.','Im Gespräch leuchtet das VIceLink-Symbol rosa, wenn du sprichst.','En una llamada, el icono de VIceLink se ilumina en rosa cuando hablas.','In chiamata, l’icona di VIceLink si accende di rosa quando parli.','В звонке значок VIceLink загорается розовым, когда ты говоришь.'),0],
   ['volume',words('Des lobbies qui s’effacent','Lobbies that clean up','Lobbys, die sich auflösen','Lobbies que se borran','Lobby che si cancellano','Лобби, которые исчезают'),words('Un lobby disparaît tout seul quand tout le monde est parti.','A lobby goes away by itself once everybody has left.','Eine Lobby verschwindet, sobald alle weg sind.','Un lobby desaparece solo cuando todos se han ido.','Una lobby sparisce da sola quando tutti sono usciti.','Лобби исчезает само, когда все ушли.'),0],
   ['gauge',words('Benchmarks complets et VIcePoints','Full benchmarks and VIcePoints','Vollständige Benchmarks und VIcePoints','Benchmarks completos y VIcePoints','Benchmark completi e VIcePoints','Полные бенчмарки и VIcePoints'),words('Processeur, mémoire et version sur chaque carte. Tes VP peuvent se masquer dans Confidentialité.','Processor, memory and version on every card. Your VP can be hidden in Privacy.','Prozessor, Speicher und Version auf jeder Karte. Deine VP lassen sich unter Datenschutz ausblenden.','Procesador, memoria y versión en cada tarjeta. Puedes ocultar tus VP en Privacidad.','Processore, memoria e versione su ogni scheda. I tuoi VP si nascondono in Privacy.','Процессор, память и версия на каждой карточке. Свои VP можно скрыть в настройках приватности.'),0],
   ['chatOn',words('Des forums en tuiles','Forums with tiles','Foren mit Kacheln','Foros en mosaico','Forum a riquadri','Форумы плиткой'),words('Crée un forum dans ta communauté : chaque sujet est une tuile avec son image, ses réponses et ses réactions.','Create a forum in your community: each topic is a tile with its picture, its replies and its reactions.','Erstelle ein Forum in deiner Community: Jedes Thema ist eine Kachel mit Bild, Antworten und Reaktionen.','Crea un foro en tu comunidad: cada tema es una ficha con su imagen, sus respuestas y sus reacciones.','Crea un forum nella tua community: ogni argomento è un riquadro con immagine, risposte e reazioni.','Создай форум в своём сообществе: каждая тема — плитка с картинкой, ответами и реакциями.'),0],
   ['gear',words('Des salons à ton image','Channels your way','Kanäle nach deinem Geschmack','Canales a tu gusto','Canali a modo tuo','Каналы на твой вкус'),words('Un emoji, une couleur, une description et un mode lent pour chaque salon. Un vocal peut aussi être sans limite de places.','An emoji, a colour, a description and a slow mode for each channel. A voice room can also have no seat limit.','Emoji, Farbe, Beschreibung und Langsam-Modus für jeden Kanal. Ein Sprachkanal kann auch ohne Platzlimit sein.','Un emoji, un color, una descripción y un modo lento para cada canal. Un canal de voz también puede no tener límite.','Un’emoji, un colore, una descrizione e una modalità lenta per ogni canale. Una stanza vocale può anche essere senza limite.','Эмодзи, цвет, описание и медленный режим для каждого канала. Голосовая комната может быть и без ограничения мест.'),0],
   ['image',words('Emojis et stickers de communauté','Community emojis and stickers','Community-Emojis und -Sticker','Emojis y stickers de comunidad','Emoji e sticker della community','Эмодзи и стикеры сообществ'),words('Chaque communauté envoie les siens, animés aussi. Tu t’en sers partout, même en message privé.','Each community sends its own, animated ones too. Use them everywhere, even in private messages.','Jede Community lädt eigene hoch, auch animierte. Du nutzt sie überall, auch in privaten Nachrichten.','Cada comunidad envía los suyos, también animados. Úsalos en todas partes, incluso en privado.','Ogni community invia i suoi, anche animati. Usali ovunque, anche in privato.','Каждое сообщество загружает свои, в том числе анимированные. Используй их везде, даже в личке.'),0],
   ['date',ew('title'),words('Ta communauté peut prévoir une course, une soirée ou un tournoi. Ceux qui participent sont prévenus au début.','Your community can plan a race, a night or a tournament. Those who go are told when it starts.','Deine Community kann ein Rennen, einen Abend oder ein Turnier planen. Wer mitmacht, wird zum Start benachrichtigt.','Tu comunidad puede organizar una carrera, una noche o un torneo. Quien asiste recibe un aviso al empezar.','La tua community può organizzare una gara, una serata o un torneo. Chi partecipa viene avvisato all’inizio.','Сообщество может запланировать гонку, вечер или турнир. Участников предупредят о начале.'),0],
   ['megaphone',words('Des notifications à droite de l’écran','Notifications at the right of the screen','Hinweise rechts am Bildschirm','Avisos a la derecha de la pantalla','Notifiche a destra dello schermo','Уведомления справа на экране'),words('Quand on te mentionne ou qu’on t’écrit et que l’application n’est pas devant toi. Un clic ouvre la discussion.','When someone mentions or messages you and the app is not in front. One click opens the chat.','Wenn dich jemand erwähnt oder dir schreibt und die App nicht vorn ist. Ein Klick öffnet den Chat.','Cuando te mencionan o te escriben y la app no está delante. Un clic abre el chat.','Quando ti menzionano o ti scrivono e l’app non è davanti. Un clic apre la chat.','Когда тебя упомянули или написали, а приложение не на переднем плане. Клик открывает чат.'),0],
   ['volume',lw('title'),words('Tous tes lobbies au même endroit, à côté de Clips, et ceux que tes amis ouvrent.','All your lobbies in one place, next to Clips, and those your friends open.','Alle deine Lobbys an einem Ort, neben Clips, und die deiner Freunde.','Todos tus lobbies en un sitio, junto a Clips, y los que abren tus amigos.','Tutte le tue lobby in un posto, accanto a Clip, e quelle aperte dagli amici.','Все твои лобби в одном месте, рядом с «Клипами», и те, что открывают друзья.'),0],
   ['check',words('« Lu » dans les messages privés','“Read” in private messages','„Gelesen“ in privaten Nachrichten','«Leído» en los mensajes privados','«Letto» nei messaggi privati','«Прочитано» в личных сообщениях'),words('Tu vois quand ton message a été lu. À couper dans Options, Confidentialité.','You see when your message was read. Turn it off in Settings, Privacy.','Du siehst, wann deine Nachricht gelesen wurde. Abschaltbar unter Einstellungen, Privatsphäre.','Ves cuándo se leyó tu mensaje. Se desactiva en Opciones, Privacidad.','Vedi quando il messaggio è stato letto. Si disattiva in Opzioni, Privacy.','Видно, когда твоё сообщение прочитали. Отключается в настройках приватности.'),0],
   ['people',words('Crée ta communauté','Create your community','Erstelle deine Community','Crea tu comunidad','Crea la tua community','Создай своё сообщество'),words('Tes salons, tes rôles, tes images. Publique ou sur invitation, avec un ID ou un lien.','Your channels, your roles, your pictures. Public or by invitation, with an ID or a link.','Deine Kanäle, Rollen und Bilder. Öffentlich oder auf Einladung, mit ID oder Link.','Tus canales, tus roles, tus imágenes. Pública o por invitación, con un ID o un enlace.','I tuoi canali, ruoli e immagini. Pubblica o su invito, con ID o link.','Свои каналы, роли и картинки. Открытое или по приглашению: ID либо ссылка.')],
   ['chatOn',words('Amis et messages privés','Friends and private messages','Freunde und private Nachrichten','Amigos y mensajes privados','Amici e messaggi privati','Друзья и личные сообщения'),words('Ajoute tes amis, vois qui est en ligne et écris-leur sur une vraie page. Tout est chiffré de bout en bout.','Add your friends, see who is online and write to them on a real page. Everything is end-to-end encrypted.','Füge Freunde hinzu, sieh, wer online ist, und schreib ihnen auf einer eigenen Seite. Alles ist Ende-zu-Ende-verschlüsselt.','Añade amigos, mira quién está en línea y escríbeles en una página de verdad. Todo va cifrado de extremo a extremo.','Aggiungi amici, guarda chi è online e scrivi in una vera pagina. Tutto è cifrato end-to-end.','Добавляй друзей, смотри, кто в сети, и пиши им на отдельной странице. Всё защищено сквозным шифрованием.')],
   ['globe',words('Des onglets en haut','Tabs at the top','Tabs oben','Pestañas arriba','Schede in alto','Вкладки сверху'),words('Garde plusieurs salons, communautés et discussions ouverts. L’application Windows ouvre aussi des sites Internet.','Keep several channels, communities and chats open. The Windows app also opens websites.','Halte mehrere Kanäle, Communitys und Chats offen. Die Windows-App öffnet auch Webseiten.','Mantén abiertos varios canales, comunidades y chats. La aplicación de Windows también abre sitios web.','Tieni aperti più canali, community e chat. L’app per Windows apre anche siti web.','Держи открытыми несколько каналов, сообществ и бесед. Приложение для Windows открывает и сайты.')],
   ['box',mw('title'),words('Partage tes créations. L’équipe les vérifie avant de les publier.','Share what you make. The team checks it before publishing.','Teile deine Werke. Das Team prüft sie vor der Veröffentlichung.','Comparte tus creaciones. El equipo las revisa antes de publicarlas.','Condividi le tue creazioni. Lo staff le controlla prima di pubblicarle.','Делись своими работами. Команда проверит их перед публикацией.')],
   ['screen',words('Partage d’écran jusqu’à 4K et 120 i/s','Screen sharing up to 4K and 120 fps','Bildschirm teilen bis 4K und 120 FPS','Compartir pantalla hasta 4K y 120 fps','Condivisione schermo fino a 4K e 120 fps','Показ экрана до 4K и 120 к/с'),words('Selon ton écran, ton PC et ta connexion.','Depending on your screen, your PC and your connection.','Je nach Bildschirm, PC und Verbindung.','Según tu pantalla, tu PC y tu conexión.','In base a schermo, PC e connessione.','Зависит от экрана, ПК и соединения.')],
   ['keyboard',words('Options et raccourcis','Settings and shortcuts','Einstellungen und Tastenkürzel','Opciones y atajos','Opzioni e scorciatoie','Настройки и сочетания клавиш'),words('Micro, thèmes Social et Sombre, touche pour couper ton micro. L’application Windows se met à jour toute seule.','Microphone, Social and Dark themes, a key to mute your mic. The Windows app updates by itself.','Mikrofon, die Themes Social und Dunkel, eine Taste zum Stummschalten. Die Windows-App aktualisiert sich selbst.','Micrófono, temas Social y Oscuro, una tecla para silenciarte. La aplicación de Windows se actualiza sola.','Microfono, temi Social e Scuro, un tasto per mutarti. L’app Windows si aggiorna da sola.','Микрофон, темы Social и «Тёмная», клавиша для микрофона. Приложение для Windows обновится само.')]]){
   if(known&&!fresh)continue;
   const li=el('li'),box=el('div');box.append(el('b',title),el('p',text));li.append(icon(shape),box);list.append(li);
 }
 const make=button('',()=>clubCreate(),'primary'),look=button('',()=>settingsPanel('display'));make.textContent=w('createLong');look.textContent=words('Ouvrir les options','Open settings','Einstellungen öffnen','Abrir las opciones','Apri le opzioni','Открыть настройки');acts.append(make,look);
 page.append(list);if(!known)page.append(acts);show(words('Du nouveau dans VIceLink','What’s new in VIceLink','Neu in VIceLink','Novedades en VIceLink','Novità in VIceLink','Что нового в VIceLink'),page)
}
function newsOnce(){
 if(!state.user||saved('vi-news','')===newsMark||$('modal').open)return;
 // Who already saw the news only sees what is new since.
 const known=['2412','1.4.2','1.4.4','1.4.5','1.4.5-r1','2912','2912b','2912c','2912d'].includes(saved('vi-news',''));keep('vi-news',JSON.stringify(newsMark));whatsNew(known)
}
// The application compares the programs that run with the list (vl-games.js), on the PC; only the name of the game goes to the site.
let gameNow='',gameExe='',gameTick=0,gameBook=null;
const askBook=()=>gameBook??=import('/vl-games.js').then(m=>{const by=new Map();for(const [name,all] of Object.entries(m.default))for(const x of all.split('|'))by.set(x,name);return by}).catch(()=>{gameBook=null;return new Map()});
function gameSays(icon){if(!state?.user||state.user.play===false&&gameNow)return;return api('gaming',{game:gameNow,...(icon?{icon}:{})}).then(r=>{if(r.icon&&!icon&&gameNow)desktopApp?.postMessage('GAMEICON\t'+gameExe)}).catch(()=>{})}
function gameIcon(exe,data){if(exe===gameExe&&gameNow&&data){const name=gameNow;gameSays(data)?.then(()=>noIcon.delete(name))}}
function gameRuns(exe){askBook().then(by=>{const to=by.get(exe)||'';gameExe=exe;if(to===gameNow)return;gameNow=to;clearInterval(gameTick);gameSays();if(to)gameTick=setInterval(gameSays,120000,undefined)})}
if(desktopApp)setTimeout(()=>askBook().then(by=>by.size&&desktopApp.postMessage('GAMES\t'+[...by.keys()].join('|'))),4000);
// The pictures of the people and the communities stay on this device (vl-sw.js). Another account, or nobody any more: they go.
const dropPictures=()=>globalThis.caches?.delete('vl-pictures-1').catch(()=>{});
if(desktopApp)$('legal').hidden=true;   // in the app: Options > Application
async function keepPictures(){
 if(fromKept||!navigator.serviceWorker)return;
 const who=String(state.user?.id??'');
 if(localStorage.getItem('vl-pictures')!==who){await dropPictures();localStorage.setItem('vl-pictures',who)}
 await navigator.serviceWorker.register('/vl-sw.js',{scope:'/visocial'})
}
async function init(){
 try{state=await api('state')}
 catch(err){
   // Opened for the first time without a connection: nothing is known yet.
   if(!carried||!cutOff)throw err;
   $('intro').querySelector('h1').textContent='VIceLink';$('compose').hidden=true;$('cut').querySelector('span').textContent=words('VIceLink s’ouvrira dès que la connexion revient.','VIceLink opens as soon as the connection is back.','VIceLink öffnet sich, sobald die Verbindung wieder da ist.','VIceLink se abrirá en cuanto vuelva la conexión.','VIceLink si aprirà appena torna la connessione.','VIceLink откроется, как только появится соединение.');return
 }
 keepPictures().catch(()=>{});
 applyLook();window.setSnow?.(state.snow);
 const bridge=window.chrome?.webview;
 if(bridge){
   document.documentElement.classList.add('launcher');
   bridge.addEventListener('message',async event=>{
     const [action,id,nonce,identity,last,more,best,alone]=String(event.data).split('\t');
     if(action==='STREAMER')return streamer(id==='on');
     if(action==='INGAME')return gameBar(id==='1');
     // (In the application the keys come through appMessage: once, not twice.)
     if(action==='KEY'&&id==='1'&&!desktopApp){if(!joined)return bridge.postMessage('MIC\t2');$('mic').click();return setTimeout(()=>bridge.postMessage('MIC\t'+Number(!stream?.getAudioTracks()[0]?.enabled)),50)}
     if(action==='SHOT')return shotPage(id);
     if(action==='OVER'){overExe(id);return}
     if(action==='GAME'){gameRuns(id);return}
     if(action==='GAMEICON'){gameIcon(id,nonce);return}
     if(action==='LOOK'){viTheme.wear(id);if(['vice','ocean'].includes(state?.user?.ui?.theme??'vice'))applyLook();else viTheme.off();return}
     // A key for the launcher that can only say which game runs.
     if(action==='PLAYKEY'){if(state.user)api('playkey',{}).then(({key})=>bridge.postMessage(['PLAYKEY',publicAccount(state.user.id),key].join('\t'))).catch(()=>{});return}
     if(action==='STATS'){
       const [servers,joins,minutes,friends]=[id,nonce,identity,last].map(Number);
       const story=(more||'').split(',').filter(Boolean).map(Number);
       if(state.user)api('stats',{servers,joins,minutes,friends,story,...(best?{bench:Number(best)}:{}),...(alone?{solo:Number(alone.split(',')[0]),modded:Number(alone.split(',')[1]),trainer:Number(alone.split(',')[2])}:{})}).then(askWon).catch(()=>{});
       return
     }
     if(action!=='JOIN'||!/^\d+$/.test(id)||!/^[a-f0-9]{32}$/.test(nonce))return;
     try{
       const {ticket}=await api('ticket',{host:Number(id),nonce,identity});
       bridge.postMessage(['TICKET',nonce,ticket].join('\t'));
     }catch{bridge.postMessage('FAILED\t'+nonce)}
   });
   bridge.postMessage(state.user?['ACCOUNT',publicAccount(state.user.id),state.user.name].join('\t'):'SIGNEDOUT');
   if(!state.user&&!activation)auth();
 }
 $('inbox').hidden=!state.user;
 $('inbox').title=dmTitle();$('inbox').setAttribute('aria-label',dmTitle());
 adminButton();
 if(location.hash==='#signup'){
   history.replaceState(null,'',location.pathname);
   if(!state.user)auth(true)
 }
 const invited=openAddress();
 if(activation&&!state.user)auth(true,activation);
 paintAccount();
 if(state.user)openTabs();
 route();presence(state);
 // Came from an invite without an account: the community is waiting after the sign-in.
 if(state.user&&!invited)try{const what=JSON.parse(sessionStorage.getItem('vi-club')||'null');sessionStorage.removeItem('vi-club');if(what)enterClub(what);else setTimeout(newsOnce,1200)}catch{}
 if(!state.user){
  setInterval(async()=>{if(!document.hidden){const data=await api('state');if(data.user)return location.reload();const old=JSON.stringify([state.access,state.labels]);state.looks=data.looks;presence(data);if(old!==JSON.stringify([state.access,state.labels]))route();else refresh()}},15000);
  return
 }
 live=new EventSource('/api/visocial/live');
 live.addEventListener('dm',e=>{
   const event=JSON.parse(e.data),box=$('dmThread');
   if(event.newMessage){if(disturbed())joinChime();if(!(dmWith===event.peer&&exploring==='messages'&&document.hasFocus()))notifyPrivate(nameOf(event.peer),event.peer)}
   dmRefresh();if(box?.peerId===event.peer)box.reloadDM()
 });
 live.addEventListener('hello',e=>{
   if(cutOff)lineBack();dmRefresh();$('dmThread')?.reloadDM();checkVersion();
   const {id,online,voice,playing={},moods={}}=JSON.parse(e.data);peer=id;toldAway=false;seeAccounts();resumeCall();setTimeout(offerCall,1500);presence({online,voice,playing,moods});checkAway();updateUnread();$('status').className='live';$('status').textContent=t('En direct');refresh()
 });
 live.addEventListener('settings',async()=>{
   if(sending)return;   // our own move: read again once the last one is saved
   // With many people, not everybody asks at the same instant.
   await new Promise(done=>setTimeout(done,Math.random()*state.online.length*2));
   const fresh=await api('state');
   if(sending)return;
   if(!fresh.user)return location.reload();
   state=fresh;adminButton();
   // A private call is in no list of channels: it stays (31/12/2026: making a community cut it).
   if(joined&&!callWith(joined)&&(!state.access.includes(joined)||state.locked.includes(joined)))await leave();
   // What is being written stays, unless the channel itself is gone.
   clubData.clear();route(state.access.includes(room));presence(state)
 });
 // Somebody came or left a community: only the numbers change.
 live.addEventListener('club',e=>{const now=JSON.parse(e.data),c=myClub(now.id);if(!c)return;Object.assign(c,now);if(place===c.id){clearTimeout(clubTimer);clubTimer=setTimeout(()=>loadClub(c.id),300+Math.random()*c.online*5);rooms()}});
 live.addEventListener('reactions',e=>{
   const update=JSON.parse(e.data);if(room!==update.room)return;
   const msg=messages.find(x=>x.id===update.id),row=$('posts').querySelector('[data-post="'+update.id+'"]');
   if(msg&&row){msg.reactions=update.items;paintReactions(row,msg,room)}
 });
 live.addEventListener('friends',e=>{
   const {list,asked}=JSON.parse(e.data);state.friends=list;paintWheel();
   if(asked){if(disturbed())joinChime();notify(dw('wants',asked));toast('VIceLink',dw('wants',asked),'messages','friend')}
   dmBadge();drawInbox();$('dmThread')?.heading()
 });
 live.addEventListener('event',e=>{
   const ev=JSON.parse(e.data),c=myClub(ev.club),title=(c?.name||homeName())+' · '+ew(ev.kind==='start'?'starts':'planned'),text=ev.name+(ev.kind==='start'?'':' · '+eventDate(ev.at));
   if((myOrder().mute||[]).includes(ev.club||0))return;if(disturbed())joinChime();notify(title+' : '+text);toast(title,text,c?clubHome(c).replace(/^#/,''):'explore','event-'+ev.id)
 });
 live.addEventListener('mods',e=>{state.mods=JSON.parse(e.data);if(exploring==='mods'&&!$('modal').open)modsPage();else drawBand()});
 live.addEventListener('maintenance',()=>location.reload());
 live.addEventListener('read',updateUnread);
 live.addEventListener('map',e=>{const {waiting}=JSON.parse(e.data);if(waiting!==undefined&&state.user?.role==='admin'){state.mapWaiting=waiting;bandDrawn='';rooms()}if(exploring==='map')$('explore').mapAgain?.()});
 live.addEventListener('favs',e=>{state.user.favs=JSON.parse(e.data).favs});
 live.addEventListener('order',e=>{const {order}=JSON.parse(e.data);if(JSON.stringify(order)!==JSON.stringify(state.user.order)&&!pendingOrder){state.user.order=order;seatsDrawn=bandDrawn='';rooms()}});
 live.addEventListener('change',e=>{if(clipOpen&&exploring==='clips'&&/^\{"room":"clips"/.test(e.data))$('explore').clipAgain?.().catch(()=>{});
   const change=JSON.parse(e.data),{post}=change,mine=change.author===state.user?.id,here=change.room===room;
   const hush=mutedIn(change.room);
   if(change.author&&!mine&&!hush&&disturbed())joinChime();
   if(change.everyone&&!mine&&!hush)called(change);
   else if(post&&!mine&&!hush&&(namesMe(post.body||'')||post.quote?.uid&&post.quote.uid===state.user?.id)){
     if(!(change.room===room&&document.hasFocus()))named.set(change.room,(named.get(change.room)||0)+1);
     called({...change,everyone:{name:post.name,text:post.body.slice(0,160)}})
   }
   // A new message comes with the news: it is added here, without asking the site for the whole list again.
   if(post&&!isForum(change.room)){
     if(!mine){
       const line=state.unread.find(x=>x.room===change.room&&!x.thread);
       if(line){line.n++;line.ping+=post.everyone}else state.unread.push({room:change.room,thread:0,n:1,ping:post.everyone});
     }
     if(here){revision++;addPost(post)}
     titleCount();return rooms()
   }
   updateUnread();if(here&&(!topic||!change.topic||change.topic===topic))refresh()
 });
 // Only what changed since the last time: who came, who left, and the voice rooms.
 live.addEventListener('now',e=>{
   const {on=[],off=[],voice,plays,moods}=JSON.parse(e.data),online=new Set(state.online),known=new Set(state.members.map(m=>m.name));
   if(moods){state.moods={...state.moods};for(const [name,mood] of Object.entries(moods))if(mood)state.moods[name]=mood;else delete state.moods[name]}
   if(plays){state.playing={...state.playing};for(const [name,mode] of Object.entries(plays))if(mode)state.playing[name]=mode;else delete state.playing[name];for(const box of document.querySelectorAll('.name-bits'))if(box.dataset.who in plays)fillBits(box)}
   for(const name of off)online.delete(name);
   for(const m of on){online.add(m.name);if(known.has(m.name))state.members.find(x=>x.name===m.name).home=m.home;else state.members.push(m)}
   presence({online:[...online],...(voice?{voice}:{})});ringCheck();
   // One of the two hangs up: the call ends for the other too.
   if(callWith(joined)){const there=state.voice.some(v=>v.room===joined&&v.id!==peer&&nameOf(callWith(joined))===v.name);if(there)callMet=joined;else if(callMet===joined&&!joining){callMet='';leave()}}else callMet='';
   $('dmThread')?.heading?.()
 });
 live.addEventListener('silenced',()=>{leave(false);notify(tr('Vocal coupé par la modération','Voice muted by staff'))});
 live.addEventListener('voiceOut',()=>{cutCall=null;try{localStorage.removeItem('vl-call')}catch{}leave(false);notify(outWord())});
 live.addEventListener('ring',e=>ringStart(JSON.parse(e.data)));
 live.addEventListener('refused',e=>{const {room:id,by}=JSON.parse(e.data);if(by===state.user.id){if(ringing?.id===id)ringEnd();return}if(joined===id){notify((nameOf(by)||'')+callw('said'));leave()}});
 live.addEventListener('linked',()=>document.querySelector('[data-linked]')?.again());
 live.addEventListener('profile',e=>{
   const {name,previous,uid,look}=JSON.parse(e.data);avatarVersion.set(name,Date.now());
   if(previous)delete state.looks[previous];if(look)state.looks[name]=look;
   if(previous&&previous!==name){
     if(state.user?.id===uid){state.user.name=name;paintAccount()}
     for(const m of messages)if(m.uid===uid)m.name=name;
     for(const m of state.members||[])if(m.name===previous)m.name=name;directory();postNodes.clear();if(!state.caps[room])refresh()
   }
   for(const node of document.querySelectorAll('[data-avatar]:not(#content *)'))if(node.dataset.avatar===name)node.replaceWith(avatar(name,node.tagName==='BUTTON'));
   for(const node of document.querySelectorAll('.post .author'))if(node.textContent===name)paint(node,name);
   directory()
 });
 live.addEventListener('signal',e=>signal(JSON.parse(e.data)).catch(()=>notify('Connexion audio impossible.')));
 // The line was cut (a restart of the site, the network): the call is taken up again by itself as soon as it is back.
 live.onerror=()=>{if(carried)noLine();if(joined)cutCall={room:joined,at:Date.now(),muted:!stream?.getAudioTracks()[0]?.enabled};peer=null;leave(false);$('status').textContent=t('Reconnexion…');$('status').className='';if(live.readyState===2)api('state').then(data=>{if(!data.user)location.reload()})}
}
// --- Tabs: several pages open together, kept on this device. A tab holds an address of VIceLink or, in the Windows app, a site.
const tabWords={
 fresh:['Nouvel onglet','New tab','Neuer Tab','Nueva pestaña','Nuova scheda','Новая вкладка'],close:['Fermer l’onglet','Close tab','Tab schließen','Cerrar pestaña','Chiudi scheda','Закрыть вкладку'],
 web:['Internet','Internet','Internet','Internet','Internet','Интернет'],full:['12 onglets au maximum. Ferme-en un.','12 tabs at most. Close one first.','Höchstens 12 Tabs. Schließe zuerst einen.','12 pestañas como máximo. Cierra una.','Massimo 12 schede. Chiudine una.','Не больше 12 вкладок. Закрой одну.'],
 hint:['Astuce : un clic avec la molette, ou Ctrl + clic, sur un salon ou une communauté l’ouvre dans un nouvel onglet.','Tip: middle-click, or Ctrl + click, on a channel or community to open it in a new tab.','Tipp: Mittelklick oder Strg + Klick auf einen Kanal oder eine Community öffnet sie in einem neuen Tab.','Consejo: haz clic con la rueda o Ctrl + clic en un canal o comunidad para abrirlo en otra pestaña.','Suggerimento: clic centrale o Ctrl + clic su un canale o una community per aprirlo in una nuova scheda.','Совет: клик колёсиком или Ctrl + клик по каналу или сообществу откроет его в новой вкладке.'],
 onlyApp:['L’onglet Internet existe dans l’application Windows.','The Internet tab is available in the Windows app.','Den Internet-Tab gibt es in der Windows-App.','La pestaña Internet está en la aplicación de Windows.','La scheda Internet è disponibile nell’app per Windows.','Вкладка «Интернет» есть в приложении для Windows.'],
 address:['Recherche ou adresse d’un site','Search or type an address','Suchen oder Adresse eingeben','Buscar o escribir una dirección','Cerca o scrivi un indirizzo','Поиск или адрес сайта'],go:['Ouvrir','Open','Öffnen','Abrir','Apri','Открыть'],
 back:['Page précédente','Back','Zurück','Atrás','Indietro','Назад'],next:['Page suivante','Forward','Vorwärts','Adelante','Avanti','Вперёд'],again:['Actualiser','Reload','Neu laden','Recargar','Ricarica','Обновить'],outside:['Ouvrir dans ton navigateur','Open in your browser','Im Browser öffnen','Abrir en tu navegador','Apri nel tuo browser','Открыть в браузере'],
 inside:['Ouvrir les liens dans VIceLink','Open links in VIceLink','Links in VIceLink öffnen','Abrir los enlaces en VIceLink','Apri i link in VIceLink','Открывать ссылки в VIceLink'],insideNote:['Les liens s’ouvrent dans un onglet Internet au lieu de ton navigateur.','Links open in an Internet tab instead of your browser.','Links öffnen sich in einem Internet-Tab statt in deinem Browser.','Los enlaces se abren en una pestaña Internet en lugar de tu navegador.','I link si aprono in una scheda Internet invece che nel tuo browser.','Ссылки открываются во вкладке «Интернет», а не в браузере.'],
 welcome:['Où veux-tu aller ?','Where do you want to go?','Wohin möchtest du?','¿Adónde quieres ir?','Dove vuoi andare?','Куда отправимся?']
};
const tw=key=>tabWords[key][Object.keys(locales).indexOf(locale)];
const maxTabs=12,webTabs=desktopApp&&!/ VIceLinkApp\/1\.[01]\./.test(navigator.userAgent);   // the first versions of the app cannot show a site
let tabs=null,tabOn=0,tabsDrawn='',webAt='',tabDrag=-1;
const clubHome=c=>(state.access.includes(lastRoom.get(c.id))?lastRoom.get(c.id):(c.rooms.find(r=>!r.cap)||c.rooms[0])?.id)||'explore';
const isPage=h=>typeof h==='string'&&/^[\w-]{1,60}(\/\d{1,12})?$/.test(h)&&!/^web\//.test(h);
// Not the channels of a place this account is not in, left there by another account on the same device.
const mayTab=h=>{const page=h.split('/')[0];return ['messages','explore','library','creations','play','lobbies','map'].includes(page)||state.access.includes(page)&&(!!clubIn(page)||inHome())};
const isSite=url=>typeof url==='string'&&/^https?:\/\/[^\s]+$/i.test(url)&&url.length<4000;
function keepTabs(){try{localStorage.setItem('vl-tabs-'+(state.user?.id||0),JSON.stringify({on:tabOn,list:tabs.map(x=>x.id?{id:x.id,url:x.url,title:x.title}:{h:x.h})}))}catch{}}
// Before the first page is shown: the tabs of the last time, unless a link asked for something else.
function openTabs(){
 let kept;try{kept=JSON.parse(localStorage.getItem('vl-tabs-'+(state.user?.id||0))||localStorage.getItem('vl-tabs'))}catch{}
 const list=Array.isArray(kept?.list)?kept.list.slice(0,maxTabs):[],on=list[kept?.on];
 tabs=list.filter(x=>x&&(x.id?webTabs&&Number.isInteger(x.id)&&x.id>0&&(!x.url||isSite(x.url)):isPage(x.h)&&mayTab(x.h))).map(x=>x.id?{id:x.id,url:x.url||'',title:String(x.title||'').slice(0,120)}:{h:x.h});
 tabOn=Math.max(0,tabs.indexOf(tabs.find(x=>on&&(x.id?x.id===on.id:x.h===on.h))));
 if(!tabs.length)tabs=[{h:'explore'}];
 if(webTabs)desktopApp.postMessage('WEB\tkeep\t'+tabs.filter(x=>x.id).map(x=>x.id).join(','));
 const asked=location.hash.slice(1),same=tabs.findIndex(x=>x.h===asked);
 if(asked&&same>=0&&tabs[tabOn].h!==asked)tabOn=same;
 else if(!asked&&!fromKept)atExplore();
 if(!asked)history.replaceState(null,'',location.pathname+location.search+'#'+tabAddress(tabs[tabOn]))
}
// VIceLink opens on Explore, in the tab that already shows it, else in one of its own. The other tabs stay.
function atExplore(){
 const at=tabs.findIndex(x=>x.h==='explore');
 if(at>=0)tabOn=at;else if(tabs.length===1&&tabs[0].h==='general')tabs[0].h='explore';else if(tabs.length<maxTabs){tabs.unshift({h:'explore'});tabOn=0}
}
const tabAddress=x=>x.id?'web/'+x.id:x.h;
const herePage=()=>exploring==='library'?location.hash.slice(1):exploring==='lobbies'?'lobbies':exploring==='play'?'play':exploring==='ports'?'ports':exploring==='map'?'map':exploring==='messages'?'messages'+(dmWith?'/'+dmWith:''):exploring==='clubs'?'explore':exploring==='mods'?(location.hash==='#map'?'map':'creations'):exploring==='clips'?'clips'+(clipOpen?'/'+clipOpen:''):room?room+(topic?'/'+topic:''):'explore';
function tabFace(x){
 if(x.id){let host='';try{host=new URL(x.url).hostname.replace(/^www\./,'')}catch{}return {name:x.title||host||tw('web'),face:()=>icon('globe'),n:0}}
 const [page,id]=x.h.split('/');
 if(page==='messages'){const row=id&&dmList.find(r=>r.id===Number(id));return {name:id&&nameOf(Number(id))||dmTitle(),face:()=>id&&nameOf(Number(id))?avatar(nameOf(Number(id)),false):icon('chatOn'),n:id?row?.unread||0:dmList.reduce((a,r)=>a+r.unread,0)+asksWaiting(),ping:true}}
 if(page==='explore')return {name:w('explore'),face:()=>icon('compass'),n:0};
 if(page==='map')return {name:pw_('title'),face:()=>icon('map'),n:0};
 if(page==='play')return {name:sw('title'),face:()=>icon('rack'),n:0};
 if(page==='ports')return {name:portsName(),face:()=>icon('pad'),n:0};
 if(page==='lobbies')return {name:lw('title'),face:()=>icon('volume'),n:0};
 if(page==='library')return {name:libraryTitle(),face:()=>icon('pad')};
 if(page==='creations')return {name:mw('title'),face:()=>icon('box'),n:(state.mods?.waiting||0)+(state.mods?.news||0)};
 const club=myClub(clubIn(page));return {name:label(page),face:()=>club?clubIcon(club):icon(state.caps[page]?'volume':'hash'),n:unreadIn(page),ping:pingIn(page),title:club?club.name+' · '+label(page):undefined}
}
function drawTabs(){
 const strip=$('tabs');if(!tabs)return;
 if(!hasGameMap()){
   for(let i=tabs.length-1;i>=0;i--)if(/^map(?:\/|$)/.test(tabs[i].h||'')){
     if(i===tabOn)tabs[i].h='creations';else{tabs.splice(i,1);if(i<tabOn)tabOn--}
   }
 }
 // The page changed under the current tab. From a site, one goes back to the tab that shows it, or to the last page.
 if(exploring!=='web'){
   const h=herePage();
   if(tabs[tabOn]?.id){const same=tabs.findIndex(x=>x.h===h),page=same>=0?same:tabs.findLastIndex(x=>x.h);if(page<0){tabs.splice(tabOn,0,{h})}else{tabOn=page;tabs[page].h=h}}
   else tabs[tabOn].h=h
 }
 strip.hidden=!state.user;if(accountsDrawn)drawAccounts();placeWeb();
 const faces=tabs.map(tabFace),now=JSON.stringify([locale,tabOn,faces.map((f,i)=>[f.name,f.n,!!f.ping,tabs[i].h,tabs[i].id,myClub(clubIn(tabs[i].h||''))?.version])]);
 if(now===tabsDrawn)return;tabsDrawn=now;keepTabs();
 strip.replaceChildren(...tabs.map((x,i)=>{
   const f=faces[i],box=el('div','','tab'+(i===tabOn?' active':'')),open=button('',()=>useTab(i),'tab-open'),close=button('×',()=>closeTab(i),'tab-close');
   open.append(f.face(),el('span',f.name));if(f.n&&i!==tabOn)open.append(badge(f.n,false));open.title=f.title||f.name;if(i===tabOn)open.setAttribute('aria-current','page');
   close.title=tw('close');close.setAttribute('aria-label',tw('close')+' · '+f.name);close.hidden=tabs.length<2;
   box.draggable=true;box.ondragstart=e=>{tabDrag=i;e.dataTransfer.effectAllowed='move'};box.ondragover=e=>{if(tabDrag>=0)e.preventDefault()};box.ondragend=()=>tabDrag=-1;
   box.ondrop=e=>{e.preventDefault();if(tabDrag<0||tabDrag===i)return;const on=tabs[tabOn],[moved]=tabs.splice(tabDrag,1);tabs.splice(i,0,moved);tabOn=tabs.indexOf(on);tabDrag=-1;drawTabs()};
   box.onauxclick=e=>{if(e.button===1&&tabs.length>1){e.preventDefault();closeTab(i)}};
   box.append(open,close);return box
 }));
 const plus=ico('','plus',newTab);plus.className='tab-plus';plus.title=tw('fresh');plus.setAttribute('aria-label',tw('fresh'));strip.append(plus);
 strip.querySelector('.active')?.scrollIntoView({block:'nearest',inline:'nearest'})
}
function useTab(i){
 if(!tabs[i])return;tabOn=i;const to='#'+tabAddress(tabs[i]);
 if(location.hash===to||!location.hash&&to==='#explore'){tabsDrawn='';if(tabs[i].id)webPage(tabs[i].id);else drawTabs()}else location.hash=to
}
function openTab(h){if(tabs.length>=maxTabs)return notify(tw('full'));tabs.splice(tabOn+1,0,{h});useTab(tabOn+1)}
function openSite(url=''){
 if(tabs.length>=maxTabs)return notify(tw('full'));
 tabs.splice(tabOn+1,0,{id:Math.max(0,...tabs.map(x=>x.id||0))+1,url,title:''});useTab(tabOn+1)
}
function closeTab(i){
 // Closing the tab of a lobby leaves it: said first.
 const lobby=myClub(clubIn((tabs[i]?.h||'').split('/')[0]));
 if(lobby?.brief&&joined&&clubIn(joined)===lobby.id&&!tabs.some((x,k)=>k!==i&&clubIn((x.h||'').split('/')[0])===lobby.id)){if(!confirm(lw('tab')))return;leave()}
 const [gone]=tabs.splice(i,1);if(gone.id&&webTabs)desktopApp.postMessage('WEB\tclose\t'+gone.id);
 if(!tabs.length)tabs=[{h:'explore'}];
 if(i<tabOn){tabOn--;return drawTabs()}
 if(i>tabOn)return drawTabs();
 useTab(Math.min(i,tabs.length-1))
}
function newTab(){
 const page=el('div','','tab-new'),grid=el('div','','tab-grid'),home=new Image();home.alt='';home.src=homeLogo();
 const add=(name,face,fn)=>{const b=button('',()=>{$('modal').close();fn()});b.append(face,el('span',name));grid.append(b)};
 if(webTabs)add(tw('web'),icon('globe'),()=>openSite());
 if(inHome())add(homeName(),home,()=>openTab('general'));add(dmTitle(),icon('chatOn'),()=>openTab('messages'));add(w('explore'),icon('compass'),()=>openTab('explore'));add(sw('title'),icon('rack'),()=>openTab('play'));add(mw('title'),icon('box'),()=>openTab('creations'));
 for(const c of state.clubs||[])add(c.name,clubIcon(c),()=>openTab(clubHome(c)));
 page.append(grid,el('p',tw('hint')));if(!webTabs)page.append(el('p',tw('onlyApp')));show(tw('fresh'),page)
}
// --- A site in a tab. The page draws the address bar; the app shows the site itself below it.
function siteOf(text){
 text=text.trim();if(/^https?:\/\//i.test(text))try{return new URL(text).href}catch{}
 if(/^[^\s/]+\.[a-z]{2,}(:\d+)?([/?#]\S*)?$/i.test(text))try{return new URL('https://'+text).href}catch{}
 return 'https://www.google.com/search?q='+encodeURIComponent(text)
}
function webPage(id){
 const at=tabs.findIndex(x=>x.id===id),x=tabs[at];tabOn=at;openShelf('web');
 const page=$('explore'),bar=el('div','','web-bar'),form=el('form','','search'),field=el('input'),box=el('div'),send=what=>()=>desktopApp.postMessage('WEB\t'+what+'\t'+id);
 page.dataset.drawn='web';box.id='webview';
 const tool=(key,what,fn)=>{const b=ico('',key,fn||send(what));b.title=tw(what);b.setAttribute('aria-label',tw(what));b.dataset.what=what;return b};
 field.id='web-address';field.maxLength=3000;field.required=true;field.placeholder=tw('address');field.setAttribute('aria-label',tw('address'));field.autocomplete='off';field.spellcheck=false;field.onfocus=()=>field.select();
 form.append(icon('globe'),field);const go=value=>{x.url=siteOf(value);x.title='';desktopApp.postMessage('WEB\tgo\t'+id+'\t'+x.url);tabsDrawn='';webPage(id)};
 form.onsubmit=e=>{e.preventDefault();if(field.value.trim())go(field.value)};
 bar.append(tool('back','back'),tool('next','next'),tool('again','again'),form,tool('link','outside',()=>window.open(x.url,'_blank','noopener')));
 page.replaceChildren(voiceBar,bar,box);
 if(!x.url){const start=el('form','','web-start'),q=el('input'),b=el('button',tw('go'),'primary');q.required=true;q.maxLength=3000;q.placeholder=tw('address');q.setAttribute('aria-label',tw('address'));start.append(el('h2',tw('welcome')),q,b);start.onsubmit=e=>{e.preventDefault();go(q.value)};box.append(start);setTimeout(()=>q.focus())}
 else desktopApp.postMessage('WEB\topen\t'+id+'\t'+x.url);
 webBar();webSize.disconnect();webSize.observe(box);rooms()
}
function webBar(){
 const x=tabs[tabOn],field=$('web-address');if(!field||!x?.id)return;
 if(document.activeElement!==field)field.value=x.url;
 for(const b of document.querySelectorAll('.web-bar button'))b.disabled=b.dataset.what==='back'?!x.back:b.dataset.what==='next'?!x.next:!x.url
}
// Tells the app where the site goes. It is hidden while a window of VIceLink is open, because it would cover it.
function placeWeb(){
 if(!webTabs||!tabs)return;
 const box=$('webview'),x=tabs[tabOn];document.body.classList.toggle('web',exploring==='web');let now='hide';
 if(exploring==='web'&&box&&x?.url&&!$('modal').open&&$('shade').hidden){const r=box.getBoundingClientRect(),d=devicePixelRatio;now=['show',x.id,...[r.left,r.top,r.width,r.height].map(v=>Math.round(v*d))].join('\t')}
 if(now!==webAt){webAt=now;desktopApp.postMessage('WEB\t'+now)}
}
const webSize=new ResizeObserver(placeWeb);
function webMessage([what,a,b,c,d,e]){
 if(!tabs)return;
 if(what==='new')return isSite(a)?openSite(a):undefined;
 const at=tabs.findIndex(x=>x.id===Number(a)),x=tabs[at];if(!x)return;
 if(what==='gone')return closeTab(at);
 if(what==='at'){if(isSite(b))x.url=b;x.title=(c||'').slice(0,120);x.back=d==='1';x.next=e==='1';drawTabs();if(at===tabOn)webBar()}
}
const tabKeys={t:()=>newTab(),w:()=>{if(tabs.length>1)closeTab(tabOn)},next:()=>useTab((tabOn+1)%tabs.length),prev:()=>useTab((tabOn+tabs.length-1)%tabs.length),l:()=>$('web-address')?.focus()};
if(desktopApp){
 window.addEventListener('resize',placeWeb);
 for(const [id,attributeFilter] of [['modal',['open']],['shade',['hidden']]])new MutationObserver(placeWeb).observe($(id),{attributes:true,attributeFilter});
 document.addEventListener('keydown',e=>{
   if(!e.ctrlKey||e.altKey||!state?.user||!tabs)return;
   const key=e.key==='Tab'?e.shiftKey?'prev':'next':e.shiftKey?'':e.key.toLowerCase();
   if(tabKeys[key]&&(key!=='l'||exploring==='web')){e.preventDefault();e.stopPropagation();tabKeys[key]()}
 },true);
 document.addEventListener('click',e=>{
   const a=e.target.closest?.('a[target=_blank]');
   if(webTabs&&a&&e.button===0&&isSite(a.href)&&localStorage.getItem('vl-links')==='inside'&&state?.user){e.preventDefault();$('modal').close();openSite(a.href)}
 })
}
// A channel, a community or a conversation in a new tab: middle button, or Ctrl and click.
const inNewTab=e=>{const at=e.target.closest?.('[data-tab]');if(!at||!state?.user||!tabs||matchMedia('(max-width:860px)').matches||(e.type==='click'?!(e.ctrlKey||e.metaKey):e.button!==1))return;e.preventDefault();e.stopPropagation();openTab(at.dataset.tab)};
document.addEventListener('click',inNewTab,true);document.addEventListener('auxclick',inNewTab,true);
document.addEventListener('mousedown',e=>{if(e.button===1&&e.target.closest?.('[data-tab],.tab'))e.preventDefault()});
// --- What waits for this person: the number on the icon of the app and in the title.
function waitingCount(){return [...named].reduce((n,[id,x])=>mutedIn(id)?n:n+x,0)+(state.unread||[]).reduce((n,x)=>mutedIn(x.room)?n:n+(x.ping||0),0)+dmList.reduce((n,r)=>n+r.unread,0)+asksWaiting()+(state.mods?.waiting||0)+(appNew?1:0)}
let badgeTold;
function titleCount(){
 if(room&&document.hasFocus())named.delete(room);
 const n=waitingCount(),dot=!n&&(state.unread||[]).some(x=>x.n&&!mutedIn(x.room));document.title=(n?'('+n+') ':'')+'VIceLink';
 if(desktopApp){const now=n?Math.min(n,99):dot?-1:0;if(now!==badgeTold){badgeTold=now;desktopApp.postMessage('BADGE\t'+now)}}
}
init();
