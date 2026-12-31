// How to create a VIceLink server with its VIceLink key. One text for the site's wiki and for VIceLink.
// Languages: fr, en, de, es, it, ru. Code lines are the same everywhere. Never put a real key here.
const hostGuide={
 zip:'/Vimp/Download/VIMP-Dedicated-Server-1.5.0.zip',
 cfg:'visocial_key = vi_...\nport = 30120\nmax_players = 32\npublic = 1\npassword =\nadmins = ',
 firewall:'netsh advfirewall firewall add rule name="VIceLink" dir=in action=allow protocol=TCP localport=30120',
 fr:{title:'Créer son serveur',intro:'Un serveur VIceLink tourne sur ton PC ou sur une machine louée, sans les fichiers du jeu. Une clé gratuite relie ce serveur à ton compte VIceLink.',
  need:'Il faut Windows 10, 11 ou Windows Server 2016 et plus, en 64 bits. Sous Linux, le serveur fonctionne avec Wine.',
  steps:[
   ['Crée ton compte VIceLink','Le compte est gratuit. Il sert à jouer en ligne et à gérer tes serveurs.','Ouvrir VIceLink'],
   ['Enregistre ton serveur','Dans VIceLink, ouvre Mes serveurs puis Nouveau serveur. Choisis le nom, le mode, la description et le nombre de places. Ces textes s’affichent dans la liste des serveurs.','Mes serveurs'],
   ['Génère la clé','Sur la fiche du serveur, clique sur Générer une clé et copie la ligne entière. Elle ne s’affiche qu’une fois. Si tu la perds, Renouveler en crée une autre et l’ancienne ne marche plus.'],
   ['Télécharge le serveur dédié','Décompresse l’archive dans un dossier à part, par exemple C:\\VIceLink-Server.','Télécharger le serveur'],
   ['Prépare server.cfg','Copie server.cfg.example, nomme la copie server.cfg et laisse-la à côté de Launch Server.exe. Remplace la ligne visocial_key par celle que tu as copiée, puis règle le port et les places. Pour admins, mets ton identifiant VIceLink.'],
   ['Ouvre le port TCP 30120','Autorise-le dans le pare-feu Windows avec cette commande, lancée en administrateur. Chez toi, redirige aussi ce port vers ton PC dans l’interface de ta box.'],
   ['Lance Start Server.bat','Le serveur vérifie la clé, puis démarre. Avec public = 1, il apparaît dans la liste des serveurs. Tes amis peuvent aussi entrer ton adresse IP publique suivie de :30120. Tape help dans la fenêtre pour voir les commandes.']],
  size:{title:'Machine conseillée',text:'Prends le nombre de joueurs présents en même temps. Ce sont des estimations faites à partir du code du serveur : aucun test avec autant de joueurs réels n’a encore eu lieu.',head:['Joueurs','Processeur','RAM','Envoi Internet','Où'],cores:'cœurs',gb:'Go',where:['PC chez toi, en fibre','PC avec bonne fibre, ou machine louée','Serveur dédié','Serveur dédié','Gros serveur dédié'],note:'Le débit compte le plus : chaque joueur reçoit les mouvements de tous ceux qui sont à moins de 450 m. Si tout le monde se regroupe à 256 ou plus, même ces machines peuvent saturer. Monte max_players par étapes et surveille le processeur et le réseau. Si tu joues sur le même PC, ajoute ce que demande le jeu.'},
  id:'Ton identifiant',done:'Fait',copy:'Copier',copied:'Copié',
  safe:'À garder privé',safeText:'Ne montre jamais ta clé, server.key ni server.cfg, même dans une capture. Sauvegarde server.cfg, server.id, server.key et bans.txt avant chaque mise à jour. Ces fichiers contiennent l’identité du serveur.',
  plans:'Places et clés',plansText:'Tout est gratuit. Chaque compte peut mettre jusqu’à 1024 joueurs par serveur et reçoit une clé. S’il t’en faut une autre, demande-la à l’équipe.',
  help:'Si le serveur ne démarre pas',
  faults:[['Missing visocial_key','La ligne est vide dans server.cfg. Colle la ligne complète copiée dans Mes serveurs.'],
   ['Invalid visocial_key format','La clé est coupée ou visocial_key = est écrit deux fois. Recopie la ligne une seule fois.'],
   ['HTTP 403','La clé a été renouvelée ou révoquée, ou le serveur a changé de machine sans son server.key. Remets l’ancien server.key, ou renouvelle la clé.'],
   ['STARTUP REFUSED … max_players','max_players dépasse la limite de ton compte. Baisse la valeur dans server.cfg.'],
   ['12175','Windows refuse la connexion HTTPS. Installe les mises à jour et vérifie la prise en charge de TLS 1.3.'],
   ['Absent de la liste','Vérifie public = 1 et l’ouverture du port TCP, puis attends environ 30 secondes.']]},
 en:{title:'Create your server',intro:'A VIceLink server runs on your PC or on a rented machine, without the game files. A free key links the server to your VIceLink account.',
  need:'You need 64-bit Windows 10, 11, or Windows Server 2016 or later. On Linux, the server runs under Wine.',
  steps:[
   ['Create your VIceLink account','The account is free. You use it to play online and to manage your servers.','Open VIceLink'],
   ['Register your server','In VIceLink, open My servers, then New server. Choose the name, mode, description and number of slots. Players see these texts in the server list.','My servers'],
   ['Generate the key','On the server card, click Generate key and copy the whole line. It is shown only once. If you lose it, Rotate key makes a new one and the old key stops working.'],
   ['Download the dedicated server','Extract the archive into its own folder, for example C:\\VIceLink-Server.','Download the server'],
   ['Prepare server.cfg','Copy server.cfg.example, name the copy server.cfg and keep it beside Launch Server.exe. Replace the visocial_key line with the one you copied, then set the port and slots. For admins, enter your VIceLink ID.'],
   ['Open TCP port 30120','Allow it in the Windows firewall with this command, run as administrator. At home, also forward this port to your PC in your router settings.'],
   ['Run Start Server.bat','The server checks the key, then starts. With public = 1, it appears in the server list. Friends can also enter your public IP address followed by :30120. Type help in the window to see the commands.']],
  size:{title:'Recommended machine',text:'Go by the number of players online at the same time. These are estimates based on the server code: no test with that many real players has been done yet.',head:['Players','Processor','RAM','Internet upload','Where'],cores:'cores',gb:'GB',where:['Your PC at home, on fibre','PC on good fibre, or a rented machine','Dedicated server','Dedicated server','Large dedicated server'],note:'Bandwidth matters most: each player receives the moves of everyone within 450 m. If everybody gathers in one place with 256 players or more, even these machines may saturate. Raise max_players step by step and watch the processor and the network. If you play on the same PC, add what the game needs.'},
  id:'Your ID',done:'Done',copy:'Copy',copied:'Copied',
  safe:'Keep private',safeText:'Never show your key, server.key or server.cfg, even in a screenshot. Back up server.cfg, server.id, server.key and bans.txt before each update. These files hold the server’s identity.',
  plans:'Slots and keys',plansText:'Everything is free. Each account can have up to 1024 players per server and gets one key. If you need another one, ask the team.',
  help:'If the server does not start',
  faults:[['Missing visocial_key','The line is empty in server.cfg. Paste the full line copied from My servers.'],
   ['Invalid visocial_key format','The key is cut short, or visocial_key = is written twice. Copy the line again, once.'],
   ['HTTP 403','The key was rotated or revoked, or the server moved to another machine without its server.key. Restore the original server.key or rotate the key.'],
   ['STARTUP REFUSED … max_players','max_players is above your account limit. Lower the value in server.cfg.'],
   ['12175','Windows refuses the HTTPS connection. Install updates and check TLS 1.3 support.'],
   ['Not in the list','Check public = 1 and that the TCP port is open, then wait about 30 seconds.']]},
 de:{title:'Eigenen Server erstellen',intro:'Ein VIceLink-Server läuft auf deinem PC oder einem gemieteten Rechner, ohne Spieldateien. Ein kostenloser Schlüssel verbindet ihn mit deinem VIceLink-Konto.',
  need:'Du brauchst Windows 10, 11 oder Windows Server 2016 und neuer in 64 Bit. Unter Linux läuft der Server mit Wine.',
  steps:[
   ['VIceLink-Konto erstellen','Das Konto ist kostenlos. Du brauchst es für das Online-Spiel und für deine Server.','VIceLink öffnen'],
   ['Server eintragen','Öffne in VIceLink Meine Server und dann Neuer Server. Wähle Name, Modus, Beschreibung und Plätze. Diese Texte stehen in der Serverliste.','Meine Server'],
   ['Schlüssel generieren','Klicke beim Server auf Schlüssel generieren und kopiere die ganze Zeile. Sie wird nur einmal angezeigt. Bei Verlust erstellst du einen neuen Schlüssel, der alte wird ungültig.'],
   ['Dedizierten Server herunterladen','Entpacke das Archiv in einen eigenen Ordner, zum Beispiel C:\\VIceLink-Server.','Server herunterladen'],
   ['server.cfg vorbereiten','Kopiere server.cfg.example, nenne die Kopie server.cfg und lass sie neben Launch Server.exe. Ersetze die Zeile visocial_key durch deine kopierte Zeile und stelle Port und Plätze ein. Bei admins trägst du deine VIceLink-ID ein.'],
   ['TCP-Port 30120 öffnen','Gib ihn mit diesem Befehl als Administrator in der Windows-Firewall frei. Zu Hause leitest du den Port auch im Router an deinen PC weiter.'],
   ['Start Server.bat starten','Der Server prüft den Schlüssel und startet. Mit public = 1 steht er in der Serverliste. Freunde können auch deine öffentliche IP-Adresse mit :30120 eingeben. Mit help siehst du die Befehle.']],
  size:{title:'Empfohlener Rechner',text:'Entscheidend ist, wie viele Spieler gleichzeitig online sind. Das sind Schätzungen anhand des Servercodes: Ein Test mit so vielen echten Spielern steht noch aus.',head:['Spieler','Prozessor','RAM','Internet-Upload','Wo'],cores:'Kerne',gb:'GB',where:['Dein PC zu Hause, mit Glasfaser','PC mit guter Glasfaser oder Mietserver','Dedizierter Server','Dedizierter Server','Großer dedizierter Server'],note:'Die Bandbreite zählt am meisten: Jeder Spieler empfängt die Bewegungen aller im Umkreis von 450 m. Wenn sich ab 256 Spielern alle an einem Ort treffen, können auch diese Rechner überlastet sein. Erhöhe max_players schrittweise und beobachte Prozessor und Netzwerk. Spielst du auf demselben PC, rechne den Bedarf des Spiels dazu.'},
  id:'Deine ID',done:'Erledigt',copy:'Kopieren',copied:'Kopiert',
  safe:'Privat halten',safeText:'Zeige niemals Schlüssel, server.key oder server.cfg, auch nicht auf Screenshots. Sichere server.cfg, server.id, server.key und bans.txt vor jedem Update. Sie enthalten die Identität des Servers.',
  plans:'Plätze und Schlüssel',plansText:'Alles ist kostenlos. Jedes Konto kann bis zu 1024 Spieler pro Server haben und erhält einen Schlüssel. Brauchst du noch einen, frag das Team.',
  help:'Wenn der Server nicht startet',
  faults:[['Missing visocial_key','Die Zeile in server.cfg ist leer. Füge die ganze Zeile aus Meine Server ein.'],
   ['Invalid visocial_key format','Der Schlüssel ist unvollständig oder visocial_key = steht doppelt da. Kopiere die Zeile noch einmal.'],
   ['HTTP 403','Der Schlüssel wurde erneuert oder widerrufen, oder der Server zog ohne server.key um. Stelle die alte server.key wieder her oder erneuere den Schlüssel.'],
   ['STARTUP REFUSED … max_players','max_players liegt über dem Limit deines Kontos. Senke den Wert in server.cfg.'],
   ['12175','Windows lehnt die HTTPS-Verbindung ab. Installiere Updates und prüfe TLS 1.3.'],
   ['Fehlt in der Liste','Prüfe public = 1 und den TCP-Port und warte etwa 30 Sekunden.']]},
 es:{title:'Crear tu servidor',intro:'Un servidor VIceLink funciona en tu PC o en una máquina alquilada, sin los archivos del juego. Una clave gratuita lo vincula a tu cuenta VIceLink.',
  need:'Necesitas Windows 10, 11 o Windows Server 2016 o posterior de 64 bits. En Linux funciona con Wine.',
  steps:[
   ['Crea tu cuenta VIceLink','La cuenta es gratuita. Sirve para jugar en línea y gestionar tus servidores.','Abrir VIceLink'],
   ['Registra tu servidor','En VIceLink abre Mis servidores y luego Nuevo servidor. Elige nombre, modo, descripción y plazas. Estos textos aparecen en la lista de servidores.','Mis servidores'],
   ['Genera la clave','En la ficha del servidor, pulsa Generar clave y copia la línea completa. Solo se muestra una vez. Si la pierdes, renuévala y la anterior dejará de funcionar.'],
   ['Descarga el servidor dedicado','Descomprime el archivo en una carpeta propia, por ejemplo C:\\VIceLink-Server.','Descargar el servidor'],
   ['Prepara server.cfg','Copia server.cfg.example, llama a la copia server.cfg y déjala junto a Launch Server.exe. Sustituye la línea visocial_key por la que copiaste y ajusta el puerto y las plazas. En admins pon tu ID de VIceLink.'],
   ['Abre el puerto TCP 30120','Autorízalo en el firewall de Windows con este comando, como administrador. En casa, redirige también el puerto hacia tu PC desde el router.'],
   ['Ejecuta Start Server.bat','El servidor comprueba la clave y arranca. Con public = 1 aparece en la lista. Tus amigos también pueden usar tu IP pública seguida de :30120. Escribe help en la ventana para ver los comandos.']],
  size:{title:'Máquina recomendada',text:'Cuenta los jugadores conectados a la vez. Son estimaciones hechas a partir del código del servidor: aún no se ha probado con tantos jugadores reales.',head:['Jugadores','Procesador','RAM','Subida de Internet','Dónde'],cores:'núcleos',gb:'GB',where:['Tu PC en casa, con fibra','PC con buena fibra o máquina alquilada','Servidor dedicado','Servidor dedicado','Gran servidor dedicado'],note:'El ancho de banda es lo más importante: cada jugador recibe los movimientos de todos los que están a menos de 450 m. Si todos se juntan con 256 jugadores o más, incluso estas máquinas pueden saturarse. Sube max_players poco a poco y vigila el procesador y la red. Si juegas en el mismo PC, suma lo que pide el juego.'},
  id:'Tu ID',done:'Hecho',copy:'Copiar',copied:'Copiado',
  safe:'Mantén en privado',safeText:'Nunca muestres tu clave, server.key ni server.cfg, tampoco en capturas. Guarda server.cfg, server.id, server.key y bans.txt antes de cada actualización. Contienen la identidad del servidor.',
  plans:'Plazas y claves',plansText:'Todo es gratis. Cada cuenta puede tener hasta 1024 jugadores por servidor y recibe una clave. Si necesitas otra, pídela al equipo.',
  help:'Si el servidor no arranca',
  faults:[['Missing visocial_key','La línea está vacía en server.cfg. Pega la línea completa de Mis servidores.'],
   ['Invalid visocial_key format','La clave está cortada o visocial_key = aparece dos veces. Copia la línea una sola vez.'],
   ['HTTP 403','La clave se renovó o revocó, o el servidor cambió de máquina sin su server.key. Restaura el server.key original o renueva la clave.'],
   ['STARTUP REFUSED … max_players','max_players supera el límite de tu cuenta. Reduce el valor en server.cfg.'],
   ['12175','Windows rechaza la conexión HTTPS. Instala las actualizaciones y comprueba TLS 1.3.'],
   ['No aparece en la lista','Comprueba public = 1 y el puerto TCP, y espera unos 30 segundos.']]},
 it:{title:'Creare il tuo server',intro:'Un server VIceLink gira sul tuo PC o su una macchina a noleggio, senza i file del gioco. Una chiave gratuita lo collega al tuo account VIceLink.',
  need:'Serve Windows 10, 11 o Windows Server 2016 e successivi a 64 bit. Su Linux il server funziona con Wine.',
  steps:[
   ['Crea il tuo account VIceLink','L’account è gratuito. Serve per giocare online e gestire i tuoi server.','Apri VIceLink'],
   ['Registra il server','In VIceLink apri I miei server, poi Nuovo server. Scegli nome, modalità, descrizione e posti. Questi testi appaiono nell’elenco dei server.','I miei server'],
   ['Genera la chiave','Nella scheda del server premi Genera chiave e copia l’intera riga. Appare una sola volta. Se la perdi, rinnovala e quella vecchia smette di funzionare.'],
   ['Scarica il server dedicato','Estrai l’archivio in una cartella a parte, per esempio C:\\VIceLink-Server.','Scarica il server'],
   ['Prepara server.cfg','Copia server.cfg.example, chiama la copia server.cfg e lasciala accanto a Launch Server.exe. Sostituisci la riga visocial_key con quella copiata, poi imposta porta e posti. In admins inserisci il tuo ID VIceLink.'],
   ['Apri la porta TCP 30120','Autorizzala nel firewall di Windows con questo comando, come amministratore. A casa inoltra la porta al tuo PC anche nel router.'],
   ['Avvia Start Server.bat','Il server controlla la chiave e si avvia. Con public = 1 appare nell’elenco. Gli amici possono anche inserire il tuo IP pubblico seguito da :30120. Scrivi help nella finestra per vedere i comandi.']],
  size:{title:'Macchina consigliata',text:'Conta i giocatori collegati nello stesso momento. Sono stime basate sul codice del server: non è ancora stato fatto un test con così tanti giocatori reali.',head:['Giocatori','Processore','RAM','Upload Internet','Dove'],cores:'core',gb:'GB',where:['Il tuo PC a casa, con fibra','PC con buona fibra o macchina a noleggio','Server dedicato','Server dedicato','Grande server dedicato'],note:'La banda conta più di tutto: ogni giocatore riceve i movimenti di chi si trova entro 450 m. Se tutti si radunano con 256 giocatori o più, anche queste macchine possono saturarsi. Aumenta max_players a tappe e controlla processore e rete. Se giochi sullo stesso PC, aggiungi ciò che richiede il gioco.'},
  id:'Il tuo ID',done:'Fatto',copy:'Copia',copied:'Copiato',
  safe:'Da tenere privato',safeText:'Non mostrare mai chiave, server.key o server.cfg, nemmeno in una schermata. Salva server.cfg, server.id, server.key e bans.txt prima di ogni aggiornamento. Contengono l’identità del server.',
  plans:'Posti e chiavi',plansText:'È tutto gratis. Ogni account può avere fino a 1024 giocatori per server e riceve una chiave. Se te ne serve un’altra, chiedila al team.',
  help:'Se il server non si avvia',
  faults:[['Missing visocial_key','La riga è vuota in server.cfg. Incolla la riga completa copiata da I miei server.'],
   ['Invalid visocial_key format','La chiave è incompleta o visocial_key = è scritto due volte. Copia la riga una sola volta.'],
   ['HTTP 403','La chiave è stata rinnovata o revocata, oppure il server ha cambiato macchina senza server.key. Ripristina il server.key originale o rinnova la chiave.'],
   ['STARTUP REFUSED … max_players','max_players supera il limite del tuo account. Riduci il valore in server.cfg.'],
   ['12175','Windows rifiuta la connessione HTTPS. Installa gli aggiornamenti e verifica TLS 1.3.'],
   ['Assente dall’elenco','Controlla public = 1 e la porta TCP, poi attendi circa 30 secondi.']]},
 ru:{title:'Как создать свой сервер',intro:'Сервер VIceLink работает на вашем ПК или арендованной машине без файлов игры. Бесплатный ключ связывает его с аккаунтом VIceLink.',
  need:'Нужна 64-битная Windows 10, 11 или Windows Server 2016 и новее. В Linux сервер работает через Wine.',
  steps:[
   ['Создайте аккаунт VIceLink','Аккаунт бесплатный. Он нужен для сетевой игры и управления серверами.','Открыть VIceLink'],
   ['Зарегистрируйте сервер','В VIceLink откройте «Мои серверы», затем «Новый сервер». Укажите название, режим, описание и число мест. Эти данные видны в списке серверов.','Мои серверы'],
   ['Создайте ключ','В карточке сервера создайте ключ и скопируйте всю строку. Она показывается один раз. Если ключ потерян, обновите его. Старый перестанет работать.'],
   ['Скачайте выделенный сервер','Распакуйте архив в отдельную папку, например C:\\VIceLink-Server.','Скачать сервер'],
   ['Подготовьте server.cfg','Скопируйте server.cfg.example, назовите копию server.cfg и оставьте её рядом с Launch Server.exe. Замените строку visocial_key скопированной, задайте порт и число мест. В admins укажите свой ID VIceLink.'],
   ['Откройте TCP-порт 30120','Разрешите его в брандмауэре Windows этой командой от имени администратора. Дома также перенаправьте порт на свой ПК в роутере.'],
   ['Запустите Start Server.bat','Сервер проверит ключ и запустится. При public = 1 он появится в списке. Друзья могут ввести ваш публичный IP-адрес с :30120. Команда help в окне покажет список команд.']],
  size:{title:'Рекомендуемая машина',text:'Считайте игроков, которые в сети одновременно. Это оценки по коду сервера: испытаний с таким числом реальных игроков ещё не было.',head:['Игроки','Процессор','ОЗУ','Отдача в интернет','Где'],cores:'ядер',gb:'ГБ',where:['Ваш домашний ПК с оптикой','ПК с хорошей оптикой или арендованная машина','Выделенный сервер','Выделенный сервер','Мощный выделенный сервер'],note:'Важнее всего канал: каждый игрок получает движения всех, кто находится ближе 450 м. Если при 256 игроках и более все соберутся в одном месте, даже эти машины могут не справиться. Повышайте max_players постепенно и следите за процессором и сетью. Если вы играете на том же ПК, прибавьте требования игры.'},
  id:'Ваш ID',done:'Готово',copy:'Копировать',copied:'Скопировано',
  safe:'Храните в тайне',safeText:'Никогда не показывайте ключ, server.key и server.cfg, даже на скриншотах. Перед обновлением сохраняйте server.cfg, server.id, server.key и bans.txt. В них хранится личность сервера.',
  plans:'Места и ключи',plansText:'Всё бесплатно. Каждый аккаунт может принимать до 1024 игроков на сервер и получает один ключ. Если нужен ещё один, напишите команде.',
  help:'Если сервер не запускается',
  faults:[['Missing visocial_key','Строка в server.cfg пуста. Вставьте полную строку из раздела «Мои серверы».'],
   ['Invalid visocial_key format','Ключ обрезан или visocial_key = написан дважды. Скопируйте строку один раз.'],
   ['HTTP 403','Ключ обновлён или отозван, либо сервер перенесён без server.key. Верните исходный server.key или обновите ключ.'],
   ['STARTUP REFUSED … max_players','max_players превышает лимит аккаунта. Уменьшите значение в server.cfg.'],
   ['12175','Windows отклоняет HTTPS-соединение. Установите обновления и проверьте поддержку TLS 1.3.'],
   ['Нет в списке','Проверьте public = 1 и TCP-порт, затем подождите около 30 секунд.']]}
};
// Estimates, not measured under load: about 20 moves a second of 200 bytes to each player within 450 m (server.cpp, RelayPos).
// Players, processor cores, GB of RAM, upload.
const hostSizes=[['32',2,4,'50 Mbit/s'],['64',4,8,'200 Mbit/s'],['128',6,16,'1 Gbit/s'],['256',8,32,'1 Gbit/s'],['1024',16,64,'10 Gbit/s']];
// options: done (step numbers already finished), account (vi:...), open (step number → function or address)
function renderHostGuide(box,language,options={}){
 const g=hostGuide[language]||hostGuide.en;
 const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
 const code=text=>{
   const wrap=make('div','','hg-code'),copy=make('button',g.copy);copy.type='button';
   copy.onclick=async()=>{try{await navigator.clipboard.writeText(text);copy.textContent=g.copied;setTimeout(()=>copy.textContent=g.copy,1800)}catch{}};
   wrap.append(make('pre',text),copy);return wrap
 };
 const list=make('ol','','hg-steps');
 g.steps.forEach(([title,text,action],i)=>{
   const step=i+1,item=make('li'),done=options.done?.includes(step),body=make('div');
   item.append(make('span',done?'✓':String(step),'hg-n'),body);
   if(done){item.className='done';item.firstChild.title=g.done}
   body.append(make('h4',title),make('p',text));
   if(step===5){
     body.append(code(hostGuide.cfg+(options.account||'vi:...')));
     if(options.account)body.append(make('p',g.id+' : '+options.account,'hg-id'))
   }
   if(step===6)body.append(code(hostGuide.firewall));
   const target=options.open?.[step]??{1:'/visocial#signup',2:'/visocial#hosts',4:options.zip||hostGuide.zip}[step];
   if(action&&!(done&&step===1)){
     const link=make(typeof target==='function'?'button':'a',action,'hg-go');
     if(typeof target==='function'){link.type='button';link.onclick=target}else link.href=target;
     body.append(link)
   }
   list.append(item)
 });
 const size=make('section','','hg-size'),table=make('table'),top=make('tr');
 for(const h of g.size.head){const c=make('th',h);c.scope='col';top.append(c)}
 table.append(make('thead'),make('tbody'));table.tHead.append(top);
 hostSizes.forEach(([n,cores,ram,up],i)=>{
   const row=make('tr'),first=make('th','≤ '+n);first.scope='row';row.append(first);
   [cores+' '+g.size.cores,ram+' '+g.size.gb,up,g.size.where[i]].forEach((x,k)=>{const c=make('td',x);c.dataset.name=g.size.head[k+1];row.append(c)});
   table.tBodies[0].append(row)
 });
 size.append(make('h4',g.size.title),make('p',g.size.text),table,make('p',g.size.note));
 const notes=make('div','','hg-notes');
 for(const [title,text] of [[g.safe,g.safeText],[g.plans,g.plansText]]){const n=make('section');n.append(make('h4',title),make('p',text));notes.append(n)}
 const help=make('details','','hg-help'),faults=make('dl');
 for(const [error,fix] of g.faults)faults.append(make('dt',error),make('dd',fix));
 help.append(make('summary',g.help),faults);
 box.replaceChildren(make('p',g.intro,'hg-intro'),make('p',g.need),size,list,notes,help)
}
