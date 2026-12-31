import {DatabaseSync} from 'node:sqlite';
import {verify,createPublicKey,randomBytes,createHash,timingSafeEqual,scrypt,createHmac,createCipheriv,createDecipheriv} from 'node:crypto';
import {promisify} from 'node:util';
import {mkdirSync,readFileSync,writeFileSync,existsSync,statSync,rmSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';
import gameList from './games.mjs';
import modShelf,{bigShelf,bigRef,dmShelf} from './modshelf.mjs';
import linkShelf from './links.mjs';
import botShelf,{botActions} from './bots.mjs';

const localKey=new URL('./visocial-giphy.key',import.meta.url);
const keyFile=existsSync(new URL('./www/index.html',import.meta.url))&&existsSync(localKey)
  ?localKey:new URL('../visocial-giphy.key',import.meta.url);
const giphyKey=process.env.VISOCIAL_GIPHY_KEY||(existsSync(keyFile)?readFileSync(keyFile,'utf8').trim():'');
// Unicode 18 emoji-test.txt, © 2026 Unicode, Inc. https://www.unicode.org/license.txt
const emojiList=[["😀","grinning face","Smileys & Emotion"],["😃","grinning face with big eyes","Smileys & Emotion"],["😄","grinning face with smiling eyes","Smileys & Emotion"],["😁","beaming face with smiling eyes","Smileys & Emotion"],["😆","grinning squinting face","Smileys & Emotion"],["😅","grinning face with sweat","Smileys & Emotion"],["🤣","rolling on the floor laughing","Smileys & Emotion"],["😂","face with tears of joy","Smileys & Emotion"],["🙂","slightly smiling face","Smileys & Emotion"],["🙃","upside-down face","Smileys & Emotion"],["🫠","melting face","Smileys & Emotion"],["🫫","cracking face","Smileys & Emotion"],["😉","winking face","Smileys & Emotion"],["😊","smiling face with smiling eyes","Smileys & Emotion"],["😇","smiling face with halo","Smileys & Emotion"],["🥰","smiling face with hearts","Smileys & Emotion"],["😍","smiling face with heart-eyes","Smileys & Emotion"],["🤩","star-struck","Smileys & Emotion"],["😘","face blowing a kiss","Smileys & Emotion"],["😗","kissing face","Smileys & Emotion"],["☺️","smiling face","Smileys & Emotion"],["😚","kissing face with closed eyes","Smileys & Emotion"],["😙","kissing face with smiling eyes","Smileys & Emotion"],["🥲","smiling face with tear","Smileys & Emotion"],["😋","face savoring food","Smileys & Emotion"],["😛","face with tongue","Smileys & Emotion"],["😜","winking face with tongue","Smileys & Emotion"],["🤪","zany face","Smileys & Emotion"],["😝","squinting face with tongue","Smileys & Emotion"],["🤑","money-mouth face","Smileys & Emotion"],["🤗","smiling face with open hands","Smileys & Emotion"],["🤭","face with hand over mouth","Smileys & Emotion"],["🫢","face with open eyes and hand over mouth","Smileys & Emotion"],["🫣","face with peeking eye","Smileys & Emotion"],["🤫","shushing face","Smileys & Emotion"],["🤔","thinking face","Smileys & Emotion"],["🫡","saluting face","Smileys & Emotion"],["🤐","zipper-mouth face","Smileys & Emotion"],["🤨","face with raised eyebrow","Smileys & Emotion"],["😐","neutral face","Smileys & Emotion"],["😑","expressionless face","Smileys & Emotion"],["😶","face without mouth","Smileys & Emotion"],["🫥","dotted line face","Smileys & Emotion"],["😶‍🌫️","face in clouds","Smileys & Emotion"],["😏","smirking face","Smileys & Emotion"],["😒","unamused face","Smileys & Emotion"],["🙄","face with rolling eyes","Smileys & Emotion"],["😬","grimacing face","Smileys & Emotion"],["😮‍💨","face exhaling","Smileys & Emotion"],["🤥","lying face","Smileys & Emotion"],["🫨","shaking face","Smileys & Emotion"],["🙂‍↔️","head shaking horizontally","Smileys & Emotion"],["🙂‍↕️","head shaking vertically","Smileys & Emotion"],["😌","relieved face","Smileys & Emotion"],["😔","pensive face","Smileys & Emotion"],["😪","sleepy face","Smileys & Emotion"],["🤤","drooling face","Smileys & Emotion"],["😴","sleeping face","Smileys & Emotion"],["🫩","face with bags under eyes","Smileys & Emotion"],["😷","face with medical mask","Smileys & Emotion"],["🤒","face with thermometer","Smileys & Emotion"],["🤕","face with head-bandage","Smileys & Emotion"],["🤢","nauseated face","Smileys & Emotion"],["🤮","face vomiting","Smileys & Emotion"],["🤧","sneezing face","Smileys & Emotion"],["🥵","hot face","Smileys & Emotion"],["🥶","cold face","Smileys & Emotion"],["🥴","woozy face","Smileys & Emotion"],["😵","face with crossed-out eyes","Smileys & Emotion"],["😵‍💫","face with spiral eyes","Smileys & Emotion"],["🤯","exploding head","Smileys & Emotion"],["🤠","cowboy hat face","Smileys & Emotion"],["🥳","partying face","Smileys & Emotion"],["🥸","disguised face","Smileys & Emotion"],["😎","smiling face with sunglasses","Smileys & Emotion"],["🤓","nerd face","Smileys & Emotion"],["🧐","face with monocle","Smileys & Emotion"],["😕","confused face","Smileys & Emotion"],["🫤","face with diagonal mouth","Smileys & Emotion"],["😟","worried face","Smileys & Emotion"],["🙁","slightly frowning face","Smileys & Emotion"],["☹️","frowning face","Smileys & Emotion"],["😮","face with open mouth","Smileys & Emotion"],["😯","hushed face","Smileys & Emotion"],["😲","astonished face","Smileys & Emotion"],["😳","flushed face","Smileys & Emotion"],["🫪","distorted face","Smileys & Emotion"],["🥺","pleading face","Smileys & Emotion"],["🥹","face holding back tears","Smileys & Emotion"],["😦","frowning face with open mouth","Smileys & Emotion"],["😧","anguished face","Smileys & Emotion"],["😨","fearful face","Smileys & Emotion"],["😰","anxious face with sweat","Smileys & Emotion"],["😥","sad but relieved face","Smileys & Emotion"],["😢","crying face","Smileys & Emotion"],["😭","loudly crying face","Smileys & Emotion"],["😱","face screaming in fear","Smileys & Emotion"],["😖","confounded face","Smileys & Emotion"],["😣","persevering face","Smileys & Emotion"],["😞","disappointed face","Smileys & Emotion"],["😓","downcast face with sweat","Smileys & Emotion"],["😩","weary face","Smileys & Emotion"],["😫","tired face","Smileys & Emotion"],["🥱","yawning face","Smileys & Emotion"],["😤","face with steam from nose","Smileys & Emotion"],["😡","enraged face","Smileys & Emotion"],["😠","angry face","Smileys & Emotion"],["🤬","face with symbols on mouth","Smileys & Emotion"],["😈","smiling face with horns","Smileys & Emotion"],["👿","angry face with horns","Smileys & Emotion"],["💀","skull","Smileys & Emotion"],["☠️","skull and crossbones","Smileys & Emotion"],["💩","pile of poo","Smileys & Emotion"],["🤡","clown face","Smileys & Emotion"],["👹","ogre","Smileys & Emotion"],["👺","goblin","Smileys & Emotion"],["👻","ghost","Smileys & Emotion"],["👽","alien","Smileys & Emotion"],["👾","alien monster","Smileys & Emotion"],["🤖","robot","Smileys & Emotion"],["😺","grinning cat","Smileys & Emotion"],["😸","grinning cat with smiling eyes","Smileys & Emotion"],["😹","cat with tears of joy","Smileys & Emotion"],["😻","smiling cat with heart-eyes","Smileys & Emotion"],["😼","cat with wry smile","Smileys & Emotion"],["😽","kissing cat","Smileys & Emotion"],["🙀","weary cat","Smileys & Emotion"],["😿","crying cat","Smileys & Emotion"],["😾","pouting cat","Smileys & Emotion"],["🙈","see-no-evil monkey","Smileys & Emotion"],["🙉","hear-no-evil monkey","Smileys & Emotion"],["🙊","speak-no-evil monkey","Smileys & Emotion"],["💌","love letter","Smileys & Emotion"],["💘","heart with arrow","Smileys & Emotion"],["💝","heart with ribbon","Smileys & Emotion"],["💖","sparkling heart","Smileys & Emotion"],["💗","growing heart","Smileys & Emotion"],["💓","beating heart","Smileys & Emotion"],["💞","revolving hearts","Smileys & Emotion"],["💕","two hearts","Smileys & Emotion"],["💟","heart decoration","Smileys & Emotion"],["❣️","heart exclamation","Smileys & Emotion"],["💔","broken heart","Smileys & Emotion"],["❤️‍🔥","heart on fire","Smileys & Emotion"],["❤️‍🩹","mending heart","Smileys & Emotion"],["❤️","red heart","Smileys & Emotion"],["🩷","pink heart","Smileys & Emotion"],["🧡","orange heart","Smileys & Emotion"],["💛","yellow heart","Smileys & Emotion"],["💚","green heart","Smileys & Emotion"],["💙","blue heart","Smileys & Emotion"],["🩵","light blue heart","Smileys & Emotion"],["💜","purple heart","Smileys & Emotion"],["🤎","brown heart","Smileys & Emotion"],["🖤","black heart","Smileys & Emotion"],["🩶","grey heart","Smileys & Emotion"],["🤍","white heart","Smileys & Emotion"],["💋","kiss mark","Smileys & Emotion"],["💯","hundred points","Smileys & Emotion"],["💢","anger symbol","Smileys & Emotion"],["🫯","fight cloud","Smileys & Emotion"],["💥","collision","Smileys & Emotion"],["💫","dizzy","Smileys & Emotion"],["💦","sweat droplets","Smileys & Emotion"],["💨","dashing away","Smileys & Emotion"],["🕳️","hole","Smileys & Emotion"],["💬","speech balloon","Smileys & Emotion"],["👁️‍🗨️","eye in speech bubble","Smileys & Emotion"],["🗨️","left speech bubble","Smileys & Emotion"],["🗯️","right anger bubble","Smileys & Emotion"],["💭","thought balloon","Smileys & Emotion"],["💤","ZZZ","Smileys & Emotion"],["👋","waving hand","People & Body"],["👋🏻","waving hand: light skin tone","People & Body"],["👋🏼","waving hand: medium-light skin tone","People & Body"],["👋🏽","waving hand: medium skin tone","People & Body"],["👋🏾","waving hand: medium-dark skin tone","People & Body"],["👋🏿","waving hand: dark skin tone","People & Body"],["🤚","raised back of hand","People & Body"],["🤚🏻","raised back of hand: light skin tone","People & Body"],["🤚🏼","raised back of hand: medium-light skin tone","People & Body"],["🤚🏽","raised back of hand: medium skin tone","People & Body"],["🤚🏾","raised back of hand: medium-dark skin tone","People & Body"],["🤚🏿","raised back of hand: dark skin tone","People & Body"],["🖐️","hand with fingers splayed","People & Body"],["🖐🏻","hand with fingers splayed: light skin tone","People & Body"],["🖐🏼","hand with fingers splayed: medium-light skin tone","People & Body"],["🖐🏽","hand with fingers splayed: medium skin tone","People & Body"],["🖐🏾","hand with fingers splayed: medium-dark skin tone","People & Body"],["🖐🏿","hand with fingers splayed: dark skin tone","People & Body"],["✋","raised hand","People & Body"],["✋🏻","raised hand: light skin tone","People & Body"],["✋🏼","raised hand: medium-light skin tone","People & Body"],["✋🏽","raised hand: medium skin tone","People & Body"],["✋🏾","raised hand: medium-dark skin tone","People & Body"],["✋🏿","raised hand: dark skin tone","People & Body"],["🖖","vulcan salute","People & Body"],["🖖🏻","vulcan salute: light skin tone","People & Body"],["🖖🏼","vulcan salute: medium-light skin tone","People & Body"],["🖖🏽","vulcan salute: medium skin tone","People & Body"],["🖖🏾","vulcan salute: medium-dark skin tone","People & Body"],["🖖🏿","vulcan salute: dark skin tone","People & Body"],["🫱","rightwards hand","People & Body"],["🫱🏻","rightwards hand: light skin tone","People & Body"],["🫱🏼","rightwards hand: medium-light skin tone","People & Body"],["🫱🏽","rightwards hand: medium skin tone","People & Body"],["🫱🏾","rightwards hand: medium-dark skin tone","People & Body"],["🫱🏿","rightwards hand: dark skin tone","People & Body"],["🫲","leftwards hand","People & Body"],["🫲🏻","leftwards hand: light skin tone","People & Body"],["🫲🏼","leftwards hand: medium-light skin tone","People & Body"],["🫲🏽","leftwards hand: medium skin tone","People & Body"],["🫲🏾","leftwards hand: medium-dark skin tone","People & Body"],["🫲🏿","leftwards hand: dark skin tone","People & Body"],["🫳","palm down hand","People & Body"],["🫳🏻","palm down hand: light skin tone","People & Body"],["🫳🏼","palm down hand: medium-light skin tone","People & Body"],["🫳🏽","palm down hand: medium skin tone","People & Body"],["🫳🏾","palm down hand: medium-dark skin tone","People & Body"],["🫳🏿","palm down hand: dark skin tone","People & Body"],["🫴","palm up hand","People & Body"],["🫴🏻","palm up hand: light skin tone","People & Body"],["🫴🏼","palm up hand: medium-light skin tone","People & Body"],["🫴🏽","palm up hand: medium skin tone","People & Body"],["🫴🏾","palm up hand: medium-dark skin tone","People & Body"],["🫴🏿","palm up hand: dark skin tone","People & Body"],["🫷","leftwards pushing hand","People & Body"],["🫷🏻","leftwards pushing hand: light skin tone","People & Body"],["🫷🏼","leftwards pushing hand: medium-light skin tone","People & Body"],["🫷🏽","leftwards pushing hand: medium skin tone","People & Body"],["🫷🏾","leftwards pushing hand: medium-dark skin tone","People & Body"],["🫷🏿","leftwards pushing hand: dark skin tone","People & Body"],["🫸","rightwards pushing hand","People & Body"],["🫸🏻","rightwards pushing hand: light skin tone","People & Body"],["🫸🏼","rightwards pushing hand: medium-light skin tone","People & Body"],["🫸🏽","rightwards pushing hand: medium skin tone","People & Body"],["🫸🏾","rightwards pushing hand: medium-dark skin tone","People & Body"],["🫸🏿","rightwards pushing hand: dark skin tone","People & Body"],["👌","OK hand","People & Body"],["👌🏻","OK hand: light skin tone","People & Body"],["👌🏼","OK hand: medium-light skin tone","People & Body"],["👌🏽","OK hand: medium skin tone","People & Body"],["👌🏾","OK hand: medium-dark skin tone","People & Body"],["👌🏿","OK hand: dark skin tone","People & Body"],["🤌","pinched fingers","People & Body"],["🤌🏻","pinched fingers: light skin tone","People & Body"],["🤌🏼","pinched fingers: medium-light skin tone","People & Body"],["🤌🏽","pinched fingers: medium skin tone","People & Body"],["🤌🏾","pinched fingers: medium-dark skin tone","People & Body"],["🤌🏿","pinched fingers: dark skin tone","People & Body"],["🤏","pinching hand","People & Body"],["🤏🏻","pinching hand: light skin tone","People & Body"],["🤏🏼","pinching hand: medium-light skin tone","People & Body"],["🤏🏽","pinching hand: medium skin tone","People & Body"],["🤏🏾","pinching hand: medium-dark skin tone","People & Body"],["🤏🏿","pinching hand: dark skin tone","People & Body"],["✌️","victory hand","People & Body"],["✌🏻","victory hand: light skin tone","People & Body"],["✌🏼","victory hand: medium-light skin tone","People & Body"],["✌🏽","victory hand: medium skin tone","People & Body"],["✌🏾","victory hand: medium-dark skin tone","People & Body"],["✌🏿","victory hand: dark skin tone","People & Body"],["🤞","crossed fingers","People & Body"],["🤞🏻","crossed fingers: light skin tone","People & Body"],["🤞🏼","crossed fingers: medium-light skin tone","People & Body"],["🤞🏽","crossed fingers: medium skin tone","People & Body"],["🤞🏾","crossed fingers: medium-dark skin tone","People & Body"],["🤞🏿","crossed fingers: dark skin tone","People & Body"],["🫰","hand with index finger and thumb crossed","People & Body"],["🫰🏻","hand with index finger and thumb crossed: light skin tone","People & Body"],["🫰🏼","hand with index finger and thumb crossed: medium-light skin tone","People & Body"],["🫰🏽","hand with index finger and thumb crossed: medium skin tone","People & Body"],["🫰🏾","hand with index finger and thumb crossed: medium-dark skin tone","People & Body"],["🫰🏿","hand with index finger and thumb crossed: dark skin tone","People & Body"],["🤟","love-you gesture","People & Body"],["🤟🏻","love-you gesture: light skin tone","People & Body"],["🤟🏼","love-you gesture: medium-light skin tone","People & Body"],["🤟🏽","love-you gesture: medium skin tone","People & Body"],["🤟🏾","love-you gesture: medium-dark skin tone","People & Body"],["🤟🏿","love-you gesture: dark skin tone","People & Body"],["🤘","sign of the horns","People & Body"],["🤘🏻","sign of the horns: light skin tone","People & Body"],["🤘🏼","sign of the horns: medium-light skin tone","People & Body"],["🤘🏽","sign of the horns: medium skin tone","People & Body"],["🤘🏾","sign of the horns: medium-dark skin tone","People & Body"],["🤘🏿","sign of the horns: dark skin tone","People & Body"],["🤙","call me hand","People & Body"],["🤙🏻","call me hand: light skin tone","People & Body"],["🤙🏼","call me hand: medium-light skin tone","People & Body"],["🤙🏽","call me hand: medium skin tone","People & Body"],["🤙🏾","call me hand: medium-dark skin tone","People & Body"],["🤙🏿","call me hand: dark skin tone","People & Body"],["👈","backhand index pointing left","People & Body"],["👈🏻","backhand index pointing left: light skin tone","People & Body"],["👈🏼","backhand index pointing left: medium-light skin tone","People & Body"],["👈🏽","backhand index pointing left: medium skin tone","People & Body"],["👈🏾","backhand index pointing left: medium-dark skin tone","People & Body"],["👈🏿","backhand index pointing left: dark skin tone","People & Body"],["👉","backhand index pointing right","People & Body"],["👉🏻","backhand index pointing right: light skin tone","People & Body"],["👉🏼","backhand index pointing right: medium-light skin tone","People & Body"],["👉🏽","backhand index pointing right: medium skin tone","People & Body"],["👉🏾","backhand index pointing right: medium-dark skin tone","People & Body"],["👉🏿","backhand index pointing right: dark skin tone","People & Body"],["👆","backhand index pointing up","People & Body"],["👆🏻","backhand index pointing up: light skin tone","People & Body"],["👆🏼","backhand index pointing up: medium-light skin tone","People & Body"],["👆🏽","backhand index pointing up: medium skin tone","People & Body"],["👆🏾","backhand index pointing up: medium-dark skin tone","People & Body"],["👆🏿","backhand index pointing up: dark skin tone","People & Body"],["🖕","middle finger","People & Body"],["🖕🏻","middle finger: light skin tone","People & Body"],["🖕🏼","middle finger: medium-light skin tone","People & Body"],["🖕🏽","middle finger: medium skin tone","People & Body"],["🖕🏾","middle finger: medium-dark skin tone","People & Body"],["🖕🏿","middle finger: dark skin tone","People & Body"],["👇","backhand index pointing down","People & Body"],["👇🏻","backhand index pointing down: light skin tone","People & Body"],["👇🏼","backhand index pointing down: medium-light skin tone","People & Body"],["👇🏽","backhand index pointing down: medium skin tone","People & Body"],["👇🏾","backhand index pointing down: medium-dark skin tone","People & Body"],["👇🏿","backhand index pointing down: dark skin tone","People & Body"],["☝️","index pointing up","People & Body"],["☝🏻","index pointing up: light skin tone","People & Body"],["☝🏼","index pointing up: medium-light skin tone","People & Body"],["☝🏽","index pointing up: medium skin tone","People & Body"],["☝🏾","index pointing up: medium-dark skin tone","People & Body"],["☝🏿","index pointing up: dark skin tone","People & Body"],["🫵","index pointing at the viewer","People & Body"],["🫵🏻","index pointing at the viewer: light skin tone","People & Body"],["🫵🏼","index pointing at the viewer: medium-light skin tone","People & Body"],["🫵🏽","index pointing at the viewer: medium skin tone","People & Body"],["🫵🏾","index pointing at the viewer: medium-dark skin tone","People & Body"],["🫵🏿","index pointing at the viewer: dark skin tone","People & Body"],["👍","thumbs up","People & Body"],["👍🏻","thumbs up: light skin tone","People & Body"],["👍🏼","thumbs up: medium-light skin tone","People & Body"],["👍🏽","thumbs up: medium skin tone","People & Body"],["👍🏾","thumbs up: medium-dark skin tone","People & Body"],["👍🏿","thumbs up: dark skin tone","People & Body"],["👎","thumbs down","People & Body"],["👎🏻","thumbs down: light skin tone","People & Body"],["👎🏼","thumbs down: medium-light skin tone","People & Body"],["👎🏽","thumbs down: medium skin tone","People & Body"],["👎🏾","thumbs down: medium-dark skin tone","People & Body"],["👎🏿","thumbs down: dark skin tone","People & Body"],["🫹","leftwards thumb sign","People & Body"],["🫹🏻","leftwards thumb sign: light skin tone","People & Body"],["🫹🏼","leftwards thumb sign: medium-light skin tone","People & Body"],["🫹🏽","leftwards thumb sign: medium skin tone","People & Body"],["🫹🏾","leftwards thumb sign: medium-dark skin tone","People & Body"],["🫹🏿","leftwards thumb sign: dark skin tone","People & Body"],["🫺","rightwards thumb sign","People & Body"],["🫺🏻","rightwards thumb sign: light skin tone","People & Body"],["🫺🏼","rightwards thumb sign: medium-light skin tone","People & Body"],["🫺🏽","rightwards thumb sign: medium skin tone","People & Body"],["🫺🏾","rightwards thumb sign: medium-dark skin tone","People & Body"],["🫺🏿","rightwards thumb sign: dark skin tone","People & Body"],["✊","raised fist","People & Body"],["✊🏻","raised fist: light skin tone","People & Body"],["✊🏼","raised fist: medium-light skin tone","People & Body"],["✊🏽","raised fist: medium skin tone","People & Body"],["✊🏾","raised fist: medium-dark skin tone","People & Body"],["✊🏿","raised fist: dark skin tone","People & Body"],["👊","oncoming fist","People & Body"],["👊🏻","oncoming fist: light skin tone","People & Body"],["👊🏼","oncoming fist: medium-light skin tone","People & Body"],["👊🏽","oncoming fist: medium skin tone","People & Body"],["👊🏾","oncoming fist: medium-dark skin tone","People & Body"],["👊🏿","oncoming fist: dark skin tone","People & Body"],["🤛","left-facing fist","People & Body"],["🤛🏻","left-facing fist: light skin tone","People & Body"],["🤛🏼","left-facing fist: medium-light skin tone","People & Body"],["🤛🏽","left-facing fist: medium skin tone","People & Body"],["🤛🏾","left-facing fist: medium-dark skin tone","People & Body"],["🤛🏿","left-facing fist: dark skin tone","People & Body"],["🤜","right-facing fist","People & Body"],["🤜🏻","right-facing fist: light skin tone","People & Body"],["🤜🏼","right-facing fist: medium-light skin tone","People & Body"],["🤜🏽","right-facing fist: medium skin tone","People & Body"],["🤜🏾","right-facing fist: medium-dark skin tone","People & Body"],["🤜🏿","right-facing fist: dark skin tone","People & Body"],["👏","clapping hands","People & Body"],["👏🏻","clapping hands: light skin tone","People & Body"],["👏🏼","clapping hands: medium-light skin tone","People & Body"],["👏🏽","clapping hands: medium skin tone","People & Body"],["👏🏾","clapping hands: medium-dark skin tone","People & Body"],["👏🏿","clapping hands: dark skin tone","People & Body"],["🙌","raising hands","People & Body"],["🙌🏻","raising hands: light skin tone","People & Body"],["🙌🏼","raising hands: medium-light skin tone","People & Body"],["🙌🏽","raising hands: medium skin tone","People & Body"],["🙌🏾","raising hands: medium-dark skin tone","People & Body"],["🙌🏿","raising hands: dark skin tone","People & Body"],["🫶","heart hands","People & Body"],["🫶🏻","heart hands: light skin tone","People & Body"],["🫶🏼","heart hands: medium-light skin tone","People & Body"],["🫶🏽","heart hands: medium skin tone","People & Body"],["🫶🏾","heart hands: medium-dark skin tone","People & Body"],["🫶🏿","heart hands: dark skin tone","People & Body"],["👐","open hands","People & Body"],["👐🏻","open hands: light skin tone","People & Body"],["👐🏼","open hands: medium-light skin tone","People & Body"],["👐🏽","open hands: medium skin tone","People & Body"],["👐🏾","open hands: medium-dark skin tone","People & Body"],["👐🏿","open hands: dark skin tone","People & Body"],["🤲","palms up together","People & Body"],["🤲🏻","palms up together: light skin tone","People & Body"],["🤲🏼","palms up together: medium-light skin tone","People & Body"],["🤲🏽","palms up together: medium skin tone","People & Body"],["🤲🏾","palms up together: medium-dark skin tone","People & Body"],["🤲🏿","palms up together: dark skin tone","People & Body"],["🤝","handshake","People & Body"],["🤝🏻","handshake: light skin tone","People & Body"],["🤝🏼","handshake: medium-light skin tone","People & Body"],["🤝🏽","handshake: medium skin tone","People & Body"],["🤝🏾","handshake: medium-dark skin tone","People & Body"],["🤝🏿","handshake: dark skin tone","People & Body"],["🫱🏻‍🫲🏼","handshake: light skin tone, medium-light skin tone","People & Body"],["🫱🏻‍🫲🏽","handshake: light skin tone, medium skin tone","People & Body"],["🫱🏻‍🫲🏾","handshake: light skin tone, medium-dark skin tone","People & Body"],["🫱🏻‍🫲🏿","handshake: light skin tone, dark skin tone","People & Body"],["🫱🏼‍🫲🏻","handshake: medium-light skin tone, light skin tone","People & Body"],["🫱🏼‍🫲🏽","handshake: medium-light skin tone, medium skin tone","People & Body"],["🫱🏼‍🫲🏾","handshake: medium-light skin tone, medium-dark skin tone","People & Body"],["🫱🏼‍🫲🏿","handshake: medium-light skin tone, dark skin tone","People & Body"],["🫱🏽‍🫲🏻","handshake: medium skin tone, light skin tone","People & Body"],["🫱🏽‍🫲🏼","handshake: medium skin tone, medium-light skin tone","People & Body"],["🫱🏽‍🫲🏾","handshake: medium skin tone, medium-dark skin tone","People & Body"],["🫱🏽‍🫲🏿","handshake: medium skin tone, dark skin tone","People & Body"],["🫱🏾‍🫲🏻","handshake: medium-dark skin tone, light skin tone","People & Body"],["🫱🏾‍🫲🏼","handshake: medium-dark skin tone, medium-light skin tone","People & Body"],["🫱🏾‍🫲🏽","handshake: medium-dark skin tone, medium skin tone","People & Body"],["🫱🏾‍🫲🏿","handshake: medium-dark skin tone, dark skin tone","People & Body"],["🫱🏿‍🫲🏻","handshake: dark skin tone, light skin tone","People & Body"],["🫱🏿‍🫲🏼","handshake: dark skin tone, medium-light skin tone","People & Body"],["🫱🏿‍🫲🏽","handshake: dark skin tone, medium skin tone","People & Body"],["🫱🏿‍🫲🏾","handshake: dark skin tone, medium-dark skin tone","People & Body"],["🙏","folded hands","People & Body"],["🙏🏻","folded hands: light skin tone","People & Body"],["🙏🏼","folded hands: medium-light skin tone","People & Body"],["🙏🏽","folded hands: medium skin tone","People & Body"],["🙏🏾","folded hands: medium-dark skin tone","People & Body"],["🙏🏿","folded hands: dark skin tone","People & Body"],["✍️","writing hand","People & Body"],["✍🏻","writing hand: light skin tone","People & Body"],["✍🏼","writing hand: medium-light skin tone","People & Body"],["✍🏽","writing hand: medium skin tone","People & Body"],["✍🏾","writing hand: medium-dark skin tone","People & Body"],["✍🏿","writing hand: dark skin tone","People & Body"],["💅","nail polish","People & Body"],["💅🏻","nail polish: light skin tone","People & Body"],["💅🏼","nail polish: medium-light skin tone","People & Body"],["💅🏽","nail polish: medium skin tone","People & Body"],["💅🏾","nail polish: medium-dark skin tone","People & Body"],["💅🏿","nail polish: dark skin tone","People & Body"],["🤳","selfie","People & Body"],["🤳🏻","selfie: light skin tone","People & Body"],["🤳🏼","selfie: medium-light skin tone","People & Body"],["🤳🏽","selfie: medium skin tone","People & Body"],["🤳🏾","selfie: medium-dark skin tone","People & Body"],["🤳🏿","selfie: dark skin tone","People & Body"],["💪","flexed biceps","People & Body"],["💪🏻","flexed biceps: light skin tone","People & Body"],["💪🏼","flexed biceps: medium-light skin tone","People & Body"],["💪🏽","flexed biceps: medium skin tone","People & Body"],["💪🏾","flexed biceps: medium-dark skin tone","People & Body"],["💪🏿","flexed biceps: dark skin tone","People & Body"],["🦾","mechanical arm","People & Body"],["🦿","mechanical leg","People & Body"],["🦵","leg","People & Body"],["🦵🏻","leg: light skin tone","People & Body"],["🦵🏼","leg: medium-light skin tone","People & Body"],["🦵🏽","leg: medium skin tone","People & Body"],["🦵🏾","leg: medium-dark skin tone","People & Body"],["🦵🏿","leg: dark skin tone","People & Body"],["🦶","foot","People & Body"],["🦶🏻","foot: light skin tone","People & Body"],["🦶🏼","foot: medium-light skin tone","People & Body"],["🦶🏽","foot: medium skin tone","People & Body"],["🦶🏾","foot: medium-dark skin tone","People & Body"],["🦶🏿","foot: dark skin tone","People & Body"],["👂","ear","People & Body"],["👂🏻","ear: light skin tone","People & Body"],["👂🏼","ear: medium-light skin tone","People & Body"],["👂🏽","ear: medium skin tone","People & Body"],["👂🏾","ear: medium-dark skin tone","People & Body"],["👂🏿","ear: dark skin tone","People & Body"],["🦻","ear with hearing aid","People & Body"],["🦻🏻","ear with hearing aid: light skin tone","People & Body"],["🦻🏼","ear with hearing aid: medium-light skin tone","People & Body"],["🦻🏽","ear with hearing aid: medium skin tone","People & Body"],["🦻🏾","ear with hearing aid: medium-dark skin tone","People & Body"],["🦻🏿","ear with hearing aid: dark skin tone","People & Body"],["👃","nose","People & Body"],["👃🏻","nose: light skin tone","People & Body"],["👃🏼","nose: medium-light skin tone","People & Body"],["👃🏽","nose: medium skin tone","People & Body"],["👃🏾","nose: medium-dark skin tone","People & Body"],["👃🏿","nose: dark skin tone","People & Body"],["🧠","brain","People & Body"],["🫀","anatomical heart","People & Body"],["🫁","lungs","People & Body"],["🦷","tooth","People & Body"],["🦴","bone","People & Body"],["👀","eyes","People & Body"],["👁️","eye","People & Body"],["👅","tongue","People & Body"],["👄","mouth","People & Body"],["🫦","biting lip","People & Body"],["👶","baby","People & Body"],["👶🏻","baby: light skin tone","People & Body"],["👶🏼","baby: medium-light skin tone","People & Body"],["👶🏽","baby: medium skin tone","People & Body"],["👶🏾","baby: medium-dark skin tone","People & Body"],["👶🏿","baby: dark skin tone","People & Body"],["🧒","child","People & Body"],["🧒🏻","child: light skin tone","People & Body"],["🧒🏼","child: medium-light skin tone","People & Body"],["🧒🏽","child: medium skin tone","People & Body"],["🧒🏾","child: medium-dark skin tone","People & Body"],["🧒🏿","child: dark skin tone","People & Body"],["👦","boy","People & Body"],["👦🏻","boy: light skin tone","People & Body"],["👦🏼","boy: medium-light skin tone","People & Body"],["👦🏽","boy: medium skin tone","People & Body"],["👦🏾","boy: medium-dark skin tone","People & Body"],["👦🏿","boy: dark skin tone","People & Body"],["👧","girl","People & Body"],["👧🏻","girl: light skin tone","People & Body"],["👧🏼","girl: medium-light skin tone","People & Body"],["👧🏽","girl: medium skin tone","People & Body"],["👧🏾","girl: medium-dark skin tone","People & Body"],["👧🏿","girl: dark skin tone","People & Body"],["🧑","person","People & Body"],["🧑🏻","person: light skin tone","People & Body"],["🧑🏼","person: medium-light skin tone","People & Body"],["🧑🏽","person: medium skin tone","People & Body"],["🧑🏾","person: medium-dark skin tone","People & Body"],["🧑🏿","person: dark skin tone","People & Body"],["👱","person: blond hair","People & Body"],["👱🏻","person: light skin tone, blond hair","People & Body"],["👱🏼","person: medium-light skin tone, blond hair","People & Body"],["👱🏽","person: medium skin tone, blond hair","People & Body"],["👱🏾","person: medium-dark skin tone, blond hair","People & Body"],["👱🏿","person: dark skin tone, blond hair","People & Body"],["👨","man","People & Body"],["👨🏻","man: light skin tone","People & Body"],["👨🏼","man: medium-light skin tone","People & Body"],["👨🏽","man: medium skin tone","People & Body"],["👨🏾","man: medium-dark skin tone","People & Body"],["👨🏿","man: dark skin tone","People & Body"],["🧔","person: beard","People & Body"],["🧔🏻","person: light skin tone, beard","People & Body"],["🧔🏼","person: medium-light skin tone, beard","People & Body"],["🧔🏽","person: medium skin tone, beard","People & Body"],["🧔🏾","person: medium-dark skin tone, beard","People & Body"],["🧔🏿","person: dark skin tone, beard","People & Body"],["🧔‍♂️","man: beard","People & Body"],["🧔🏻‍♂️","man: light skin tone, beard","People & Body"],["🧔🏼‍♂️","man: medium-light skin tone, beard","People & Body"],["🧔🏽‍♂️","man: medium skin tone, beard","People & Body"],["🧔🏾‍♂️","man: medium-dark skin tone, beard","People & Body"],["🧔🏿‍♂️","man: dark skin tone, beard","People & Body"],["🧔‍♀️","woman: beard","People & Body"],["🧔🏻‍♀️","woman: light skin tone, beard","People & Body"],["🧔🏼‍♀️","woman: medium-light skin tone, beard","People & Body"],["🧔🏽‍♀️","woman: medium skin tone, beard","People & Body"],["🧔🏾‍♀️","woman: medium-dark skin tone, beard","People & Body"],["🧔🏿‍♀️","woman: dark skin tone, beard","People & Body"],["👨‍🦰","man: red hair","People & Body"],["👨🏻‍🦰","man: light skin tone, red hair","People & Body"],["👨🏼‍🦰","man: medium-light skin tone, red hair","People & Body"],["👨🏽‍🦰","man: medium skin tone, red hair","People & Body"],["👨🏾‍🦰","man: medium-dark skin tone, red hair","People & Body"],["👨🏿‍🦰","man: dark skin tone, red hair","People & Body"],["👨‍🦱","man: curly hair","People & Body"],["👨🏻‍🦱","man: light skin tone, curly hair","People & Body"],["👨🏼‍🦱","man: medium-light skin tone, curly hair","People & Body"],["👨🏽‍🦱","man: medium skin tone, curly hair","People & Body"],["👨🏾‍🦱","man: medium-dark skin tone, curly hair","People & Body"],["👨🏿‍🦱","man: dark skin tone, curly hair","People & Body"],["👨‍🦳","man: white hair","People & Body"],["👨🏻‍🦳","man: light skin tone, white hair","People & Body"],["👨🏼‍🦳","man: medium-light skin tone, white hair","People & Body"],["👨🏽‍🦳","man: medium skin tone, white hair","People & Body"],["👨🏾‍🦳","man: medium-dark skin tone, white hair","People & Body"],["👨🏿‍🦳","man: dark skin tone, white hair","People & Body"],["👨‍🦲","man: bald","People & Body"],["👨🏻‍🦲","man: light skin tone, bald","People & Body"],["👨🏼‍🦲","man: medium-light skin tone, bald","People & Body"],["👨🏽‍🦲","man: medium skin tone, bald","People & Body"],["👨🏾‍🦲","man: medium-dark skin tone, bald","People & Body"],["👨🏿‍🦲","man: dark skin tone, bald","People & Body"],["👩","woman","People & Body"],["👩🏻","woman: light skin tone","People & Body"],["👩🏼","woman: medium-light skin tone","People & Body"],["👩🏽","woman: medium skin tone","People & Body"],["👩🏾","woman: medium-dark skin tone","People & Body"],["👩🏿","woman: dark skin tone","People & Body"],["👩‍🦰","woman: red hair","People & Body"],["👩🏻‍🦰","woman: light skin tone, red hair","People & Body"],["👩🏼‍🦰","woman: medium-light skin tone, red hair","People & Body"],["👩🏽‍🦰","woman: medium skin tone, red hair","People & Body"],["👩🏾‍🦰","woman: medium-dark skin tone, red hair","People & Body"],["👩🏿‍🦰","woman: dark skin tone, red hair","People & Body"],["🧑‍🦰","person: red hair","People & Body"],["🧑🏻‍🦰","person: light skin tone, red hair","People & Body"],["🧑🏼‍🦰","person: medium-light skin tone, red hair","People & Body"],["🧑🏽‍🦰","person: medium skin tone, red hair","People & Body"],["🧑🏾‍🦰","person: medium-dark skin tone, red hair","People & Body"],["🧑🏿‍🦰","person: dark skin tone, red hair","People & Body"],["👩‍🦱","woman: curly hair","People & Body"],["👩🏻‍🦱","woman: light skin tone, curly hair","People & Body"],["👩🏼‍🦱","woman: medium-light skin tone, curly hair","People & Body"],["👩🏽‍🦱","woman: medium skin tone, curly hair","People & Body"],["👩🏾‍🦱","woman: medium-dark skin tone, curly hair","People & Body"],["👩🏿‍🦱","woman: dark skin tone, curly hair","People & Body"],["🧑‍🦱","person: curly hair","People & Body"],["🧑🏻‍🦱","person: light skin tone, curly hair","People & Body"],["🧑🏼‍🦱","person: medium-light skin tone, curly hair","People & Body"],["🧑🏽‍🦱","person: medium skin tone, curly hair","People & Body"],["🧑🏾‍🦱","person: medium-dark skin tone, curly hair","People & Body"],["🧑🏿‍🦱","person: dark skin tone, curly hair","People & Body"],["👩‍🦳","woman: white hair","People & Body"],["👩🏻‍🦳","woman: light skin tone, white hair","People & Body"],["👩🏼‍🦳","woman: medium-light skin tone, white hair","People & Body"],["👩🏽‍🦳","woman: medium skin tone, white hair","People & Body"],["👩🏾‍🦳","woman: medium-dark skin tone, white hair","People & Body"],["👩🏿‍🦳","woman: dark skin tone, white hair","People & Body"],["🧑‍🦳","person: white hair","People & Body"],["🧑🏻‍🦳","person: light skin tone, white hair","People & Body"],["🧑🏼‍🦳","person: medium-light skin tone, white hair","People & Body"],["🧑🏽‍🦳","person: medium skin tone, white hair","People & Body"],["🧑🏾‍🦳","person: medium-dark skin tone, white hair","People & Body"],["🧑🏿‍🦳","person: dark skin tone, white hair","People & Body"],["👩‍🦲","woman: bald","People & Body"],["👩🏻‍🦲","woman: light skin tone, bald","People & Body"],["👩🏼‍🦲","woman: medium-light skin tone, bald","People & Body"],["👩🏽‍🦲","woman: medium skin tone, bald","People & Body"],["👩🏾‍🦲","woman: medium-dark skin tone, bald","People & Body"],["👩🏿‍🦲","woman: dark skin tone, bald","People & Body"],["🧑‍🦲","person: bald","People & Body"],["🧑🏻‍🦲","person: light skin tone, bald","People & Body"],["🧑🏼‍🦲","person: medium-light skin tone, bald","People & Body"],["🧑🏽‍🦲","person: medium skin tone, bald","People & Body"],["🧑🏾‍🦲","person: medium-dark skin tone, bald","People & Body"],["🧑🏿‍🦲","person: dark skin tone, bald","People & Body"],["👱‍♀️","woman: blond hair","People & Body"],["👱🏻‍♀️","woman: light skin tone, blond hair","People & Body"],["👱🏼‍♀️","woman: medium-light skin tone, blond hair","People & Body"],["👱🏽‍♀️","woman: medium skin tone, blond hair","People & Body"],["👱🏾‍♀️","woman: medium-dark skin tone, blond hair","People & Body"],["👱🏿‍♀️","woman: dark skin tone, blond hair","People & Body"],["👱‍♂️","man: blond hair","People & Body"],["👱🏻‍♂️","man: light skin tone, blond hair","People & Body"],["👱🏼‍♂️","man: medium-light skin tone, blond hair","People & Body"],["👱🏽‍♂️","man: medium skin tone, blond hair","People & Body"],["👱🏾‍♂️","man: medium-dark skin tone, blond hair","People & Body"],["👱🏿‍♂️","man: dark skin tone, blond hair","People & Body"],["🧓","older person","People & Body"],["🧓🏻","older person: light skin tone","People & Body"],["🧓🏼","older person: medium-light skin tone","People & Body"],["🧓🏽","older person: medium skin tone","People & Body"],["🧓🏾","older person: medium-dark skin tone","People & Body"],["🧓🏿","older person: dark skin tone","People & Body"],["👴","old man","People & Body"],["👴🏻","old man: light skin tone","People & Body"],["👴🏼","old man: medium-light skin tone","People & Body"],["👴🏽","old man: medium skin tone","People & Body"],["👴🏾","old man: medium-dark skin tone","People & Body"],["👴🏿","old man: dark skin tone","People & Body"],["👵","old woman","People & Body"],["👵🏻","old woman: light skin tone","People & Body"],["👵🏼","old woman: medium-light skin tone","People & Body"],["👵🏽","old woman: medium skin tone","People & Body"],["👵🏾","old woman: medium-dark skin tone","People & Body"],["👵🏿","old woman: dark skin tone","People & Body"],["🙍","person frowning","People & Body"],["🙍🏻","person frowning: light skin tone","People & Body"],["🙍🏼","person frowning: medium-light skin tone","People & Body"],["🙍🏽","person frowning: medium skin tone","People & Body"],["🙍🏾","person frowning: medium-dark skin tone","People & Body"],["🙍🏿","person frowning: dark skin tone","People & Body"],["🙍‍♂️","man frowning","People & Body"],["🙍🏻‍♂️","man frowning: light skin tone","People & Body"],["🙍🏼‍♂️","man frowning: medium-light skin tone","People & Body"],["🙍🏽‍♂️","man frowning: medium skin tone","People & Body"],["🙍🏾‍♂️","man frowning: medium-dark skin tone","People & Body"],["🙍🏿‍♂️","man frowning: dark skin tone","People & Body"],["🙍‍♀️","woman frowning","People & Body"],["🙍🏻‍♀️","woman frowning: light skin tone","People & Body"],["🙍🏼‍♀️","woman frowning: medium-light skin tone","People & Body"],["🙍🏽‍♀️","woman frowning: medium skin tone","People & Body"],["🙍🏾‍♀️","woman frowning: medium-dark skin tone","People & Body"],["🙍🏿‍♀️","woman frowning: dark skin tone","People & Body"],["🙎","person pouting","People & Body"],["🙎🏻","person pouting: light skin tone","People & Body"],["🙎🏼","person pouting: medium-light skin tone","People & Body"],["🙎🏽","person pouting: medium skin tone","People & Body"],["🙎🏾","person pouting: medium-dark skin tone","People & Body"],["🙎🏿","person pouting: dark skin tone","People & Body"],["🙎‍♂️","man pouting","People & Body"],["🙎🏻‍♂️","man pouting: light skin tone","People & Body"],["🙎🏼‍♂️","man pouting: medium-light skin tone","People & Body"],["🙎🏽‍♂️","man pouting: medium skin tone","People & Body"],["🙎🏾‍♂️","man pouting: medium-dark skin tone","People & Body"],["🙎🏿‍♂️","man pouting: dark skin tone","People & Body"],["🙎‍♀️","woman pouting","People & Body"],["🙎🏻‍♀️","woman pouting: light skin tone","People & Body"],["🙎🏼‍♀️","woman pouting: medium-light skin tone","People & Body"],["🙎🏽‍♀️","woman pouting: medium skin tone","People & Body"],["🙎🏾‍♀️","woman pouting: medium-dark skin tone","People & Body"],["🙎🏿‍♀️","woman pouting: dark skin tone","People & Body"],["🙅","person gesturing NO","People & Body"],["🙅🏻","person gesturing NO: light skin tone","People & Body"],["🙅🏼","person gesturing NO: medium-light skin tone","People & Body"],["🙅🏽","person gesturing NO: medium skin tone","People & Body"],["🙅🏾","person gesturing NO: medium-dark skin tone","People & Body"],["🙅🏿","person gesturing NO: dark skin tone","People & Body"],["🙅‍♂️","man gesturing NO","People & Body"],["🙅🏻‍♂️","man gesturing NO: light skin tone","People & Body"],["🙅🏼‍♂️","man gesturing NO: medium-light skin tone","People & Body"],["🙅🏽‍♂️","man gesturing NO: medium skin tone","People & Body"],["🙅🏾‍♂️","man gesturing NO: medium-dark skin tone","People & Body"],["🙅🏿‍♂️","man gesturing NO: dark skin tone","People & Body"],["🙅‍♀️","woman gesturing NO","People & Body"],["🙅🏻‍♀️","woman gesturing NO: light skin tone","People & Body"],["🙅🏼‍♀️","woman gesturing NO: medium-light skin tone","People & Body"],["🙅🏽‍♀️","woman gesturing NO: medium skin tone","People & Body"],["🙅🏾‍♀️","woman gesturing NO: medium-dark skin tone","People & Body"],["🙅🏿‍♀️","woman gesturing NO: dark skin tone","People & Body"],["🙆","person gesturing OK","People & Body"],["🙆🏻","person gesturing OK: light skin tone","People & Body"],["🙆🏼","person gesturing OK: medium-light skin tone","People & Body"],["🙆🏽","person gesturing OK: medium skin tone","People & Body"],["🙆🏾","person gesturing OK: medium-dark skin tone","People & Body"],["🙆🏿","person gesturing OK: dark skin tone","People & Body"],["🙆‍♂️","man gesturing OK","People & Body"],["🙆🏻‍♂️","man gesturing OK: light skin tone","People & Body"],["🙆🏼‍♂️","man gesturing OK: medium-light skin tone","People & Body"],["🙆🏽‍♂️","man gesturing OK: medium skin tone","People & Body"],["🙆🏾‍♂️","man gesturing OK: medium-dark skin tone","People & Body"],["🙆🏿‍♂️","man gesturing OK: dark skin tone","People & Body"],["🙆‍♀️","woman gesturing OK","People & Body"],["🙆🏻‍♀️","woman gesturing OK: light skin tone","People & Body"],["🙆🏼‍♀️","woman gesturing OK: medium-light skin tone","People & Body"],["🙆🏽‍♀️","woman gesturing OK: medium skin tone","People & Body"],["🙆🏾‍♀️","woman gesturing OK: medium-dark skin tone","People & Body"],["🙆🏿‍♀️","woman gesturing OK: dark skin tone","People & Body"],["💁","person tipping hand","People & Body"],["💁🏻","person tipping hand: light skin tone","People & Body"],["💁🏼","person tipping hand: medium-light skin tone","People & Body"],["💁🏽","person tipping hand: medium skin tone","People & Body"],["💁🏾","person tipping hand: medium-dark skin tone","People & Body"],["💁🏿","person tipping hand: dark skin tone","People & Body"],["💁‍♂️","man tipping hand","People & Body"],["💁🏻‍♂️","man tipping hand: light skin tone","People & Body"],["💁🏼‍♂️","man tipping hand: medium-light skin tone","People & Body"],["💁🏽‍♂️","man tipping hand: medium skin tone","People & Body"],["💁🏾‍♂️","man tipping hand: medium-dark skin tone","People & Body"],["💁🏿‍♂️","man tipping hand: dark skin tone","People & Body"],["💁‍♀️","woman tipping hand","People & Body"],["💁🏻‍♀️","woman tipping hand: light skin tone","People & Body"],["💁🏼‍♀️","woman tipping hand: medium-light skin tone","People & Body"],["💁🏽‍♀️","woman tipping hand: medium skin tone","People & Body"],["💁🏾‍♀️","woman tipping hand: medium-dark skin tone","People & Body"],["💁🏿‍♀️","woman tipping hand: dark skin tone","People & Body"],["🙋","person raising hand","People & Body"],["🙋🏻","person raising hand: light skin tone","People & Body"],["🙋🏼","person raising hand: medium-light skin tone","People & Body"],["🙋🏽","person raising hand: medium skin tone","People & Body"],["🙋🏾","person raising hand: medium-dark skin tone","People & Body"],["🙋🏿","person raising hand: dark skin tone","People & Body"],["🙋‍♂️","man raising hand","People & Body"],["🙋🏻‍♂️","man raising hand: light skin tone","People & Body"],["🙋🏼‍♂️","man raising hand: medium-light skin tone","People & Body"],["🙋🏽‍♂️","man raising hand: medium skin tone","People & Body"],["🙋🏾‍♂️","man raising hand: medium-dark skin tone","People & Body"],["🙋🏿‍♂️","man raising hand: dark skin tone","People & Body"],["🙋‍♀️","woman raising hand","People & Body"],["🙋🏻‍♀️","woman raising hand: light skin tone","People & Body"],["🙋🏼‍♀️","woman raising hand: medium-light skin tone","People & Body"],["🙋🏽‍♀️","woman raising hand: medium skin tone","People & Body"],["🙋🏾‍♀️","woman raising hand: medium-dark skin tone","People & Body"],["🙋🏿‍♀️","woman raising hand: dark skin tone","People & Body"],["🧏","deaf person","People & Body"],["🧏🏻","deaf person: light skin tone","People & Body"],["🧏🏼","deaf person: medium-light skin tone","People & Body"],["🧏🏽","deaf person: medium skin tone","People & Body"],["🧏🏾","deaf person: medium-dark skin tone","People & Body"],["🧏🏿","deaf person: dark skin tone","People & Body"],["🧏‍♂️","deaf man","People & Body"],["🧏🏻‍♂️","deaf man: light skin tone","People & Body"],["🧏🏼‍♂️","deaf man: medium-light skin tone","People & Body"],["🧏🏽‍♂️","deaf man: medium skin tone","People & Body"],["🧏🏾‍♂️","deaf man: medium-dark skin tone","People & Body"],["🧏🏿‍♂️","deaf man: dark skin tone","People & Body"],["🧏‍♀️","deaf woman","People & Body"],["🧏🏻‍♀️","deaf woman: light skin tone","People & Body"],["🧏🏼‍♀️","deaf woman: medium-light skin tone","People & Body"],["🧏🏽‍♀️","deaf woman: medium skin tone","People & Body"],["🧏🏾‍♀️","deaf woman: medium-dark skin tone","People & Body"],["🧏🏿‍♀️","deaf woman: dark skin tone","People & Body"],["🙇","person bowing","People & Body"],["🙇🏻","person bowing: light skin tone","People & Body"],["🙇🏼","person bowing: medium-light skin tone","People & Body"],["🙇🏽","person bowing: medium skin tone","People & Body"],["🙇🏾","person bowing: medium-dark skin tone","People & Body"],["🙇🏿","person bowing: dark skin tone","People & Body"],["🙇‍♂️","man bowing","People & Body"],["🙇🏻‍♂️","man bowing: light skin tone","People & Body"],["🙇🏼‍♂️","man bowing: medium-light skin tone","People & Body"],["🙇🏽‍♂️","man bowing: medium skin tone","People & Body"],["🙇🏾‍♂️","man bowing: medium-dark skin tone","People & Body"],["🙇🏿‍♂️","man bowing: dark skin tone","People & Body"],["🙇‍♀️","woman bowing","People & Body"],["🙇🏻‍♀️","woman bowing: light skin tone","People & Body"],["🙇🏼‍♀️","woman bowing: medium-light skin tone","People & Body"],["🙇🏽‍♀️","woman bowing: medium skin tone","People & Body"],["🙇🏾‍♀️","woman bowing: medium-dark skin tone","People & Body"],["🙇🏿‍♀️","woman bowing: dark skin tone","People & Body"],["🤦","person facepalming","People & Body"],["🤦🏻","person facepalming: light skin tone","People & Body"],["🤦🏼","person facepalming: medium-light skin tone","People & Body"],["🤦🏽","person facepalming: medium skin tone","People & Body"],["🤦🏾","person facepalming: medium-dark skin tone","People & Body"],["🤦🏿","person facepalming: dark skin tone","People & Body"],["🤦‍♂️","man facepalming","People & Body"],["🤦🏻‍♂️","man facepalming: light skin tone","People & Body"],["🤦🏼‍♂️","man facepalming: medium-light skin tone","People & Body"],["🤦🏽‍♂️","man facepalming: medium skin tone","People & Body"],["🤦🏾‍♂️","man facepalming: medium-dark skin tone","People & Body"],["🤦🏿‍♂️","man facepalming: dark skin tone","People & Body"],["🤦‍♀️","woman facepalming","People & Body"],["🤦🏻‍♀️","woman facepalming: light skin tone","People & Body"],["🤦🏼‍♀️","woman facepalming: medium-light skin tone","People & Body"],["🤦🏽‍♀️","woman facepalming: medium skin tone","People & Body"],["🤦🏾‍♀️","woman facepalming: medium-dark skin tone","People & Body"],["🤦🏿‍♀️","woman facepalming: dark skin tone","People & Body"],["🤷","person shrugging","People & Body"],["🤷🏻","person shrugging: light skin tone","People & Body"],["🤷🏼","person shrugging: medium-light skin tone","People & Body"],["🤷🏽","person shrugging: medium skin tone","People & Body"],["🤷🏾","person shrugging: medium-dark skin tone","People & Body"],["🤷🏿","person shrugging: dark skin tone","People & Body"],["🤷‍♂️","man shrugging","People & Body"],["🤷🏻‍♂️","man shrugging: light skin tone","People & Body"],["🤷🏼‍♂️","man shrugging: medium-light skin tone","People & Body"],["🤷🏽‍♂️","man shrugging: medium skin tone","People & Body"],["🤷🏾‍♂️","man shrugging: medium-dark skin tone","People & Body"],["🤷🏿‍♂️","man shrugging: dark skin tone","People & Body"],["🤷‍♀️","woman shrugging","People & Body"],["🤷🏻‍♀️","woman shrugging: light skin tone","People & Body"],["🤷🏼‍♀️","woman shrugging: medium-light skin tone","People & Body"],["🤷🏽‍♀️","woman shrugging: medium skin tone","People & Body"],["🤷🏾‍♀️","woman shrugging: medium-dark skin tone","People & Body"],["🤷🏿‍♀️","woman shrugging: dark skin tone","People & Body"],["🧑‍⚕️","health worker","People & Body"],["🧑🏻‍⚕️","health worker: light skin tone","People & Body"],["🧑🏼‍⚕️","health worker: medium-light skin tone","People & Body"],["🧑🏽‍⚕️","health worker: medium skin tone","People & Body"],["🧑🏾‍⚕️","health worker: medium-dark skin tone","People & Body"],["🧑🏿‍⚕️","health worker: dark skin tone","People & Body"],["👨‍⚕️","man health worker","People & Body"],["👨🏻‍⚕️","man health worker: light skin tone","People & Body"],["👨🏼‍⚕️","man health worker: medium-light skin tone","People & Body"],["👨🏽‍⚕️","man health worker: medium skin tone","People & Body"],["👨🏾‍⚕️","man health worker: medium-dark skin tone","People & Body"],["👨🏿‍⚕️","man health worker: dark skin tone","People & Body"],["👩‍⚕️","woman health worker","People & Body"],["👩🏻‍⚕️","woman health worker: light skin tone","People & Body"],["👩🏼‍⚕️","woman health worker: medium-light skin tone","People & Body"],["👩🏽‍⚕️","woman health worker: medium skin tone","People & Body"],["👩🏾‍⚕️","woman health worker: medium-dark skin tone","People & Body"],["👩🏿‍⚕️","woman health worker: dark skin tone","People & Body"],["🧑‍🎓","student","People & Body"],["🧑🏻‍🎓","student: light skin tone","People & Body"],["🧑🏼‍🎓","student: medium-light skin tone","People & Body"],["🧑🏽‍🎓","student: medium skin tone","People & Body"],["🧑🏾‍🎓","student: medium-dark skin tone","People & Body"],["🧑🏿‍🎓","student: dark skin tone","People & Body"],["👨‍🎓","man student","People & Body"],["👨🏻‍🎓","man student: light skin tone","People & Body"],["👨🏼‍🎓","man student: medium-light skin tone","People & Body"],["👨🏽‍🎓","man student: medium skin tone","People & Body"],["👨🏾‍🎓","man student: medium-dark skin tone","People & Body"],["👨🏿‍🎓","man student: dark skin tone","People & Body"],["👩‍🎓","woman student","People & Body"],["👩🏻‍🎓","woman student: light skin tone","People & Body"],["👩🏼‍🎓","woman student: medium-light skin tone","People & Body"],["👩🏽‍🎓","woman student: medium skin tone","People & Body"],["👩🏾‍🎓","woman student: medium-dark skin tone","People & Body"],["👩🏿‍🎓","woman student: dark skin tone","People & Body"],["🧑‍🏫","teacher","People & Body"],["🧑🏻‍🏫","teacher: light skin tone","People & Body"],["🧑🏼‍🏫","teacher: medium-light skin tone","People & Body"],["🧑🏽‍🏫","teacher: medium skin tone","People & Body"],["🧑🏾‍🏫","teacher: medium-dark skin tone","People & Body"],["🧑🏿‍🏫","teacher: dark skin tone","People & Body"],["👨‍🏫","man teacher","People & Body"],["👨🏻‍🏫","man teacher: light skin tone","People & Body"],["👨🏼‍🏫","man teacher: medium-light skin tone","People & Body"],["👨🏽‍🏫","man teacher: medium skin tone","People & Body"],["👨🏾‍🏫","man teacher: medium-dark skin tone","People & Body"],["👨🏿‍🏫","man teacher: dark skin tone","People & Body"],["👩‍🏫","woman teacher","People & Body"],["👩🏻‍🏫","woman teacher: light skin tone","People & Body"],["👩🏼‍🏫","woman teacher: medium-light skin tone","People & Body"],["👩🏽‍🏫","woman teacher: medium skin tone","People & Body"],["👩🏾‍🏫","woman teacher: medium-dark skin tone","People & Body"],["👩🏿‍🏫","woman teacher: dark skin tone","People & Body"],["🧑‍⚖️","judge","People & Body"],["🧑🏻‍⚖️","judge: light skin tone","People & Body"],["🧑🏼‍⚖️","judge: medium-light skin tone","People & Body"],["🧑🏽‍⚖️","judge: medium skin tone","People & Body"],["🧑🏾‍⚖️","judge: medium-dark skin tone","People & Body"],["🧑🏿‍⚖️","judge: dark skin tone","People & Body"],["👨‍⚖️","man judge","People & Body"],["👨🏻‍⚖️","man judge: light skin tone","People & Body"],["👨🏼‍⚖️","man judge: medium-light skin tone","People & Body"],["👨🏽‍⚖️","man judge: medium skin tone","People & Body"],["👨🏾‍⚖️","man judge: medium-dark skin tone","People & Body"],["👨🏿‍⚖️","man judge: dark skin tone","People & Body"],["👩‍⚖️","woman judge","People & Body"],["👩🏻‍⚖️","woman judge: light skin tone","People & Body"],["👩🏼‍⚖️","woman judge: medium-light skin tone","People & Body"],["👩🏽‍⚖️","woman judge: medium skin tone","People & Body"],["👩🏾‍⚖️","woman judge: medium-dark skin tone","People & Body"],["👩🏿‍⚖️","woman judge: dark skin tone","People & Body"],["🧑‍🌾","farmer","People & Body"],["🧑🏻‍🌾","farmer: light skin tone","People & Body"],["🧑🏼‍🌾","farmer: medium-light skin tone","People & Body"],["🧑🏽‍🌾","farmer: medium skin tone","People & Body"],["🧑🏾‍🌾","farmer: medium-dark skin tone","People & Body"],["🧑🏿‍🌾","farmer: dark skin tone","People & Body"],["👨‍🌾","man farmer","People & Body"],["👨🏻‍🌾","man farmer: light skin tone","People & Body"],["👨🏼‍🌾","man farmer: medium-light skin tone","People & Body"],["👨🏽‍🌾","man farmer: medium skin tone","People & Body"],["👨🏾‍🌾","man farmer: medium-dark skin tone","People & Body"],["👨🏿‍🌾","man farmer: dark skin tone","People & Body"],["👩‍🌾","woman farmer","People & Body"],["👩🏻‍🌾","woman farmer: light skin tone","People & Body"],["👩🏼‍🌾","woman farmer: medium-light skin tone","People & Body"],["👩🏽‍🌾","woman farmer: medium skin tone","People & Body"],["👩🏾‍🌾","woman farmer: medium-dark skin tone","People & Body"],["👩🏿‍🌾","woman farmer: dark skin tone","People & Body"],["🧑‍🍳","cook","People & Body"],["🧑🏻‍🍳","cook: light skin tone","People & Body"],["🧑🏼‍🍳","cook: medium-light skin tone","People & Body"],["🧑🏽‍🍳","cook: medium skin tone","People & Body"],["🧑🏾‍🍳","cook: medium-dark skin tone","People & Body"],["🧑🏿‍🍳","cook: dark skin tone","People & Body"],["👨‍🍳","man cook","People & Body"],["👨🏻‍🍳","man cook: light skin tone","People & Body"],["👨🏼‍🍳","man cook: medium-light skin tone","People & Body"],["👨🏽‍🍳","man cook: medium skin tone","People & Body"],["👨🏾‍🍳","man cook: medium-dark skin tone","People & Body"],["👨🏿‍🍳","man cook: dark skin tone","People & Body"],["👩‍🍳","woman cook","People & Body"],["👩🏻‍🍳","woman cook: light skin tone","People & Body"],["👩🏼‍🍳","woman cook: medium-light skin tone","People & Body"],["👩🏽‍🍳","woman cook: medium skin tone","People & Body"],["👩🏾‍🍳","woman cook: medium-dark skin tone","People & Body"],["👩🏿‍🍳","woman cook: dark skin tone","People & Body"],["🧑‍🔧","mechanic","People & Body"],["🧑🏻‍🔧","mechanic: light skin tone","People & Body"],["🧑🏼‍🔧","mechanic: medium-light skin tone","People & Body"],["🧑🏽‍🔧","mechanic: medium skin tone","People & Body"],["🧑🏾‍🔧","mechanic: medium-dark skin tone","People & Body"],["🧑🏿‍🔧","mechanic: dark skin tone","People & Body"],["👨‍🔧","man mechanic","People & Body"],["👨🏻‍🔧","man mechanic: light skin tone","People & Body"],["👨🏼‍🔧","man mechanic: medium-light skin tone","People & Body"],["👨🏽‍🔧","man mechanic: medium skin tone","People & Body"],["👨🏾‍🔧","man mechanic: medium-dark skin tone","People & Body"],["👨🏿‍🔧","man mechanic: dark skin tone","People & Body"],["👩‍🔧","woman mechanic","People & Body"],["👩🏻‍🔧","woman mechanic: light skin tone","People & Body"],["👩🏼‍🔧","woman mechanic: medium-light skin tone","People & Body"],["👩🏽‍🔧","woman mechanic: medium skin tone","People & Body"],["👩🏾‍🔧","woman mechanic: medium-dark skin tone","People & Body"],["👩🏿‍🔧","woman mechanic: dark skin tone","People & Body"],["🧑‍🏭","factory worker","People & Body"],["🧑🏻‍🏭","factory worker: light skin tone","People & Body"],["🧑🏼‍🏭","factory worker: medium-light skin tone","People & Body"],["🧑🏽‍🏭","factory worker: medium skin tone","People & Body"],["🧑🏾‍🏭","factory worker: medium-dark skin tone","People & Body"],["🧑🏿‍🏭","factory worker: dark skin tone","People & Body"],["👨‍🏭","man factory worker","People & Body"],["👨🏻‍🏭","man factory worker: light skin tone","People & Body"],["👨🏼‍🏭","man factory worker: medium-light skin tone","People & Body"],["👨🏽‍🏭","man factory worker: medium skin tone","People & Body"],["👨🏾‍🏭","man factory worker: medium-dark skin tone","People & Body"],["👨🏿‍🏭","man factory worker: dark skin tone","People & Body"],["👩‍🏭","woman factory worker","People & Body"],["👩🏻‍🏭","woman factory worker: light skin tone","People & Body"],["👩🏼‍🏭","woman factory worker: medium-light skin tone","People & Body"],["👩🏽‍🏭","woman factory worker: medium skin tone","People & Body"],["👩🏾‍🏭","woman factory worker: medium-dark skin tone","People & Body"],["👩🏿‍🏭","woman factory worker: dark skin tone","People & Body"],["🧑‍💼","office worker","People & Body"],["🧑🏻‍💼","office worker: light skin tone","People & Body"],["🧑🏼‍💼","office worker: medium-light skin tone","People & Body"],["🧑🏽‍💼","office worker: medium skin tone","People & Body"],["🧑🏾‍💼","office worker: medium-dark skin tone","People & Body"],["🧑🏿‍💼","office worker: dark skin tone","People & Body"],["👨‍💼","man office worker","People & Body"],["👨🏻‍💼","man office worker: light skin tone","People & Body"],["👨🏼‍💼","man office worker: medium-light skin tone","People & Body"],["👨🏽‍💼","man office worker: medium skin tone","People & Body"],["👨🏾‍💼","man office worker: medium-dark skin tone","People & Body"],["👨🏿‍💼","man office worker: dark skin tone","People & Body"],["👩‍💼","woman office worker","People & Body"],["👩🏻‍💼","woman office worker: light skin tone","People & Body"],["👩🏼‍💼","woman office worker: medium-light skin tone","People & Body"],["👩🏽‍💼","woman office worker: medium skin tone","People & Body"],["👩🏾‍💼","woman office worker: medium-dark skin tone","People & Body"],["👩🏿‍💼","woman office worker: dark skin tone","People & Body"],["🧑‍🔬","scientist","People & Body"],["🧑🏻‍🔬","scientist: light skin tone","People & Body"],["🧑🏼‍🔬","scientist: medium-light skin tone","People & Body"],["🧑🏽‍🔬","scientist: medium skin tone","People & Body"],["🧑🏾‍🔬","scientist: medium-dark skin tone","People & Body"],["🧑🏿‍🔬","scientist: dark skin tone","People & Body"],["👨‍🔬","man scientist","People & Body"],["👨🏻‍🔬","man scientist: light skin tone","People & Body"],["👨🏼‍🔬","man scientist: medium-light skin tone","People & Body"],["👨🏽‍🔬","man scientist: medium skin tone","People & Body"],["👨🏾‍🔬","man scientist: medium-dark skin tone","People & Body"],["👨🏿‍🔬","man scientist: dark skin tone","People & Body"],["👩‍🔬","woman scientist","People & Body"],["👩🏻‍🔬","woman scientist: light skin tone","People & Body"],["👩🏼‍🔬","woman scientist: medium-light skin tone","People & Body"],["👩🏽‍🔬","woman scientist: medium skin tone","People & Body"],["👩🏾‍🔬","woman scientist: medium-dark skin tone","People & Body"],["👩🏿‍🔬","woman scientist: dark skin tone","People & Body"],["🧑‍💻","technologist","People & Body"],["🧑🏻‍💻","technologist: light skin tone","People & Body"],["🧑🏼‍💻","technologist: medium-light skin tone","People & Body"],["🧑🏽‍💻","technologist: medium skin tone","People & Body"],["🧑🏾‍💻","technologist: medium-dark skin tone","People & Body"],["🧑🏿‍💻","technologist: dark skin tone","People & Body"],["👨‍💻","man technologist","People & Body"],["👨🏻‍💻","man technologist: light skin tone","People & Body"],["👨🏼‍💻","man technologist: medium-light skin tone","People & Body"],["👨🏽‍💻","man technologist: medium skin tone","People & Body"],["👨🏾‍💻","man technologist: medium-dark skin tone","People & Body"],["👨🏿‍💻","man technologist: dark skin tone","People & Body"],["👩‍💻","woman technologist","People & Body"],["👩🏻‍💻","woman technologist: light skin tone","People & Body"],["👩🏼‍💻","woman technologist: medium-light skin tone","People & Body"],["👩🏽‍💻","woman technologist: medium skin tone","People & Body"],["👩🏾‍💻","woman technologist: medium-dark skin tone","People & Body"],["👩🏿‍💻","woman technologist: dark skin tone","People & Body"],["🧑‍🎤","singer","People & Body"],["🧑🏻‍🎤","singer: light skin tone","People & Body"],["🧑🏼‍🎤","singer: medium-light skin tone","People & Body"],["🧑🏽‍🎤","singer: medium skin tone","People & Body"],["🧑🏾‍🎤","singer: medium-dark skin tone","People & Body"],["🧑🏿‍🎤","singer: dark skin tone","People & Body"],["👨‍🎤","man singer","People & Body"],["👨🏻‍🎤","man singer: light skin tone","People & Body"],["👨🏼‍🎤","man singer: medium-light skin tone","People & Body"],["👨🏽‍🎤","man singer: medium skin tone","People & Body"],["👨🏾‍🎤","man singer: medium-dark skin tone","People & Body"],["👨🏿‍🎤","man singer: dark skin tone","People & Body"],["👩‍🎤","woman singer","People & Body"],["👩🏻‍🎤","woman singer: light skin tone","People & Body"],["👩🏼‍🎤","woman singer: medium-light skin tone","People & Body"],["👩🏽‍🎤","woman singer: medium skin tone","People & Body"],["👩🏾‍🎤","woman singer: medium-dark skin tone","People & Body"],["👩🏿‍🎤","woman singer: dark skin tone","People & Body"],["🧑‍🎨","artist","People & Body"],["🧑🏻‍🎨","artist: light skin tone","People & Body"],["🧑🏼‍🎨","artist: medium-light skin tone","People & Body"],["🧑🏽‍🎨","artist: medium skin tone","People & Body"],["🧑🏾‍🎨","artist: medium-dark skin tone","People & Body"],["🧑🏿‍🎨","artist: dark skin tone","People & Body"],["👨‍🎨","man artist","People & Body"],["👨🏻‍🎨","man artist: light skin tone","People & Body"],["👨🏼‍🎨","man artist: medium-light skin tone","People & Body"],["👨🏽‍🎨","man artist: medium skin tone","People & Body"],["👨🏾‍🎨","man artist: medium-dark skin tone","People & Body"],["👨🏿‍🎨","man artist: dark skin tone","People & Body"],["👩‍🎨","woman artist","People & Body"],["👩🏻‍🎨","woman artist: light skin tone","People & Body"],["👩🏼‍🎨","woman artist: medium-light skin tone","People & Body"],["👩🏽‍🎨","woman artist: medium skin tone","People & Body"],["👩🏾‍🎨","woman artist: medium-dark skin tone","People & Body"],["👩🏿‍🎨","woman artist: dark skin tone","People & Body"],["🧑‍✈️","pilot","People & Body"],["🧑🏻‍✈️","pilot: light skin tone","People & Body"],["🧑🏼‍✈️","pilot: medium-light skin tone","People & Body"],["🧑🏽‍✈️","pilot: medium skin tone","People & Body"],["🧑🏾‍✈️","pilot: medium-dark skin tone","People & Body"],["🧑🏿‍✈️","pilot: dark skin tone","People & Body"],["👨‍✈️","man pilot","People & Body"],["👨🏻‍✈️","man pilot: light skin tone","People & Body"],["👨🏼‍✈️","man pilot: medium-light skin tone","People & Body"],["👨🏽‍✈️","man pilot: medium skin tone","People & Body"],["👨🏾‍✈️","man pilot: medium-dark skin tone","People & Body"],["👨🏿‍✈️","man pilot: dark skin tone","People & Body"],["👩‍✈️","woman pilot","People & Body"],["👩🏻‍✈️","woman pilot: light skin tone","People & Body"],["👩🏼‍✈️","woman pilot: medium-light skin tone","People & Body"],["👩🏽‍✈️","woman pilot: medium skin tone","People & Body"],["👩🏾‍✈️","woman pilot: medium-dark skin tone","People & Body"],["👩🏿‍✈️","woman pilot: dark skin tone","People & Body"],["🧑‍🚀","astronaut","People & Body"],["🧑🏻‍🚀","astronaut: light skin tone","People & Body"],["🧑🏼‍🚀","astronaut: medium-light skin tone","People & Body"],["🧑🏽‍🚀","astronaut: medium skin tone","People & Body"],["🧑🏾‍🚀","astronaut: medium-dark skin tone","People & Body"],["🧑🏿‍🚀","astronaut: dark skin tone","People & Body"],["👨‍🚀","man astronaut","People & Body"],["👨🏻‍🚀","man astronaut: light skin tone","People & Body"],["👨🏼‍🚀","man astronaut: medium-light skin tone","People & Body"],["👨🏽‍🚀","man astronaut: medium skin tone","People & Body"],["👨🏾‍🚀","man astronaut: medium-dark skin tone","People & Body"],["👨🏿‍🚀","man astronaut: dark skin tone","People & Body"],["👩‍🚀","woman astronaut","People & Body"],["👩🏻‍🚀","woman astronaut: light skin tone","People & Body"],["👩🏼‍🚀","woman astronaut: medium-light skin tone","People & Body"],["👩🏽‍🚀","woman astronaut: medium skin tone","People & Body"],["👩🏾‍🚀","woman astronaut: medium-dark skin tone","People & Body"],["👩🏿‍🚀","woman astronaut: dark skin tone","People & Body"],["🧑‍🚒","firefighter","People & Body"],["🧑🏻‍🚒","firefighter: light skin tone","People & Body"],["🧑🏼‍🚒","firefighter: medium-light skin tone","People & Body"],["🧑🏽‍🚒","firefighter: medium skin tone","People & Body"],["🧑🏾‍🚒","firefighter: medium-dark skin tone","People & Body"],["🧑🏿‍🚒","firefighter: dark skin tone","People & Body"],["👨‍🚒","man firefighter","People & Body"],["👨🏻‍🚒","man firefighter: light skin tone","People & Body"],["👨🏼‍🚒","man firefighter: medium-light skin tone","People & Body"],["👨🏽‍🚒","man firefighter: medium skin tone","People & Body"],["👨🏾‍🚒","man firefighter: medium-dark skin tone","People & Body"],["👨🏿‍🚒","man firefighter: dark skin tone","People & Body"],["👩‍🚒","woman firefighter","People & Body"],["👩🏻‍🚒","woman firefighter: light skin tone","People & Body"],["👩🏼‍🚒","woman firefighter: medium-light skin tone","People & Body"],["👩🏽‍🚒","woman firefighter: medium skin tone","People & Body"],["👩🏾‍🚒","woman firefighter: medium-dark skin tone","People & Body"],["👩🏿‍🚒","woman firefighter: dark skin tone","People & Body"],["👮","police officer","People & Body"],["👮🏻","police officer: light skin tone","People & Body"],["👮🏼","police officer: medium-light skin tone","People & Body"],["👮🏽","police officer: medium skin tone","People & Body"],["👮🏾","police officer: medium-dark skin tone","People & Body"],["👮🏿","police officer: dark skin tone","People & Body"],["👮‍♂️","man police officer","People & Body"],["👮🏻‍♂️","man police officer: light skin tone","People & Body"],["👮🏼‍♂️","man police officer: medium-light skin tone","People & Body"],["👮🏽‍♂️","man police officer: medium skin tone","People & Body"],["👮🏾‍♂️","man police officer: medium-dark skin tone","People & Body"],["👮🏿‍♂️","man police officer: dark skin tone","People & Body"],["👮‍♀️","woman police officer","People & Body"],["👮🏻‍♀️","woman police officer: light skin tone","People & Body"],["👮🏼‍♀️","woman police officer: medium-light skin tone","People & Body"],["👮🏽‍♀️","woman police officer: medium skin tone","People & Body"],["👮🏾‍♀️","woman police officer: medium-dark skin tone","People & Body"],["👮🏿‍♀️","woman police officer: dark skin tone","People & Body"],["🕵️","detective","People & Body"],["🕵🏻","detective: light skin tone","People & Body"],["🕵🏼","detective: medium-light skin tone","People & Body"],["🕵🏽","detective: medium skin tone","People & Body"],["🕵🏾","detective: medium-dark skin tone","People & Body"],["🕵🏿","detective: dark skin tone","People & Body"],["🕵️‍♂️","man detective","People & Body"],["🕵🏻‍♂️","man detective: light skin tone","People & Body"],["🕵🏼‍♂️","man detective: medium-light skin tone","People & Body"],["🕵🏽‍♂️","man detective: medium skin tone","People & Body"],["🕵🏾‍♂️","man detective: medium-dark skin tone","People & Body"],["🕵🏿‍♂️","man detective: dark skin tone","People & Body"],["🕵️‍♀️","woman detective","People & Body"],["🕵🏻‍♀️","woman detective: light skin tone","People & Body"],["🕵🏼‍♀️","woman detective: medium-light skin tone","People & Body"],["🕵🏽‍♀️","woman detective: medium skin tone","People & Body"],["🕵🏾‍♀️","woman detective: medium-dark skin tone","People & Body"],["🕵🏿‍♀️","woman detective: dark skin tone","People & Body"],["💂","guard","People & Body"],["💂🏻","guard: light skin tone","People & Body"],["💂🏼","guard: medium-light skin tone","People & Body"],["💂🏽","guard: medium skin tone","People & Body"],["💂🏾","guard: medium-dark skin tone","People & Body"],["💂🏿","guard: dark skin tone","People & Body"],["💂‍♂️","man guard","People & Body"],["💂🏻‍♂️","man guard: light skin tone","People & Body"],["💂🏼‍♂️","man guard: medium-light skin tone","People & Body"],["💂🏽‍♂️","man guard: medium skin tone","People & Body"],["💂🏾‍♂️","man guard: medium-dark skin tone","People & Body"],["💂🏿‍♂️","man guard: dark skin tone","People & Body"],["💂‍♀️","woman guard","People & Body"],["💂🏻‍♀️","woman guard: light skin tone","People & Body"],["💂🏼‍♀️","woman guard: medium-light skin tone","People & Body"],["💂🏽‍♀️","woman guard: medium skin tone","People & Body"],["💂🏾‍♀️","woman guard: medium-dark skin tone","People & Body"],["💂🏿‍♀️","woman guard: dark skin tone","People & Body"],["🥷","ninja","People & Body"],["🥷🏻","ninja: light skin tone","People & Body"],["🥷🏼","ninja: medium-light skin tone","People & Body"],["🥷🏽","ninja: medium skin tone","People & Body"],["🥷🏾","ninja: medium-dark skin tone","People & Body"],["🥷🏿","ninja: dark skin tone","People & Body"],["👷","construction worker","People & Body"],["👷🏻","construction worker: light skin tone","People & Body"],["👷🏼","construction worker: medium-light skin tone","People & Body"],["👷🏽","construction worker: medium skin tone","People & Body"],["👷🏾","construction worker: medium-dark skin tone","People & Body"],["👷🏿","construction worker: dark skin tone","People & Body"],["👷‍♂️","man construction worker","People & Body"],["👷🏻‍♂️","man construction worker: light skin tone","People & Body"],["👷🏼‍♂️","man construction worker: medium-light skin tone","People & Body"],["👷🏽‍♂️","man construction worker: medium skin tone","People & Body"],["👷🏾‍♂️","man construction worker: medium-dark skin tone","People & Body"],["👷🏿‍♂️","man construction worker: dark skin tone","People & Body"],["👷‍♀️","woman construction worker","People & Body"],["👷🏻‍♀️","woman construction worker: light skin tone","People & Body"],["👷🏼‍♀️","woman construction worker: medium-light skin tone","People & Body"],["👷🏽‍♀️","woman construction worker: medium skin tone","People & Body"],["👷🏾‍♀️","woman construction worker: medium-dark skin tone","People & Body"],["👷🏿‍♀️","woman construction worker: dark skin tone","People & Body"],["🫅","person with crown","People & Body"],["🫅🏻","person with crown: light skin tone","People & Body"],["🫅🏼","person with crown: medium-light skin tone","People & Body"],["🫅🏽","person with crown: medium skin tone","People & Body"],["🫅🏾","person with crown: medium-dark skin tone","People & Body"],["🫅🏿","person with crown: dark skin tone","People & Body"],["🤴","prince","People & Body"],["🤴🏻","prince: light skin tone","People & Body"],["🤴🏼","prince: medium-light skin tone","People & Body"],["🤴🏽","prince: medium skin tone","People & Body"],["🤴🏾","prince: medium-dark skin tone","People & Body"],["🤴🏿","prince: dark skin tone","People & Body"],["👸","princess","People & Body"],["👸🏻","princess: light skin tone","People & Body"],["👸🏼","princess: medium-light skin tone","People & Body"],["👸🏽","princess: medium skin tone","People & Body"],["👸🏾","princess: medium-dark skin tone","People & Body"],["👸🏿","princess: dark skin tone","People & Body"],["👳","person wearing turban","People & Body"],["👳🏻","person wearing turban: light skin tone","People & Body"],["👳🏼","person wearing turban: medium-light skin tone","People & Body"],["👳🏽","person wearing turban: medium skin tone","People & Body"],["👳🏾","person wearing turban: medium-dark skin tone","People & Body"],["👳🏿","person wearing turban: dark skin tone","People & Body"],["👳‍♂️","man wearing turban","People & Body"],["👳🏻‍♂️","man wearing turban: light skin tone","People & Body"],["👳🏼‍♂️","man wearing turban: medium-light skin tone","People & Body"],["👳🏽‍♂️","man wearing turban: medium skin tone","People & Body"],["👳🏾‍♂️","man wearing turban: medium-dark skin tone","People & Body"],["👳🏿‍♂️","man wearing turban: dark skin tone","People & Body"],["👳‍♀️","woman wearing turban","People & Body"],["👳🏻‍♀️","woman wearing turban: light skin tone","People & Body"],["👳🏼‍♀️","woman wearing turban: medium-light skin tone","People & Body"],["👳🏽‍♀️","woman wearing turban: medium skin tone","People & Body"],["👳🏾‍♀️","woman wearing turban: medium-dark skin tone","People & Body"],["👳🏿‍♀️","woman wearing turban: dark skin tone","People & Body"],["👲","person with skullcap","People & Body"],["👲🏻","person with skullcap: light skin tone","People & Body"],["👲🏼","person with skullcap: medium-light skin tone","People & Body"],["👲🏽","person with skullcap: medium skin tone","People & Body"],["👲🏾","person with skullcap: medium-dark skin tone","People & Body"],["👲🏿","person with skullcap: dark skin tone","People & Body"],["🧕","woman with headscarf","People & Body"],["🧕🏻","woman with headscarf: light skin tone","People & Body"],["🧕🏼","woman with headscarf: medium-light skin tone","People & Body"],["🧕🏽","woman with headscarf: medium skin tone","People & Body"],["🧕🏾","woman with headscarf: medium-dark skin tone","People & Body"],["🧕🏿","woman with headscarf: dark skin tone","People & Body"],["🤵","person in tuxedo","People & Body"],["🤵🏻","person in tuxedo: light skin tone","People & Body"],["🤵🏼","person in tuxedo: medium-light skin tone","People & Body"],["🤵🏽","person in tuxedo: medium skin tone","People & Body"],["🤵🏾","person in tuxedo: medium-dark skin tone","People & Body"],["🤵🏿","person in tuxedo: dark skin tone","People & Body"],["🤵‍♂️","man in tuxedo","People & Body"],["🤵🏻‍♂️","man in tuxedo: light skin tone","People & Body"],["🤵🏼‍♂️","man in tuxedo: medium-light skin tone","People & Body"],["🤵🏽‍♂️","man in tuxedo: medium skin tone","People & Body"],["🤵🏾‍♂️","man in tuxedo: medium-dark skin tone","People & Body"],["🤵🏿‍♂️","man in tuxedo: dark skin tone","People & Body"],["🤵‍♀️","woman in tuxedo","People & Body"],["🤵🏻‍♀️","woman in tuxedo: light skin tone","People & Body"],["🤵🏼‍♀️","woman in tuxedo: medium-light skin tone","People & Body"],["🤵🏽‍♀️","woman in tuxedo: medium skin tone","People & Body"],["🤵🏾‍♀️","woman in tuxedo: medium-dark skin tone","People & Body"],["🤵🏿‍♀️","woman in tuxedo: dark skin tone","People & Body"],["👰","person with veil","People & Body"],["👰🏻","person with veil: light skin tone","People & Body"],["👰🏼","person with veil: medium-light skin tone","People & Body"],["👰🏽","person with veil: medium skin tone","People & Body"],["👰🏾","person with veil: medium-dark skin tone","People & Body"],["👰🏿","person with veil: dark skin tone","People & Body"],["👰‍♂️","man with veil","People & Body"],["👰🏻‍♂️","man with veil: light skin tone","People & Body"],["👰🏼‍♂️","man with veil: medium-light skin tone","People & Body"],["👰🏽‍♂️","man with veil: medium skin tone","People & Body"],["👰🏾‍♂️","man with veil: medium-dark skin tone","People & Body"],["👰🏿‍♂️","man with veil: dark skin tone","People & Body"],["👰‍♀️","woman with veil","People & Body"],["👰🏻‍♀️","woman with veil: light skin tone","People & Body"],["👰🏼‍♀️","woman with veil: medium-light skin tone","People & Body"],["👰🏽‍♀️","woman with veil: medium skin tone","People & Body"],["👰🏾‍♀️","woman with veil: medium-dark skin tone","People & Body"],["👰🏿‍♀️","woman with veil: dark skin tone","People & Body"],["🤰","pregnant woman","People & Body"],["🤰🏻","pregnant woman: light skin tone","People & Body"],["🤰🏼","pregnant woman: medium-light skin tone","People & Body"],["🤰🏽","pregnant woman: medium skin tone","People & Body"],["🤰🏾","pregnant woman: medium-dark skin tone","People & Body"],["🤰🏿","pregnant woman: dark skin tone","People & Body"],["🫃","pregnant man","People & Body"],["🫃🏻","pregnant man: light skin tone","People & Body"],["🫃🏼","pregnant man: medium-light skin tone","People & Body"],["🫃🏽","pregnant man: medium skin tone","People & Body"],["🫃🏾","pregnant man: medium-dark skin tone","People & Body"],["🫃🏿","pregnant man: dark skin tone","People & Body"],["🫄","pregnant person","People & Body"],["🫄🏻","pregnant person: light skin tone","People & Body"],["🫄🏼","pregnant person: medium-light skin tone","People & Body"],["🫄🏽","pregnant person: medium skin tone","People & Body"],["🫄🏾","pregnant person: medium-dark skin tone","People & Body"],["🫄🏿","pregnant person: dark skin tone","People & Body"],["🤱","breast-feeding","People & Body"],["🤱🏻","breast-feeding: light skin tone","People & Body"],["🤱🏼","breast-feeding: medium-light skin tone","People & Body"],["🤱🏽","breast-feeding: medium skin tone","People & Body"],["🤱🏾","breast-feeding: medium-dark skin tone","People & Body"],["🤱🏿","breast-feeding: dark skin tone","People & Body"],["👩‍🍼","woman feeding baby","People & Body"],["👩🏻‍🍼","woman feeding baby: light skin tone","People & Body"],["👩🏼‍🍼","woman feeding baby: medium-light skin tone","People & Body"],["👩🏽‍🍼","woman feeding baby: medium skin tone","People & Body"],["👩🏾‍🍼","woman feeding baby: medium-dark skin tone","People & Body"],["👩🏿‍🍼","woman feeding baby: dark skin tone","People & Body"],["👨‍🍼","man feeding baby","People & Body"],["👨🏻‍🍼","man feeding baby: light skin tone","People & Body"],["👨🏼‍🍼","man feeding baby: medium-light skin tone","People & Body"],["👨🏽‍🍼","man feeding baby: medium skin tone","People & Body"],["👨🏾‍🍼","man feeding baby: medium-dark skin tone","People & Body"],["👨🏿‍🍼","man feeding baby: dark skin tone","People & Body"],["🧑‍🍼","person feeding baby","People & Body"],["🧑🏻‍🍼","person feeding baby: light skin tone","People & Body"],["🧑🏼‍🍼","person feeding baby: medium-light skin tone","People & Body"],["🧑🏽‍🍼","person feeding baby: medium skin tone","People & Body"],["🧑🏾‍🍼","person feeding baby: medium-dark skin tone","People & Body"],["🧑🏿‍🍼","person feeding baby: dark skin tone","People & Body"],["👼","baby angel","People & Body"],["👼🏻","baby angel: light skin tone","People & Body"],["👼🏼","baby angel: medium-light skin tone","People & Body"],["👼🏽","baby angel: medium skin tone","People & Body"],["👼🏾","baby angel: medium-dark skin tone","People & Body"],["👼🏿","baby angel: dark skin tone","People & Body"],["🎅","Santa Claus","People & Body"],["🎅🏻","Santa Claus: light skin tone","People & Body"],["🎅🏼","Santa Claus: medium-light skin tone","People & Body"],["🎅🏽","Santa Claus: medium skin tone","People & Body"],["🎅🏾","Santa Claus: medium-dark skin tone","People & Body"],["🎅🏿","Santa Claus: dark skin tone","People & Body"],["🤶","Mrs. Claus","People & Body"],["🤶🏻","Mrs. Claus: light skin tone","People & Body"],["🤶🏼","Mrs. Claus: medium-light skin tone","People & Body"],["🤶🏽","Mrs. Claus: medium skin tone","People & Body"],["🤶🏾","Mrs. Claus: medium-dark skin tone","People & Body"],["🤶🏿","Mrs. Claus: dark skin tone","People & Body"],["🧑‍🎄","Mx Claus","People & Body"],["🧑🏻‍🎄","Mx Claus: light skin tone","People & Body"],["🧑🏼‍🎄","Mx Claus: medium-light skin tone","People & Body"],["🧑🏽‍🎄","Mx Claus: medium skin tone","People & Body"],["🧑🏾‍🎄","Mx Claus: medium-dark skin tone","People & Body"],["🧑🏿‍🎄","Mx Claus: dark skin tone","People & Body"],["🦸","superhero","People & Body"],["🦸🏻","superhero: light skin tone","People & Body"],["🦸🏼","superhero: medium-light skin tone","People & Body"],["🦸🏽","superhero: medium skin tone","People & Body"],["🦸🏾","superhero: medium-dark skin tone","People & Body"],["🦸🏿","superhero: dark skin tone","People & Body"],["🦸‍♂️","man superhero","People & Body"],["🦸🏻‍♂️","man superhero: light skin tone","People & Body"],["🦸🏼‍♂️","man superhero: medium-light skin tone","People & Body"],["🦸🏽‍♂️","man superhero: medium skin tone","People & Body"],["🦸🏾‍♂️","man superhero: medium-dark skin tone","People & Body"],["🦸🏿‍♂️","man superhero: dark skin tone","People & Body"],["🦸‍♀️","woman superhero","People & Body"],["🦸🏻‍♀️","woman superhero: light skin tone","People & Body"],["🦸🏼‍♀️","woman superhero: medium-light skin tone","People & Body"],["🦸🏽‍♀️","woman superhero: medium skin tone","People & Body"],["🦸🏾‍♀️","woman superhero: medium-dark skin tone","People & Body"],["🦸🏿‍♀️","woman superhero: dark skin tone","People & Body"],["🦹","supervillain","People & Body"],["🦹🏻","supervillain: light skin tone","People & Body"],["🦹🏼","supervillain: medium-light skin tone","People & Body"],["🦹🏽","supervillain: medium skin tone","People & Body"],["🦹🏾","supervillain: medium-dark skin tone","People & Body"],["🦹🏿","supervillain: dark skin tone","People & Body"],["🦹‍♂️","man supervillain","People & Body"],["🦹🏻‍♂️","man supervillain: light skin tone","People & Body"],["🦹🏼‍♂️","man supervillain: medium-light skin tone","People & Body"],["🦹🏽‍♂️","man supervillain: medium skin tone","People & Body"],["🦹🏾‍♂️","man supervillain: medium-dark skin tone","People & Body"],["🦹🏿‍♂️","man supervillain: dark skin tone","People & Body"],["🦹‍♀️","woman supervillain","People & Body"],["🦹🏻‍♀️","woman supervillain: light skin tone","People & Body"],["🦹🏼‍♀️","woman supervillain: medium-light skin tone","People & Body"],["🦹🏽‍♀️","woman supervillain: medium skin tone","People & Body"],["🦹🏾‍♀️","woman supervillain: medium-dark skin tone","People & Body"],["🦹🏿‍♀️","woman supervillain: dark skin tone","People & Body"],["🧙","mage","People & Body"],["🧙🏻","mage: light skin tone","People & Body"],["🧙🏼","mage: medium-light skin tone","People & Body"],["🧙🏽","mage: medium skin tone","People & Body"],["🧙🏾","mage: medium-dark skin tone","People & Body"],["🧙🏿","mage: dark skin tone","People & Body"],["🧙‍♂️","man mage","People & Body"],["🧙🏻‍♂️","man mage: light skin tone","People & Body"],["🧙🏼‍♂️","man mage: medium-light skin tone","People & Body"],["🧙🏽‍♂️","man mage: medium skin tone","People & Body"],["🧙🏾‍♂️","man mage: medium-dark skin tone","People & Body"],["🧙🏿‍♂️","man mage: dark skin tone","People & Body"],["🧙‍♀️","woman mage","People & Body"],["🧙🏻‍♀️","woman mage: light skin tone","People & Body"],["🧙🏼‍♀️","woman mage: medium-light skin tone","People & Body"],["🧙🏽‍♀️","woman mage: medium skin tone","People & Body"],["🧙🏾‍♀️","woman mage: medium-dark skin tone","People & Body"],["🧙🏿‍♀️","woman mage: dark skin tone","People & Body"],["🧚","fairy","People & Body"],["🧚🏻","fairy: light skin tone","People & Body"],["🧚🏼","fairy: medium-light skin tone","People & Body"],["🧚🏽","fairy: medium skin tone","People & Body"],["🧚🏾","fairy: medium-dark skin tone","People & Body"],["🧚🏿","fairy: dark skin tone","People & Body"],["🧚‍♂️","man fairy","People & Body"],["🧚🏻‍♂️","man fairy: light skin tone","People & Body"],["🧚🏼‍♂️","man fairy: medium-light skin tone","People & Body"],["🧚🏽‍♂️","man fairy: medium skin tone","People & Body"],["🧚🏾‍♂️","man fairy: medium-dark skin tone","People & Body"],["🧚🏿‍♂️","man fairy: dark skin tone","People & Body"],["🧚‍♀️","woman fairy","People & Body"],["🧚🏻‍♀️","woman fairy: light skin tone","People & Body"],["🧚🏼‍♀️","woman fairy: medium-light skin tone","People & Body"],["🧚🏽‍♀️","woman fairy: medium skin tone","People & Body"],["🧚🏾‍♀️","woman fairy: medium-dark skin tone","People & Body"],["🧚🏿‍♀️","woman fairy: dark skin tone","People & Body"],["🧛","vampire","People & Body"],["🧛🏻","vampire: light skin tone","People & Body"],["🧛🏼","vampire: medium-light skin tone","People & Body"],["🧛🏽","vampire: medium skin tone","People & Body"],["🧛🏾","vampire: medium-dark skin tone","People & Body"],["🧛🏿","vampire: dark skin tone","People & Body"],["🧛‍♂️","man vampire","People & Body"],["🧛🏻‍♂️","man vampire: light skin tone","People & Body"],["🧛🏼‍♂️","man vampire: medium-light skin tone","People & Body"],["🧛🏽‍♂️","man vampire: medium skin tone","People & Body"],["🧛🏾‍♂️","man vampire: medium-dark skin tone","People & Body"],["🧛🏿‍♂️","man vampire: dark skin tone","People & Body"],["🧛‍♀️","woman vampire","People & Body"],["🧛🏻‍♀️","woman vampire: light skin tone","People & Body"],["🧛🏼‍♀️","woman vampire: medium-light skin tone","People & Body"],["🧛🏽‍♀️","woman vampire: medium skin tone","People & Body"],["🧛🏾‍♀️","woman vampire: medium-dark skin tone","People & Body"],["🧛🏿‍♀️","woman vampire: dark skin tone","People & Body"],["🧜","merperson","People & Body"],["🧜🏻","merperson: light skin tone","People & Body"],["🧜🏼","merperson: medium-light skin tone","People & Body"],["🧜🏽","merperson: medium skin tone","People & Body"],["🧜🏾","merperson: medium-dark skin tone","People & Body"],["🧜🏿","merperson: dark skin tone","People & Body"],["🧜‍♂️","merman","People & Body"],["🧜🏻‍♂️","merman: light skin tone","People & Body"],["🧜🏼‍♂️","merman: medium-light skin tone","People & Body"],["🧜🏽‍♂️","merman: medium skin tone","People & Body"],["🧜🏾‍♂️","merman: medium-dark skin tone","People & Body"],["🧜🏿‍♂️","merman: dark skin tone","People & Body"],["🧜‍♀️","mermaid","People & Body"],["🧜🏻‍♀️","mermaid: light skin tone","People & Body"],["🧜🏼‍♀️","mermaid: medium-light skin tone","People & Body"],["🧜🏽‍♀️","mermaid: medium skin tone","People & Body"],["🧜🏾‍♀️","mermaid: medium-dark skin tone","People & Body"],["🧜🏿‍♀️","mermaid: dark skin tone","People & Body"],["🧝","elf","People & Body"],["🧝🏻","elf: light skin tone","People & Body"],["🧝🏼","elf: medium-light skin tone","People & Body"],["🧝🏽","elf: medium skin tone","People & Body"],["🧝🏾","elf: medium-dark skin tone","People & Body"],["🧝🏿","elf: dark skin tone","People & Body"],["🧝‍♂️","man elf","People & Body"],["🧝🏻‍♂️","man elf: light skin tone","People & Body"],["🧝🏼‍♂️","man elf: medium-light skin tone","People & Body"],["🧝🏽‍♂️","man elf: medium skin tone","People & Body"],["🧝🏾‍♂️","man elf: medium-dark skin tone","People & Body"],["🧝🏿‍♂️","man elf: dark skin tone","People & Body"],["🧝‍♀️","woman elf","People & Body"],["🧝🏻‍♀️","woman elf: light skin tone","People & Body"],["🧝🏼‍♀️","woman elf: medium-light skin tone","People & Body"],["🧝🏽‍♀️","woman elf: medium skin tone","People & Body"],["🧝🏾‍♀️","woman elf: medium-dark skin tone","People & Body"],["🧝🏿‍♀️","woman elf: dark skin tone","People & Body"],["🧞","genie","People & Body"],["🧞‍♂️","man genie","People & Body"],["🧞‍♀️","woman genie","People & Body"],["🧟","zombie","People & Body"],["🧟‍♂️","man zombie","People & Body"],["🧟‍♀️","woman zombie","People & Body"],["🧌","troll","People & Body"],["🫈","hairy creature","People & Body"],["💆","person getting massage","People & Body"],["💆🏻","person getting massage: light skin tone","People & Body"],["💆🏼","person getting massage: medium-light skin tone","People & Body"],["💆🏽","person getting massage: medium skin tone","People & Body"],["💆🏾","person getting massage: medium-dark skin tone","People & Body"],["💆🏿","person getting massage: dark skin tone","People & Body"],["💆‍♂️","man getting massage","People & Body"],["💆🏻‍♂️","man getting massage: light skin tone","People & Body"],["💆🏼‍♂️","man getting massage: medium-light skin tone","People & Body"],["💆🏽‍♂️","man getting massage: medium skin tone","People & Body"],["💆🏾‍♂️","man getting massage: medium-dark skin tone","People & Body"],["💆🏿‍♂️","man getting massage: dark skin tone","People & Body"],["💆‍♀️","woman getting massage","People & Body"],["💆🏻‍♀️","woman getting massage: light skin tone","People & Body"],["💆🏼‍♀️","woman getting massage: medium-light skin tone","People & Body"],["💆🏽‍♀️","woman getting massage: medium skin tone","People & Body"],["💆🏾‍♀️","woman getting massage: medium-dark skin tone","People & Body"],["💆🏿‍♀️","woman getting massage: dark skin tone","People & Body"],["💇","person getting haircut","People & Body"],["💇🏻","person getting haircut: light skin tone","People & Body"],["💇🏼","person getting haircut: medium-light skin tone","People & Body"],["💇🏽","person getting haircut: medium skin tone","People & Body"],["💇🏾","person getting haircut: medium-dark skin tone","People & Body"],["💇🏿","person getting haircut: dark skin tone","People & Body"],["💇‍♂️","man getting haircut","People & Body"],["💇🏻‍♂️","man getting haircut: light skin tone","People & Body"],["💇🏼‍♂️","man getting haircut: medium-light skin tone","People & Body"],["💇🏽‍♂️","man getting haircut: medium skin tone","People & Body"],["💇🏾‍♂️","man getting haircut: medium-dark skin tone","People & Body"],["💇🏿‍♂️","man getting haircut: dark skin tone","People & Body"],["💇‍♀️","woman getting haircut","People & Body"],["💇🏻‍♀️","woman getting haircut: light skin tone","People & Body"],["💇🏼‍♀️","woman getting haircut: medium-light skin tone","People & Body"],["💇🏽‍♀️","woman getting haircut: medium skin tone","People & Body"],["💇🏾‍♀️","woman getting haircut: medium-dark skin tone","People & Body"],["💇🏿‍♀️","woman getting haircut: dark skin tone","People & Body"],["🚶","person walking","People & Body"],["🚶🏻","person walking: light skin tone","People & Body"],["🚶🏼","person walking: medium-light skin tone","People & Body"],["🚶🏽","person walking: medium skin tone","People & Body"],["🚶🏾","person walking: medium-dark skin tone","People & Body"],["🚶🏿","person walking: dark skin tone","People & Body"],["🚶‍♂️","man walking","People & Body"],["🚶🏻‍♂️","man walking: light skin tone","People & Body"],["🚶🏼‍♂️","man walking: medium-light skin tone","People & Body"],["🚶🏽‍♂️","man walking: medium skin tone","People & Body"],["🚶🏾‍♂️","man walking: medium-dark skin tone","People & Body"],["🚶🏿‍♂️","man walking: dark skin tone","People & Body"],["🚶‍♀️","woman walking","People & Body"],["🚶🏻‍♀️","woman walking: light skin tone","People & Body"],["🚶🏼‍♀️","woman walking: medium-light skin tone","People & Body"],["🚶🏽‍♀️","woman walking: medium skin tone","People & Body"],["🚶🏾‍♀️","woman walking: medium-dark skin tone","People & Body"],["🚶🏿‍♀️","woman walking: dark skin tone","People & Body"],["🚶‍➡️","person walking facing right","People & Body"],["🚶🏻‍➡️","person walking facing right: light skin tone","People & Body"],["🚶🏼‍➡️","person walking facing right: medium-light skin tone","People & Body"],["🚶🏽‍➡️","person walking facing right: medium skin tone","People & Body"],["🚶🏾‍➡️","person walking facing right: medium-dark skin tone","People & Body"],["🚶🏿‍➡️","person walking facing right: dark skin tone","People & Body"],["🚶‍♀️‍➡️","woman walking facing right","People & Body"],["🚶🏻‍♀️‍➡️","woman walking facing right: light skin tone","People & Body"],["🚶🏼‍♀️‍➡️","woman walking facing right: medium-light skin tone","People & Body"],["🚶🏽‍♀️‍➡️","woman walking facing right: medium skin tone","People & Body"],["🚶🏾‍♀️‍➡️","woman walking facing right: medium-dark skin tone","People & Body"],["🚶🏿‍♀️‍➡️","woman walking facing right: dark skin tone","People & Body"],["🚶‍♂️‍➡️","man walking facing right","People & Body"],["🚶🏻‍♂️‍➡️","man walking facing right: light skin tone","People & Body"],["🚶🏼‍♂️‍➡️","man walking facing right: medium-light skin tone","People & Body"],["🚶🏽‍♂️‍➡️","man walking facing right: medium skin tone","People & Body"],["🚶🏾‍♂️‍➡️","man walking facing right: medium-dark skin tone","People & Body"],["🚶🏿‍♂️‍➡️","man walking facing right: dark skin tone","People & Body"],["🧍","person standing","People & Body"],["🧍🏻","person standing: light skin tone","People & Body"],["🧍🏼","person standing: medium-light skin tone","People & Body"],["🧍🏽","person standing: medium skin tone","People & Body"],["🧍🏾","person standing: medium-dark skin tone","People & Body"],["🧍🏿","person standing: dark skin tone","People & Body"],["🧍‍♂️","man standing","People & Body"],["🧍🏻‍♂️","man standing: light skin tone","People & Body"],["🧍🏼‍♂️","man standing: medium-light skin tone","People & Body"],["🧍🏽‍♂️","man standing: medium skin tone","People & Body"],["🧍🏾‍♂️","man standing: medium-dark skin tone","People & Body"],["🧍🏿‍♂️","man standing: dark skin tone","People & Body"],["🧍‍♀️","woman standing","People & Body"],["🧍🏻‍♀️","woman standing: light skin tone","People & Body"],["🧍🏼‍♀️","woman standing: medium-light skin tone","People & Body"],["🧍🏽‍♀️","woman standing: medium skin tone","People & Body"],["🧍🏾‍♀️","woman standing: medium-dark skin tone","People & Body"],["🧍🏿‍♀️","woman standing: dark skin tone","People & Body"],["🧎","person kneeling","People & Body"],["🧎🏻","person kneeling: light skin tone","People & Body"],["🧎🏼","person kneeling: medium-light skin tone","People & Body"],["🧎🏽","person kneeling: medium skin tone","People & Body"],["🧎🏾","person kneeling: medium-dark skin tone","People & Body"],["🧎🏿","person kneeling: dark skin tone","People & Body"],["🧎‍♂️","man kneeling","People & Body"],["🧎🏻‍♂️","man kneeling: light skin tone","People & Body"],["🧎🏼‍♂️","man kneeling: medium-light skin tone","People & Body"],["🧎🏽‍♂️","man kneeling: medium skin tone","People & Body"],["🧎🏾‍♂️","man kneeling: medium-dark skin tone","People & Body"],["🧎🏿‍♂️","man kneeling: dark skin tone","People & Body"],["🧎‍♀️","woman kneeling","People & Body"],["🧎🏻‍♀️","woman kneeling: light skin tone","People & Body"],["🧎🏼‍♀️","woman kneeling: medium-light skin tone","People & Body"],["🧎🏽‍♀️","woman kneeling: medium skin tone","People & Body"],["🧎🏾‍♀️","woman kneeling: medium-dark skin tone","People & Body"],["🧎🏿‍♀️","woman kneeling: dark skin tone","People & Body"],["🧎‍➡️","person kneeling facing right","People & Body"],["🧎🏻‍➡️","person kneeling facing right: light skin tone","People & Body"],["🧎🏼‍➡️","person kneeling facing right: medium-light skin tone","People & Body"],["🧎🏽‍➡️","person kneeling facing right: medium skin tone","People & Body"],["🧎🏾‍➡️","person kneeling facing right: medium-dark skin tone","People & Body"],["🧎🏿‍➡️","person kneeling facing right: dark skin tone","People & Body"],["🧎‍♀️‍➡️","woman kneeling facing right","People & Body"],["🧎🏻‍♀️‍➡️","woman kneeling facing right: light skin tone","People & Body"],["🧎🏼‍♀️‍➡️","woman kneeling facing right: medium-light skin tone","People & Body"],["🧎🏽‍♀️‍➡️","woman kneeling facing right: medium skin tone","People & Body"],["🧎🏾‍♀️‍➡️","woman kneeling facing right: medium-dark skin tone","People & Body"],["🧎🏿‍♀️‍➡️","woman kneeling facing right: dark skin tone","People & Body"],["🧎‍♂️‍➡️","man kneeling facing right","People & Body"],["🧎🏻‍♂️‍➡️","man kneeling facing right: light skin tone","People & Body"],["🧎🏼‍♂️‍➡️","man kneeling facing right: medium-light skin tone","People & Body"],["🧎🏽‍♂️‍➡️","man kneeling facing right: medium skin tone","People & Body"],["🧎🏾‍♂️‍➡️","man kneeling facing right: medium-dark skin tone","People & Body"],["🧎🏿‍♂️‍➡️","man kneeling facing right: dark skin tone","People & Body"],["🧑‍🦯","person with white cane","People & Body"],["🧑🏻‍🦯","person with white cane: light skin tone","People & Body"],["🧑🏼‍🦯","person with white cane: medium-light skin tone","People & Body"],["🧑🏽‍🦯","person with white cane: medium skin tone","People & Body"],["🧑🏾‍🦯","person with white cane: medium-dark skin tone","People & Body"],["🧑🏿‍🦯","person with white cane: dark skin tone","People & Body"],["🧑‍🦯‍➡️","person with white cane facing right","People & Body"],["🧑🏻‍🦯‍➡️","person with white cane facing right: light skin tone","People & Body"],["🧑🏼‍🦯‍➡️","person with white cane facing right: medium-light skin tone","People & Body"],["🧑🏽‍🦯‍➡️","person with white cane facing right: medium skin tone","People & Body"],["🧑🏾‍🦯‍➡️","person with white cane facing right: medium-dark skin tone","People & Body"],["🧑🏿‍🦯‍➡️","person with white cane facing right: dark skin tone","People & Body"],["👨‍🦯","man with white cane","People & Body"],["👨🏻‍🦯","man with white cane: light skin tone","People & Body"],["👨🏼‍🦯","man with white cane: medium-light skin tone","People & Body"],["👨🏽‍🦯","man with white cane: medium skin tone","People & Body"],["👨🏾‍🦯","man with white cane: medium-dark skin tone","People & Body"],["👨🏿‍🦯","man with white cane: dark skin tone","People & Body"],["👨‍🦯‍➡️","man with white cane facing right","People & Body"],["👨🏻‍🦯‍➡️","man with white cane facing right: light skin tone","People & Body"],["👨🏼‍🦯‍➡️","man with white cane facing right: medium-light skin tone","People & Body"],["👨🏽‍🦯‍➡️","man with white cane facing right: medium skin tone","People & Body"],["👨🏾‍🦯‍➡️","man with white cane facing right: medium-dark skin tone","People & Body"],["👨🏿‍🦯‍➡️","man with white cane facing right: dark skin tone","People & Body"],["👩‍🦯","woman with white cane","People & Body"],["👩🏻‍🦯","woman with white cane: light skin tone","People & Body"],["👩🏼‍🦯","woman with white cane: medium-light skin tone","People & Body"],["👩🏽‍🦯","woman with white cane: medium skin tone","People & Body"],["👩🏾‍🦯","woman with white cane: medium-dark skin tone","People & Body"],["👩🏿‍🦯","woman with white cane: dark skin tone","People & Body"],["👩‍🦯‍➡️","woman with white cane facing right","People & Body"],["👩🏻‍🦯‍➡️","woman with white cane facing right: light skin tone","People & Body"],["👩🏼‍🦯‍➡️","woman with white cane facing right: medium-light skin tone","People & Body"],["👩🏽‍🦯‍➡️","woman with white cane facing right: medium skin tone","People & Body"],["👩🏾‍🦯‍➡️","woman with white cane facing right: medium-dark skin tone","People & Body"],["👩🏿‍🦯‍➡️","woman with white cane facing right: dark skin tone","People & Body"],["🧑‍🦼","person in motorized wheelchair","People & Body"],["🧑🏻‍🦼","person in motorized wheelchair: light skin tone","People & Body"],["🧑🏼‍🦼","person in motorized wheelchair: medium-light skin tone","People & Body"],["🧑🏽‍🦼","person in motorized wheelchair: medium skin tone","People & Body"],["🧑🏾‍🦼","person in motorized wheelchair: medium-dark skin tone","People & Body"],["🧑🏿‍🦼","person in motorized wheelchair: dark skin tone","People & Body"],["🧑‍🦼‍➡️","person in motorized wheelchair facing right","People & Body"],["🧑🏻‍🦼‍➡️","person in motorized wheelchair facing right: light skin tone","People & Body"],["🧑🏼‍🦼‍➡️","person in motorized wheelchair facing right: medium-light skin tone","People & Body"],["🧑🏽‍🦼‍➡️","person in motorized wheelchair facing right: medium skin tone","People & Body"],["🧑🏾‍🦼‍➡️","person in motorized wheelchair facing right: medium-dark skin tone","People & Body"],["🧑🏿‍🦼‍➡️","person in motorized wheelchair facing right: dark skin tone","People & Body"],["👨‍🦼","man in motorized wheelchair","People & Body"],["👨🏻‍🦼","man in motorized wheelchair: light skin tone","People & Body"],["👨🏼‍🦼","man in motorized wheelchair: medium-light skin tone","People & Body"],["👨🏽‍🦼","man in motorized wheelchair: medium skin tone","People & Body"],["👨🏾‍🦼","man in motorized wheelchair: medium-dark skin tone","People & Body"],["👨🏿‍🦼","man in motorized wheelchair: dark skin tone","People & Body"],["👨‍🦼‍➡️","man in motorized wheelchair facing right","People & Body"],["👨🏻‍🦼‍➡️","man in motorized wheelchair facing right: light skin tone","People & Body"],["👨🏼‍🦼‍➡️","man in motorized wheelchair facing right: medium-light skin tone","People & Body"],["👨🏽‍🦼‍➡️","man in motorized wheelchair facing right: medium skin tone","People & Body"],["👨🏾‍🦼‍➡️","man in motorized wheelchair facing right: medium-dark skin tone","People & Body"],["👨🏿‍🦼‍➡️","man in motorized wheelchair facing right: dark skin tone","People & Body"],["👩‍🦼","woman in motorized wheelchair","People & Body"],["👩🏻‍🦼","woman in motorized wheelchair: light skin tone","People & Body"],["👩🏼‍🦼","woman in motorized wheelchair: medium-light skin tone","People & Body"],["👩🏽‍🦼","woman in motorized wheelchair: medium skin tone","People & Body"],["👩🏾‍🦼","woman in motorized wheelchair: medium-dark skin tone","People & Body"],["👩🏿‍🦼","woman in motorized wheelchair: dark skin tone","People & Body"],["👩‍🦼‍➡️","woman in motorized wheelchair facing right","People & Body"],["👩🏻‍🦼‍➡️","woman in motorized wheelchair facing right: light skin tone","People & Body"],["👩🏼‍🦼‍➡️","woman in motorized wheelchair facing right: medium-light skin tone","People & Body"],["👩🏽‍🦼‍➡️","woman in motorized wheelchair facing right: medium skin tone","People & Body"],["👩🏾‍🦼‍➡️","woman in motorized wheelchair facing right: medium-dark skin tone","People & Body"],["👩🏿‍🦼‍➡️","woman in motorized wheelchair facing right: dark skin tone","People & Body"],["🧑‍🦽","person in manual wheelchair","People & Body"],["🧑🏻‍🦽","person in manual wheelchair: light skin tone","People & Body"],["🧑🏼‍🦽","person in manual wheelchair: medium-light skin tone","People & Body"],["🧑🏽‍🦽","person in manual wheelchair: medium skin tone","People & Body"],["🧑🏾‍🦽","person in manual wheelchair: medium-dark skin tone","People & Body"],["🧑🏿‍🦽","person in manual wheelchair: dark skin tone","People & Body"],["🧑‍🦽‍➡️","person in manual wheelchair facing right","People & Body"],["🧑🏻‍🦽‍➡️","person in manual wheelchair facing right: light skin tone","People & Body"],["🧑🏼‍🦽‍➡️","person in manual wheelchair facing right: medium-light skin tone","People & Body"],["🧑🏽‍🦽‍➡️","person in manual wheelchair facing right: medium skin tone","People & Body"],["🧑🏾‍🦽‍➡️","person in manual wheelchair facing right: medium-dark skin tone","People & Body"],["🧑🏿‍🦽‍➡️","person in manual wheelchair facing right: dark skin tone","People & Body"],["👨‍🦽","man in manual wheelchair","People & Body"],["👨🏻‍🦽","man in manual wheelchair: light skin tone","People & Body"],["👨🏼‍🦽","man in manual wheelchair: medium-light skin tone","People & Body"],["👨🏽‍🦽","man in manual wheelchair: medium skin tone","People & Body"],["👨🏾‍🦽","man in manual wheelchair: medium-dark skin tone","People & Body"],["👨🏿‍🦽","man in manual wheelchair: dark skin tone","People & Body"],["👨‍🦽‍➡️","man in manual wheelchair facing right","People & Body"],["👨🏻‍🦽‍➡️","man in manual wheelchair facing right: light skin tone","People & Body"],["👨🏼‍🦽‍➡️","man in manual wheelchair facing right: medium-light skin tone","People & Body"],["👨🏽‍🦽‍➡️","man in manual wheelchair facing right: medium skin tone","People & Body"],["👨🏾‍🦽‍➡️","man in manual wheelchair facing right: medium-dark skin tone","People & Body"],["👨🏿‍🦽‍➡️","man in manual wheelchair facing right: dark skin tone","People & Body"],["👩‍🦽","woman in manual wheelchair","People & Body"],["👩🏻‍🦽","woman in manual wheelchair: light skin tone","People & Body"],["👩🏼‍🦽","woman in manual wheelchair: medium-light skin tone","People & Body"],["👩🏽‍🦽","woman in manual wheelchair: medium skin tone","People & Body"],["👩🏾‍🦽","woman in manual wheelchair: medium-dark skin tone","People & Body"],["👩🏿‍🦽","woman in manual wheelchair: dark skin tone","People & Body"],["👩‍🦽‍➡️","woman in manual wheelchair facing right","People & Body"],["👩🏻‍🦽‍➡️","woman in manual wheelchair facing right: light skin tone","People & Body"],["👩🏼‍🦽‍➡️","woman in manual wheelchair facing right: medium-light skin tone","People & Body"],["👩🏽‍🦽‍➡️","woman in manual wheelchair facing right: medium skin tone","People & Body"],["👩🏾‍🦽‍➡️","woman in manual wheelchair facing right: medium-dark skin tone","People & Body"],["👩🏿‍🦽‍➡️","woman in manual wheelchair facing right: dark skin tone","People & Body"],["🏃","person running","People & Body"],["🏃🏻","person running: light skin tone","People & Body"],["🏃🏼","person running: medium-light skin tone","People & Body"],["🏃🏽","person running: medium skin tone","People & Body"],["🏃🏾","person running: medium-dark skin tone","People & Body"],["🏃🏿","person running: dark skin tone","People & Body"],["🏃‍♂️","man running","People & Body"],["🏃🏻‍♂️","man running: light skin tone","People & Body"],["🏃🏼‍♂️","man running: medium-light skin tone","People & Body"],["🏃🏽‍♂️","man running: medium skin tone","People & Body"],["🏃🏾‍♂️","man running: medium-dark skin tone","People & Body"],["🏃🏿‍♂️","man running: dark skin tone","People & Body"],["🏃‍♀️","woman running","People & Body"],["🏃🏻‍♀️","woman running: light skin tone","People & Body"],["🏃🏼‍♀️","woman running: medium-light skin tone","People & Body"],["🏃🏽‍♀️","woman running: medium skin tone","People & Body"],["🏃🏾‍♀️","woman running: medium-dark skin tone","People & Body"],["🏃🏿‍♀️","woman running: dark skin tone","People & Body"],["🏃‍➡️","person running facing right","People & Body"],["🏃🏻‍➡️","person running facing right: light skin tone","People & Body"],["🏃🏼‍➡️","person running facing right: medium-light skin tone","People & Body"],["🏃🏽‍➡️","person running facing right: medium skin tone","People & Body"],["🏃🏾‍➡️","person running facing right: medium-dark skin tone","People & Body"],["🏃🏿‍➡️","person running facing right: dark skin tone","People & Body"],["🏃‍♀️‍➡️","woman running facing right","People & Body"],["🏃🏻‍♀️‍➡️","woman running facing right: light skin tone","People & Body"],["🏃🏼‍♀️‍➡️","woman running facing right: medium-light skin tone","People & Body"],["🏃🏽‍♀️‍➡️","woman running facing right: medium skin tone","People & Body"],["🏃🏾‍♀️‍➡️","woman running facing right: medium-dark skin tone","People & Body"],["🏃🏿‍♀️‍➡️","woman running facing right: dark skin tone","People & Body"],["🏃‍♂️‍➡️","man running facing right","People & Body"],["🏃🏻‍♂️‍➡️","man running facing right: light skin tone","People & Body"],["🏃🏼‍♂️‍➡️","man running facing right: medium-light skin tone","People & Body"],["🏃🏽‍♂️‍➡️","man running facing right: medium skin tone","People & Body"],["🏃🏾‍♂️‍➡️","man running facing right: medium-dark skin tone","People & Body"],["🏃🏿‍♂️‍➡️","man running facing right: dark skin tone","People & Body"],["🧑‍🩰","ballet dancer","People & Body"],["🧑🏻‍🩰","ballet dancer: light skin tone","People & Body"],["🧑🏼‍🩰","ballet dancer: medium-light skin tone","People & Body"],["🧑🏽‍🩰","ballet dancer: medium skin tone","People & Body"],["🧑🏾‍🩰","ballet dancer: medium-dark skin tone","People & Body"],["🧑🏿‍🩰","ballet dancer: dark skin tone","People & Body"],["💃","woman dancing","People & Body"],["💃🏻","woman dancing: light skin tone","People & Body"],["💃🏼","woman dancing: medium-light skin tone","People & Body"],["💃🏽","woman dancing: medium skin tone","People & Body"],["💃🏾","woman dancing: medium-dark skin tone","People & Body"],["💃🏿","woman dancing: dark skin tone","People & Body"],["🕺","man dancing","People & Body"],["🕺🏻","man dancing: light skin tone","People & Body"],["🕺🏼","man dancing: medium-light skin tone","People & Body"],["🕺🏽","man dancing: medium skin tone","People & Body"],["🕺🏾","man dancing: medium-dark skin tone","People & Body"],["🕺🏿","man dancing: dark skin tone","People & Body"],["🕴️","person in suit levitating","People & Body"],["🕴🏻","person in suit levitating: light skin tone","People & Body"],["🕴🏼","person in suit levitating: medium-light skin tone","People & Body"],["🕴🏽","person in suit levitating: medium skin tone","People & Body"],["🕴🏾","person in suit levitating: medium-dark skin tone","People & Body"],["🕴🏿","person in suit levitating: dark skin tone","People & Body"],["👯","people with bunny ears","People & Body"],["👯🏻","people with bunny ears: light skin tone","People & Body"],["👯🏼","people with bunny ears: medium-light skin tone","People & Body"],["👯🏽","people with bunny ears: medium skin tone","People & Body"],["👯🏾","people with bunny ears: medium-dark skin tone","People & Body"],["👯🏿","people with bunny ears: dark skin tone","People & Body"],["👯‍♂️","men with bunny ears","People & Body"],["👯🏻‍♂️","men with bunny ears: light skin tone","People & Body"],["👯🏼‍♂️","men with bunny ears: medium-light skin tone","People & Body"],["👯🏽‍♂️","men with bunny ears: medium skin tone","People & Body"],["👯🏾‍♂️","men with bunny ears: medium-dark skin tone","People & Body"],["👯🏿‍♂️","men with bunny ears: dark skin tone","People & Body"],["👯‍♀️","women with bunny ears","People & Body"],["👯🏻‍♀️","women with bunny ears: light skin tone","People & Body"],["👯🏼‍♀️","women with bunny ears: medium-light skin tone","People & Body"],["👯🏽‍♀️","women with bunny ears: medium skin tone","People & Body"],["👯🏾‍♀️","women with bunny ears: medium-dark skin tone","People & Body"],["👯🏿‍♀️","women with bunny ears: dark skin tone","People & Body"],["🧑🏻‍🐰‍🧑🏼","people with bunny ears: light skin tone, medium-light skin tone","People & Body"],["🧑🏻‍🐰‍🧑🏽","people with bunny ears: light skin tone, medium skin tone","People & Body"],["🧑🏻‍🐰‍🧑🏾","people with bunny ears: light skin tone, medium-dark skin tone","People & Body"],["🧑🏻‍🐰‍🧑🏿","people with bunny ears: light skin tone, dark skin tone","People & Body"],["🧑🏼‍🐰‍🧑🏻","people with bunny ears: medium-light skin tone, light skin tone","People & Body"],["🧑🏼‍🐰‍🧑🏽","people with bunny ears: medium-light skin tone, medium skin tone","People & Body"],["🧑🏼‍🐰‍🧑🏾","people with bunny ears: medium-light skin tone, medium-dark skin tone","People & Body"],["🧑🏼‍🐰‍🧑🏿","people with bunny ears: medium-light skin tone, dark skin tone","People & Body"],["🧑🏽‍🐰‍🧑🏻","people with bunny ears: medium skin tone, light skin tone","People & Body"],["🧑🏽‍🐰‍🧑🏼","people with bunny ears: medium skin tone, medium-light skin tone","People & Body"],["🧑🏽‍🐰‍🧑🏾","people with bunny ears: medium skin tone, medium-dark skin tone","People & Body"],["🧑🏽‍🐰‍🧑🏿","people with bunny ears: medium skin tone, dark skin tone","People & Body"],["🧑🏾‍🐰‍🧑🏻","people with bunny ears: medium-dark skin tone, light skin tone","People & Body"],["🧑🏾‍🐰‍🧑🏼","people with bunny ears: medium-dark skin tone, medium-light skin tone","People & Body"],["🧑🏾‍🐰‍🧑🏽","people with bunny ears: medium-dark skin tone, medium skin tone","People & Body"],["🧑🏾‍🐰‍🧑🏿","people with bunny ears: medium-dark skin tone, dark skin tone","People & Body"],["🧑🏿‍🐰‍🧑🏻","people with bunny ears: dark skin tone, light skin tone","People & Body"],["🧑🏿‍🐰‍🧑🏼","people with bunny ears: dark skin tone, medium-light skin tone","People & Body"],["🧑🏿‍🐰‍🧑🏽","people with bunny ears: dark skin tone, medium skin tone","People & Body"],["🧑🏿‍🐰‍🧑🏾","people with bunny ears: dark skin tone, medium-dark skin tone","People & Body"],["👨🏻‍🐰‍👨🏼","men with bunny ears: light skin tone, medium-light skin tone","People & Body"],["👨🏻‍🐰‍👨🏽","men with bunny ears: light skin tone, medium skin tone","People & Body"],["👨🏻‍🐰‍👨🏾","men with bunny ears: light skin tone, medium-dark skin tone","People & Body"],["👨🏻‍🐰‍👨🏿","men with bunny ears: light skin tone, dark skin tone","People & Body"],["👨🏼‍🐰‍👨🏻","men with bunny ears: medium-light skin tone, light skin tone","People & Body"],["👨🏼‍🐰‍👨🏽","men with bunny ears: medium-light skin tone, medium skin tone","People & Body"],["👨🏼‍🐰‍👨🏾","men with bunny ears: medium-light skin tone, medium-dark skin tone","People & Body"],["👨🏼‍🐰‍👨🏿","men with bunny ears: medium-light skin tone, dark skin tone","People & Body"],["👨🏽‍🐰‍👨🏻","men with bunny ears: medium skin tone, light skin tone","People & Body"],["👨🏽‍🐰‍👨🏼","men with bunny ears: medium skin tone, medium-light skin tone","People & Body"],["👨🏽‍🐰‍👨🏾","men with bunny ears: medium skin tone, medium-dark skin tone","People & Body"],["👨🏽‍🐰‍👨🏿","men with bunny ears: medium skin tone, dark skin tone","People & Body"],["👨🏾‍🐰‍👨🏻","men with bunny ears: medium-dark skin tone, light skin tone","People & Body"],["👨🏾‍🐰‍👨🏼","men with bunny ears: medium-dark skin tone, medium-light skin tone","People & Body"],["👨🏾‍🐰‍👨🏽","men with bunny ears: medium-dark skin tone, medium skin tone","People & Body"],["👨🏾‍🐰‍👨🏿","men with bunny ears: medium-dark skin tone, dark skin tone","People & Body"],["👨🏿‍🐰‍👨🏻","men with bunny ears: dark skin tone, light skin tone","People & Body"],["👨🏿‍🐰‍👨🏼","men with bunny ears: dark skin tone, medium-light skin tone","People & Body"],["👨🏿‍🐰‍👨🏽","men with bunny ears: dark skin tone, medium skin tone","People & Body"],["👨🏿‍🐰‍👨🏾","men with bunny ears: dark skin tone, medium-dark skin tone","People & Body"],["👩🏻‍🐰‍👩🏼","women with bunny ears: light skin tone, medium-light skin tone","People & Body"],["👩🏻‍🐰‍👩🏽","women with bunny ears: light skin tone, medium skin tone","People & Body"],["👩🏻‍🐰‍👩🏾","women with bunny ears: light skin tone, medium-dark skin tone","People & Body"],["👩🏻‍🐰‍👩🏿","women with bunny ears: light skin tone, dark skin tone","People & Body"],["👩🏼‍🐰‍👩🏻","women with bunny ears: medium-light skin tone, light skin tone","People & Body"],["👩🏼‍🐰‍👩🏽","women with bunny ears: medium-light skin tone, medium skin tone","People & Body"],["👩🏼‍🐰‍👩🏾","women with bunny ears: medium-light skin tone, medium-dark skin tone","People & Body"],["👩🏼‍🐰‍👩🏿","women with bunny ears: medium-light skin tone, dark skin tone","People & Body"],["👩🏽‍🐰‍👩🏻","women with bunny ears: medium skin tone, light skin tone","People & Body"],["👩🏽‍🐰‍👩🏼","women with bunny ears: medium skin tone, medium-light skin tone","People & Body"],["👩🏽‍🐰‍👩🏾","women with bunny ears: medium skin tone, medium-dark skin tone","People & Body"],["👩🏽‍🐰‍👩🏿","women with bunny ears: medium skin tone, dark skin tone","People & Body"],["👩🏾‍🐰‍👩🏻","women with bunny ears: medium-dark skin tone, light skin tone","People & Body"],["👩🏾‍🐰‍👩🏼","women with bunny ears: medium-dark skin tone, medium-light skin tone","People & Body"],["👩🏾‍🐰‍👩🏽","women with bunny ears: medium-dark skin tone, medium skin tone","People & Body"],["👩🏾‍🐰‍👩🏿","women with bunny ears: medium-dark skin tone, dark skin tone","People & Body"],["👩🏿‍🐰‍👩🏻","women with bunny ears: dark skin tone, light skin tone","People & Body"],["👩🏿‍🐰‍👩🏼","women with bunny ears: dark skin tone, medium-light skin tone","People & Body"],["👩🏿‍🐰‍👩🏽","women with bunny ears: dark skin tone, medium skin tone","People & Body"],["👩🏿‍🐰‍👩🏾","women with bunny ears: dark skin tone, medium-dark skin tone","People & Body"],["🧖","person in steamy room","People & Body"],["🧖🏻","person in steamy room: light skin tone","People & Body"],["🧖🏼","person in steamy room: medium-light skin tone","People & Body"],["🧖🏽","person in steamy room: medium skin tone","People & Body"],["🧖🏾","person in steamy room: medium-dark skin tone","People & Body"],["🧖🏿","person in steamy room: dark skin tone","People & Body"],["🧖‍♂️","man in steamy room","People & Body"],["🧖🏻‍♂️","man in steamy room: light skin tone","People & Body"],["🧖🏼‍♂️","man in steamy room: medium-light skin tone","People & Body"],["🧖🏽‍♂️","man in steamy room: medium skin tone","People & Body"],["🧖🏾‍♂️","man in steamy room: medium-dark skin tone","People & Body"],["🧖🏿‍♂️","man in steamy room: dark skin tone","People & Body"],["🧖‍♀️","woman in steamy room","People & Body"],["🧖🏻‍♀️","woman in steamy room: light skin tone","People & Body"],["🧖🏼‍♀️","woman in steamy room: medium-light skin tone","People & Body"],["🧖🏽‍♀️","woman in steamy room: medium skin tone","People & Body"],["🧖🏾‍♀️","woman in steamy room: medium-dark skin tone","People & Body"],["🧖🏿‍♀️","woman in steamy room: dark skin tone","People & Body"],["🧗","person climbing","People & Body"],["🧗🏻","person climbing: light skin tone","People & Body"],["🧗🏼","person climbing: medium-light skin tone","People & Body"],["🧗🏽","person climbing: medium skin tone","People & Body"],["🧗🏾","person climbing: medium-dark skin tone","People & Body"],["🧗🏿","person climbing: dark skin tone","People & Body"],["🧗‍♂️","man climbing","People & Body"],["🧗🏻‍♂️","man climbing: light skin tone","People & Body"],["🧗🏼‍♂️","man climbing: medium-light skin tone","People & Body"],["🧗🏽‍♂️","man climbing: medium skin tone","People & Body"],["🧗🏾‍♂️","man climbing: medium-dark skin tone","People & Body"],["🧗🏿‍♂️","man climbing: dark skin tone","People & Body"],["🧗‍♀️","woman climbing","People & Body"],["🧗🏻‍♀️","woman climbing: light skin tone","People & Body"],["🧗🏼‍♀️","woman climbing: medium-light skin tone","People & Body"],["🧗🏽‍♀️","woman climbing: medium skin tone","People & Body"],["🧗🏾‍♀️","woman climbing: medium-dark skin tone","People & Body"],["🧗🏿‍♀️","woman climbing: dark skin tone","People & Body"],["🤺","person fencing","People & Body"],["🏇","horse racing","People & Body"],["🏇🏻","horse racing: light skin tone","People & Body"],["🏇🏼","horse racing: medium-light skin tone","People & Body"],["🏇🏽","horse racing: medium skin tone","People & Body"],["🏇🏾","horse racing: medium-dark skin tone","People & Body"],["🏇🏿","horse racing: dark skin tone","People & Body"],["⛷️","skier","People & Body"],["🏂","snowboarder","People & Body"],["🏂🏻","snowboarder: light skin tone","People & Body"],["🏂🏼","snowboarder: medium-light skin tone","People & Body"],["🏂🏽","snowboarder: medium skin tone","People & Body"],["🏂🏾","snowboarder: medium-dark skin tone","People & Body"],["🏂🏿","snowboarder: dark skin tone","People & Body"],["🏌️","person golfing","People & Body"],["🏌🏻","person golfing: light skin tone","People & Body"],["🏌🏼","person golfing: medium-light skin tone","People & Body"],["🏌🏽","person golfing: medium skin tone","People & Body"],["🏌🏾","person golfing: medium-dark skin tone","People & Body"],["🏌🏿","person golfing: dark skin tone","People & Body"],["🏌️‍♂️","man golfing","People & Body"],["🏌🏻‍♂️","man golfing: light skin tone","People & Body"],["🏌🏼‍♂️","man golfing: medium-light skin tone","People & Body"],["🏌🏽‍♂️","man golfing: medium skin tone","People & Body"],["🏌🏾‍♂️","man golfing: medium-dark skin tone","People & Body"],["🏌🏿‍♂️","man golfing: dark skin tone","People & Body"],["🏌️‍♀️","woman golfing","People & Body"],["🏌🏻‍♀️","woman golfing: light skin tone","People & Body"],["🏌🏼‍♀️","woman golfing: medium-light skin tone","People & Body"],["🏌🏽‍♀️","woman golfing: medium skin tone","People & Body"],["🏌🏾‍♀️","woman golfing: medium-dark skin tone","People & Body"],["🏌🏿‍♀️","woman golfing: dark skin tone","People & Body"],["🏄","person surfing","People & Body"],["🏄🏻","person surfing: light skin tone","People & Body"],["🏄🏼","person surfing: medium-light skin tone","People & Body"],["🏄🏽","person surfing: medium skin tone","People & Body"],["🏄🏾","person surfing: medium-dark skin tone","People & Body"],["🏄🏿","person surfing: dark skin tone","People & Body"],["🏄‍♂️","man surfing","People & Body"],["🏄🏻‍♂️","man surfing: light skin tone","People & Body"],["🏄🏼‍♂️","man surfing: medium-light skin tone","People & Body"],["🏄🏽‍♂️","man surfing: medium skin tone","People & Body"],["🏄🏾‍♂️","man surfing: medium-dark skin tone","People & Body"],["🏄🏿‍♂️","man surfing: dark skin tone","People & Body"],["🏄‍♀️","woman surfing","People & Body"],["🏄🏻‍♀️","woman surfing: light skin tone","People & Body"],["🏄🏼‍♀️","woman surfing: medium-light skin tone","People & Body"],["🏄🏽‍♀️","woman surfing: medium skin tone","People & Body"],["🏄🏾‍♀️","woman surfing: medium-dark skin tone","People & Body"],["🏄🏿‍♀️","woman surfing: dark skin tone","People & Body"],["🚣","person rowing boat","People & Body"],["🚣🏻","person rowing boat: light skin tone","People & Body"],["🚣🏼","person rowing boat: medium-light skin tone","People & Body"],["🚣🏽","person rowing boat: medium skin tone","People & Body"],["🚣🏾","person rowing boat: medium-dark skin tone","People & Body"],["🚣🏿","person rowing boat: dark skin tone","People & Body"],["🚣‍♂️","man rowing boat","People & Body"],["🚣🏻‍♂️","man rowing boat: light skin tone","People & Body"],["🚣🏼‍♂️","man rowing boat: medium-light skin tone","People & Body"],["🚣🏽‍♂️","man rowing boat: medium skin tone","People & Body"],["🚣🏾‍♂️","man rowing boat: medium-dark skin tone","People & Body"],["🚣🏿‍♂️","man rowing boat: dark skin tone","People & Body"],["🚣‍♀️","woman rowing boat","People & Body"],["🚣🏻‍♀️","woman rowing boat: light skin tone","People & Body"],["🚣🏼‍♀️","woman rowing boat: medium-light skin tone","People & Body"],["🚣🏽‍♀️","woman rowing boat: medium skin tone","People & Body"],["🚣🏾‍♀️","woman rowing boat: medium-dark skin tone","People & Body"],["🚣🏿‍♀️","woman rowing boat: dark skin tone","People & Body"],["🏊","person swimming","People & Body"],["🏊🏻","person swimming: light skin tone","People & Body"],["🏊🏼","person swimming: medium-light skin tone","People & Body"],["🏊🏽","person swimming: medium skin tone","People & Body"],["🏊🏾","person swimming: medium-dark skin tone","People & Body"],["🏊🏿","person swimming: dark skin tone","People & Body"],["🏊‍♂️","man swimming","People & Body"],["🏊🏻‍♂️","man swimming: light skin tone","People & Body"],["🏊🏼‍♂️","man swimming: medium-light skin tone","People & Body"],["🏊🏽‍♂️","man swimming: medium skin tone","People & Body"],["🏊🏾‍♂️","man swimming: medium-dark skin tone","People & Body"],["🏊🏿‍♂️","man swimming: dark skin tone","People & Body"],["🏊‍♀️","woman swimming","People & Body"],["🏊🏻‍♀️","woman swimming: light skin tone","People & Body"],["🏊🏼‍♀️","woman swimming: medium-light skin tone","People & Body"],["🏊🏽‍♀️","woman swimming: medium skin tone","People & Body"],["🏊🏾‍♀️","woman swimming: medium-dark skin tone","People & Body"],["🏊🏿‍♀️","woman swimming: dark skin tone","People & Body"],["⛹️","person bouncing ball","People & Body"],["⛹🏻","person bouncing ball: light skin tone","People & Body"],["⛹🏼","person bouncing ball: medium-light skin tone","People & Body"],["⛹🏽","person bouncing ball: medium skin tone","People & Body"],["⛹🏾","person bouncing ball: medium-dark skin tone","People & Body"],["⛹🏿","person bouncing ball: dark skin tone","People & Body"],["⛹️‍♂️","man bouncing ball","People & Body"],["⛹🏻‍♂️","man bouncing ball: light skin tone","People & Body"],["⛹🏼‍♂️","man bouncing ball: medium-light skin tone","People & Body"],["⛹🏽‍♂️","man bouncing ball: medium skin tone","People & Body"],["⛹🏾‍♂️","man bouncing ball: medium-dark skin tone","People & Body"],["⛹🏿‍♂️","man bouncing ball: dark skin tone","People & Body"],["⛹️‍♀️","woman bouncing ball","People & Body"],["⛹🏻‍♀️","woman bouncing ball: light skin tone","People & Body"],["⛹🏼‍♀️","woman bouncing ball: medium-light skin tone","People & Body"],["⛹🏽‍♀️","woman bouncing ball: medium skin tone","People & Body"],["⛹🏾‍♀️","woman bouncing ball: medium-dark skin tone","People & Body"],["⛹🏿‍♀️","woman bouncing ball: dark skin tone","People & Body"],["🏋️","person lifting weights","People & Body"],["🏋🏻","person lifting weights: light skin tone","People & Body"],["🏋🏼","person lifting weights: medium-light skin tone","People & Body"],["🏋🏽","person lifting weights: medium skin tone","People & Body"],["🏋🏾","person lifting weights: medium-dark skin tone","People & Body"],["🏋🏿","person lifting weights: dark skin tone","People & Body"],["🏋️‍♂️","man lifting weights","People & Body"],["🏋🏻‍♂️","man lifting weights: light skin tone","People & Body"],["🏋🏼‍♂️","man lifting weights: medium-light skin tone","People & Body"],["🏋🏽‍♂️","man lifting weights: medium skin tone","People & Body"],["🏋🏾‍♂️","man lifting weights: medium-dark skin tone","People & Body"],["🏋🏿‍♂️","man lifting weights: dark skin tone","People & Body"],["🏋️‍♀️","woman lifting weights","People & Body"],["🏋🏻‍♀️","woman lifting weights: light skin tone","People & Body"],["🏋🏼‍♀️","woman lifting weights: medium-light skin tone","People & Body"],["🏋🏽‍♀️","woman lifting weights: medium skin tone","People & Body"],["🏋🏾‍♀️","woman lifting weights: medium-dark skin tone","People & Body"],["🏋🏿‍♀️","woman lifting weights: dark skin tone","People & Body"],["🚴","person biking","People & Body"],["🚴🏻","person biking: light skin tone","People & Body"],["🚴🏼","person biking: medium-light skin tone","People & Body"],["🚴🏽","person biking: medium skin tone","People & Body"],["🚴🏾","person biking: medium-dark skin tone","People & Body"],["🚴🏿","person biking: dark skin tone","People & Body"],["🚴‍♂️","man biking","People & Body"],["🚴🏻‍♂️","man biking: light skin tone","People & Body"],["🚴🏼‍♂️","man biking: medium-light skin tone","People & Body"],["🚴🏽‍♂️","man biking: medium skin tone","People & Body"],["🚴🏾‍♂️","man biking: medium-dark skin tone","People & Body"],["🚴🏿‍♂️","man biking: dark skin tone","People & Body"],["🚴‍♀️","woman biking","People & Body"],["🚴🏻‍♀️","woman biking: light skin tone","People & Body"],["🚴🏼‍♀️","woman biking: medium-light skin tone","People & Body"],["🚴🏽‍♀️","woman biking: medium skin tone","People & Body"],["🚴🏾‍♀️","woman biking: medium-dark skin tone","People & Body"],["🚴🏿‍♀️","woman biking: dark skin tone","People & Body"],["🚵","person mountain biking","People & Body"],["🚵🏻","person mountain biking: light skin tone","People & Body"],["🚵🏼","person mountain biking: medium-light skin tone","People & Body"],["🚵🏽","person mountain biking: medium skin tone","People & Body"],["🚵🏾","person mountain biking: medium-dark skin tone","People & Body"],["🚵🏿","person mountain biking: dark skin tone","People & Body"],["🚵‍♂️","man mountain biking","People & Body"],["🚵🏻‍♂️","man mountain biking: light skin tone","People & Body"],["🚵🏼‍♂️","man mountain biking: medium-light skin tone","People & Body"],["🚵🏽‍♂️","man mountain biking: medium skin tone","People & Body"],["🚵🏾‍♂️","man mountain biking: medium-dark skin tone","People & Body"],["🚵🏿‍♂️","man mountain biking: dark skin tone","People & Body"],["🚵‍♀️","woman mountain biking","People & Body"],["🚵🏻‍♀️","woman mountain biking: light skin tone","People & Body"],["🚵🏼‍♀️","woman mountain biking: medium-light skin tone","People & Body"],["🚵🏽‍♀️","woman mountain biking: medium skin tone","People & Body"],["🚵🏾‍♀️","woman mountain biking: medium-dark skin tone","People & Body"],["🚵🏿‍♀️","woman mountain biking: dark skin tone","People & Body"],["🤸","person cartwheeling","People & Body"],["🤸🏻","person cartwheeling: light skin tone","People & Body"],["🤸🏼","person cartwheeling: medium-light skin tone","People & Body"],["🤸🏽","person cartwheeling: medium skin tone","People & Body"],["🤸🏾","person cartwheeling: medium-dark skin tone","People & Body"],["🤸🏿","person cartwheeling: dark skin tone","People & Body"],["🤸‍♂️","man cartwheeling","People & Body"],["🤸🏻‍♂️","man cartwheeling: light skin tone","People & Body"],["🤸🏼‍♂️","man cartwheeling: medium-light skin tone","People & Body"],["🤸🏽‍♂️","man cartwheeling: medium skin tone","People & Body"],["🤸🏾‍♂️","man cartwheeling: medium-dark skin tone","People & Body"],["🤸🏿‍♂️","man cartwheeling: dark skin tone","People & Body"],["🤸‍♀️","woman cartwheeling","People & Body"],["🤸🏻‍♀️","woman cartwheeling: light skin tone","People & Body"],["🤸🏼‍♀️","woman cartwheeling: medium-light skin tone","People & Body"],["🤸🏽‍♀️","woman cartwheeling: medium skin tone","People & Body"],["🤸🏾‍♀️","woman cartwheeling: medium-dark skin tone","People & Body"],["🤸🏿‍♀️","woman cartwheeling: dark skin tone","People & Body"],["🤼","people wrestling","People & Body"],["🤼🏻","people wrestling: light skin tone","People & Body"],["🤼🏼","people wrestling: medium-light skin tone","People & Body"],["🤼🏽","people wrestling: medium skin tone","People & Body"],["🤼🏾","people wrestling: medium-dark skin tone","People & Body"],["🤼🏿","people wrestling: dark skin tone","People & Body"],["🤼‍♂️","men wrestling","People & Body"],["🤼🏻‍♂️","men wrestling: light skin tone","People & Body"],["🤼🏼‍♂️","men wrestling: medium-light skin tone","People & Body"],["🤼🏽‍♂️","men wrestling: medium skin tone","People & Body"],["🤼🏾‍♂️","men wrestling: medium-dark skin tone","People & Body"],["🤼🏿‍♂️","men wrestling: dark skin tone","People & Body"],["🤼‍♀️","women wrestling","People & Body"],["🤼🏻‍♀️","women wrestling: light skin tone","People & Body"],["🤼🏼‍♀️","women wrestling: medium-light skin tone","People & Body"],["🤼🏽‍♀️","women wrestling: medium skin tone","People & Body"],["🤼🏾‍♀️","women wrestling: medium-dark skin tone","People & Body"],["🤼🏿‍♀️","women wrestling: dark skin tone","People & Body"],["🧑🏻‍🫯‍🧑🏼","people wrestling: light skin tone, medium-light skin tone","People & Body"],["🧑🏻‍🫯‍🧑🏽","people wrestling: light skin tone, medium skin tone","People & Body"],["🧑🏻‍🫯‍🧑🏾","people wrestling: light skin tone, medium-dark skin tone","People & Body"],["🧑🏻‍🫯‍🧑🏿","people wrestling: light skin tone, dark skin tone","People & Body"],["🧑🏼‍🫯‍🧑🏻","people wrestling: medium-light skin tone, light skin tone","People & Body"],["🧑🏼‍🫯‍🧑🏽","people wrestling: medium-light skin tone, medium skin tone","People & Body"],["🧑🏼‍🫯‍🧑🏾","people wrestling: medium-light skin tone, medium-dark skin tone","People & Body"],["🧑🏼‍🫯‍🧑🏿","people wrestling: medium-light skin tone, dark skin tone","People & Body"],["🧑🏽‍🫯‍🧑🏻","people wrestling: medium skin tone, light skin tone","People & Body"],["🧑🏽‍🫯‍🧑🏼","people wrestling: medium skin tone, medium-light skin tone","People & Body"],["🧑🏽‍🫯‍🧑🏾","people wrestling: medium skin tone, medium-dark skin tone","People & Body"],["🧑🏽‍🫯‍🧑🏿","people wrestling: medium skin tone, dark skin tone","People & Body"],["🧑🏾‍🫯‍🧑🏻","people wrestling: medium-dark skin tone, light skin tone","People & Body"],["🧑🏾‍🫯‍🧑🏼","people wrestling: medium-dark skin tone, medium-light skin tone","People & Body"],["🧑🏾‍🫯‍🧑🏽","people wrestling: medium-dark skin tone, medium skin tone","People & Body"],["🧑🏾‍🫯‍🧑🏿","people wrestling: medium-dark skin tone, dark skin tone","People & Body"],["🧑🏿‍🫯‍🧑🏻","people wrestling: dark skin tone, light skin tone","People & Body"],["🧑🏿‍🫯‍🧑🏼","people wrestling: dark skin tone, medium-light skin tone","People & Body"],["🧑🏿‍🫯‍🧑🏽","people wrestling: dark skin tone, medium skin tone","People & Body"],["🧑🏿‍🫯‍🧑🏾","people wrestling: dark skin tone, medium-dark skin tone","People & Body"],["👨🏻‍🫯‍👨🏼","men wrestling: light skin tone, medium-light skin tone","People & Body"],["👨🏻‍🫯‍👨🏽","men wrestling: light skin tone, medium skin tone","People & Body"],["👨🏻‍🫯‍👨🏾","men wrestling: light skin tone, medium-dark skin tone","People & Body"],["👨🏻‍🫯‍👨🏿","men wrestling: light skin tone, dark skin tone","People & Body"],["👨🏼‍🫯‍👨🏻","men wrestling: medium-light skin tone, light skin tone","People & Body"],["👨🏼‍🫯‍👨🏽","men wrestling: medium-light skin tone, medium skin tone","People & Body"],["👨🏼‍🫯‍👨🏾","men wrestling: medium-light skin tone, medium-dark skin tone","People & Body"],["👨🏼‍🫯‍👨🏿","men wrestling: medium-light skin tone, dark skin tone","People & Body"],["👨🏽‍🫯‍👨🏻","men wrestling: medium skin tone, light skin tone","People & Body"],["👨🏽‍🫯‍👨🏼","men wrestling: medium skin tone, medium-light skin tone","People & Body"],["👨🏽‍🫯‍👨🏾","men wrestling: medium skin tone, medium-dark skin tone","People & Body"],["👨🏽‍🫯‍👨🏿","men wrestling: medium skin tone, dark skin tone","People & Body"],["👨🏾‍🫯‍👨🏻","men wrestling: medium-dark skin tone, light skin tone","People & Body"],["👨🏾‍🫯‍👨🏼","men wrestling: medium-dark skin tone, medium-light skin tone","People & Body"],["👨🏾‍🫯‍👨🏽","men wrestling: medium-dark skin tone, medium skin tone","People & Body"],["👨🏾‍🫯‍👨🏿","men wrestling: medium-dark skin tone, dark skin tone","People & Body"],["👨🏿‍🫯‍👨🏻","men wrestling: dark skin tone, light skin tone","People & Body"],["👨🏿‍🫯‍👨🏼","men wrestling: dark skin tone, medium-light skin tone","People & Body"],["👨🏿‍🫯‍👨🏽","men wrestling: dark skin tone, medium skin tone","People & Body"],["👨🏿‍🫯‍👨🏾","men wrestling: dark skin tone, medium-dark skin tone","People & Body"],["👩🏻‍🫯‍👩🏼","women wrestling: light skin tone, medium-light skin tone","People & Body"],["👩🏻‍🫯‍👩🏽","women wrestling: light skin tone, medium skin tone","People & Body"],["👩🏻‍🫯‍👩🏾","women wrestling: light skin tone, medium-dark skin tone","People & Body"],["👩🏻‍🫯‍👩🏿","women wrestling: light skin tone, dark skin tone","People & Body"],["👩🏼‍🫯‍👩🏻","women wrestling: medium-light skin tone, light skin tone","People & Body"],["👩🏼‍🫯‍👩🏽","women wrestling: medium-light skin tone, medium skin tone","People & Body"],["👩🏼‍🫯‍👩🏾","women wrestling: medium-light skin tone, medium-dark skin tone","People & Body"],["👩🏼‍🫯‍👩🏿","women wrestling: medium-light skin tone, dark skin tone","People & Body"],["👩🏽‍🫯‍👩🏻","women wrestling: medium skin tone, light skin tone","People & Body"],["👩🏽‍🫯‍👩🏼","women wrestling: medium skin tone, medium-light skin tone","People & Body"],["👩🏽‍🫯‍👩🏾","women wrestling: medium skin tone, medium-dark skin tone","People & Body"],["👩🏽‍🫯‍👩🏿","women wrestling: medium skin tone, dark skin tone","People & Body"],["👩🏾‍🫯‍👩🏻","women wrestling: medium-dark skin tone, light skin tone","People & Body"],["👩🏾‍🫯‍👩🏼","women wrestling: medium-dark skin tone, medium-light skin tone","People & Body"],["👩🏾‍🫯‍👩🏽","women wrestling: medium-dark skin tone, medium skin tone","People & Body"],["👩🏾‍🫯‍👩🏿","women wrestling: medium-dark skin tone, dark skin tone","People & Body"],["👩🏿‍🫯‍👩🏻","women wrestling: dark skin tone, light skin tone","People & Body"],["👩🏿‍🫯‍👩🏼","women wrestling: dark skin tone, medium-light skin tone","People & Body"],["👩🏿‍🫯‍👩🏽","women wrestling: dark skin tone, medium skin tone","People & Body"],["👩🏿‍🫯‍👩🏾","women wrestling: dark skin tone, medium-dark skin tone","People & Body"],["🤽","person playing water polo","People & Body"],["🤽🏻","person playing water polo: light skin tone","People & Body"],["🤽🏼","person playing water polo: medium-light skin tone","People & Body"],["🤽🏽","person playing water polo: medium skin tone","People & Body"],["🤽🏾","person playing water polo: medium-dark skin tone","People & Body"],["🤽🏿","person playing water polo: dark skin tone","People & Body"],["🤽‍♂️","man playing water polo","People & Body"],["🤽🏻‍♂️","man playing water polo: light skin tone","People & Body"],["🤽🏼‍♂️","man playing water polo: medium-light skin tone","People & Body"],["🤽🏽‍♂️","man playing water polo: medium skin tone","People & Body"],["🤽🏾‍♂️","man playing water polo: medium-dark skin tone","People & Body"],["🤽🏿‍♂️","man playing water polo: dark skin tone","People & Body"],["🤽‍♀️","woman playing water polo","People & Body"],["🤽🏻‍♀️","woman playing water polo: light skin tone","People & Body"],["🤽🏼‍♀️","woman playing water polo: medium-light skin tone","People & Body"],["🤽🏽‍♀️","woman playing water polo: medium skin tone","People & Body"],["🤽🏾‍♀️","woman playing water polo: medium-dark skin tone","People & Body"],["🤽🏿‍♀️","woman playing water polo: dark skin tone","People & Body"],["🤾","person playing handball","People & Body"],["🤾🏻","person playing handball: light skin tone","People & Body"],["🤾🏼","person playing handball: medium-light skin tone","People & Body"],["🤾🏽","person playing handball: medium skin tone","People & Body"],["🤾🏾","person playing handball: medium-dark skin tone","People & Body"],["🤾🏿","person playing handball: dark skin tone","People & Body"],["🤾‍♂️","man playing handball","People & Body"],["🤾🏻‍♂️","man playing handball: light skin tone","People & Body"],["🤾🏼‍♂️","man playing handball: medium-light skin tone","People & Body"],["🤾🏽‍♂️","man playing handball: medium skin tone","People & Body"],["🤾🏾‍♂️","man playing handball: medium-dark skin tone","People & Body"],["🤾🏿‍♂️","man playing handball: dark skin tone","People & Body"],["🤾‍♀️","woman playing handball","People & Body"],["🤾🏻‍♀️","woman playing handball: light skin tone","People & Body"],["🤾🏼‍♀️","woman playing handball: medium-light skin tone","People & Body"],["🤾🏽‍♀️","woman playing handball: medium skin tone","People & Body"],["🤾🏾‍♀️","woman playing handball: medium-dark skin tone","People & Body"],["🤾🏿‍♀️","woman playing handball: dark skin tone","People & Body"],["🤹","person juggling","People & Body"],["🤹🏻","person juggling: light skin tone","People & Body"],["🤹🏼","person juggling: medium-light skin tone","People & Body"],["🤹🏽","person juggling: medium skin tone","People & Body"],["🤹🏾","person juggling: medium-dark skin tone","People & Body"],["🤹🏿","person juggling: dark skin tone","People & Body"],["🤹‍♂️","man juggling","People & Body"],["🤹🏻‍♂️","man juggling: light skin tone","People & Body"],["🤹🏼‍♂️","man juggling: medium-light skin tone","People & Body"],["🤹🏽‍♂️","man juggling: medium skin tone","People & Body"],["🤹🏾‍♂️","man juggling: medium-dark skin tone","People & Body"],["🤹🏿‍♂️","man juggling: dark skin tone","People & Body"],["🤹‍♀️","woman juggling","People & Body"],["🤹🏻‍♀️","woman juggling: light skin tone","People & Body"],["🤹🏼‍♀️","woman juggling: medium-light skin tone","People & Body"],["🤹🏽‍♀️","woman juggling: medium skin tone","People & Body"],["🤹🏾‍♀️","woman juggling: medium-dark skin tone","People & Body"],["🤹🏿‍♀️","woman juggling: dark skin tone","People & Body"],["🧘","person in lotus position","People & Body"],["🧘🏻","person in lotus position: light skin tone","People & Body"],["🧘🏼","person in lotus position: medium-light skin tone","People & Body"],["🧘🏽","person in lotus position: medium skin tone","People & Body"],["🧘🏾","person in lotus position: medium-dark skin tone","People & Body"],["🧘🏿","person in lotus position: dark skin tone","People & Body"],["🧘‍♂️","man in lotus position","People & Body"],["🧘🏻‍♂️","man in lotus position: light skin tone","People & Body"],["🧘🏼‍♂️","man in lotus position: medium-light skin tone","People & Body"],["🧘🏽‍♂️","man in lotus position: medium skin tone","People & Body"],["🧘🏾‍♂️","man in lotus position: medium-dark skin tone","People & Body"],["🧘🏿‍♂️","man in lotus position: dark skin tone","People & Body"],["🧘‍♀️","woman in lotus position","People & Body"],["🧘🏻‍♀️","woman in lotus position: light skin tone","People & Body"],["🧘🏼‍♀️","woman in lotus position: medium-light skin tone","People & Body"],["🧘🏽‍♀️","woman in lotus position: medium skin tone","People & Body"],["🧘🏾‍♀️","woman in lotus position: medium-dark skin tone","People & Body"],["🧘🏿‍♀️","woman in lotus position: dark skin tone","People & Body"],["🛀","person taking bath","People & Body"],["🛀🏻","person taking bath: light skin tone","People & Body"],["🛀🏼","person taking bath: medium-light skin tone","People & Body"],["🛀🏽","person taking bath: medium skin tone","People & Body"],["🛀🏾","person taking bath: medium-dark skin tone","People & Body"],["🛀🏿","person taking bath: dark skin tone","People & Body"],["🛌","person in bed","People & Body"],["🛌🏻","person in bed: light skin tone","People & Body"],["🛌🏼","person in bed: medium-light skin tone","People & Body"],["🛌🏽","person in bed: medium skin tone","People & Body"],["🛌🏾","person in bed: medium-dark skin tone","People & Body"],["🛌🏿","person in bed: dark skin tone","People & Body"],["🧑‍🤝‍🧑","people holding hands","People & Body"],["🧑🏻‍🤝‍🧑🏻","people holding hands: light skin tone","People & Body"],["🧑🏻‍🤝‍🧑🏼","people holding hands: light skin tone, medium-light skin tone","People & Body"],["🧑🏻‍🤝‍🧑🏽","people holding hands: light skin tone, medium skin tone","People & Body"],["🧑🏻‍🤝‍🧑🏾","people holding hands: light skin tone, medium-dark skin tone","People & Body"],["🧑🏻‍🤝‍🧑🏿","people holding hands: light skin tone, dark skin tone","People & Body"],["🧑🏼‍🤝‍🧑🏻","people holding hands: medium-light skin tone, light skin tone","People & Body"],["🧑🏼‍🤝‍🧑🏼","people holding hands: medium-light skin tone","People & Body"],["🧑🏼‍🤝‍🧑🏽","people holding hands: medium-light skin tone, medium skin tone","People & Body"],["🧑🏼‍🤝‍🧑🏾","people holding hands: medium-light skin tone, medium-dark skin tone","People & Body"],["🧑🏼‍🤝‍🧑🏿","people holding hands: medium-light skin tone, dark skin tone","People & Body"],["🧑🏽‍🤝‍🧑🏻","people holding hands: medium skin tone, light skin tone","People & Body"],["🧑🏽‍🤝‍🧑🏼","people holding hands: medium skin tone, medium-light skin tone","People & Body"],["🧑🏽‍🤝‍🧑🏽","people holding hands: medium skin tone","People & Body"],["🧑🏽‍🤝‍🧑🏾","people holding hands: medium skin tone, medium-dark skin tone","People & Body"],["🧑🏽‍🤝‍🧑🏿","people holding hands: medium skin tone, dark skin tone","People & Body"],["🧑🏾‍🤝‍🧑🏻","people holding hands: medium-dark skin tone, light skin tone","People & Body"],["🧑🏾‍🤝‍🧑🏼","people holding hands: medium-dark skin tone, medium-light skin tone","People & Body"],["🧑🏾‍🤝‍🧑🏽","people holding hands: medium-dark skin tone, medium skin tone","People & Body"],["🧑🏾‍🤝‍🧑🏾","people holding hands: medium-dark skin tone","People & Body"],["🧑🏾‍🤝‍🧑🏿","people holding hands: medium-dark skin tone, dark skin tone","People & Body"],["🧑🏿‍🤝‍🧑🏻","people holding hands: dark skin tone, light skin tone","People & Body"],["🧑🏿‍🤝‍🧑🏼","people holding hands: dark skin tone, medium-light skin tone","People & Body"],["🧑🏿‍🤝‍🧑🏽","people holding hands: dark skin tone, medium skin tone","People & Body"],["🧑🏿‍🤝‍🧑🏾","people holding hands: dark skin tone, medium-dark skin tone","People & Body"],["🧑🏿‍🤝‍🧑🏿","people holding hands: dark skin tone","People & Body"],["👭","women holding hands","People & Body"],["👭🏻","women holding hands: light skin tone","People & Body"],["👩🏻‍🤝‍👩🏼","women holding hands: light skin tone, medium-light skin tone","People & Body"],["👩🏻‍🤝‍👩🏽","women holding hands: light skin tone, medium skin tone","People & Body"],["👩🏻‍🤝‍👩🏾","women holding hands: light skin tone, medium-dark skin tone","People & Body"],["👩🏻‍🤝‍👩🏿","women holding hands: light skin tone, dark skin tone","People & Body"],["👩🏼‍🤝‍👩🏻","women holding hands: medium-light skin tone, light skin tone","People & Body"],["👭🏼","women holding hands: medium-light skin tone","People & Body"],["👩🏼‍🤝‍👩🏽","women holding hands: medium-light skin tone, medium skin tone","People & Body"],["👩🏼‍🤝‍👩🏾","women holding hands: medium-light skin tone, medium-dark skin tone","People & Body"],["👩🏼‍🤝‍👩🏿","women holding hands: medium-light skin tone, dark skin tone","People & Body"],["👩🏽‍🤝‍👩🏻","women holding hands: medium skin tone, light skin tone","People & Body"],["👩🏽‍🤝‍👩🏼","women holding hands: medium skin tone, medium-light skin tone","People & Body"],["👭🏽","women holding hands: medium skin tone","People & Body"],["👩🏽‍🤝‍👩🏾","women holding hands: medium skin tone, medium-dark skin tone","People & Body"],["👩🏽‍🤝‍👩🏿","women holding hands: medium skin tone, dark skin tone","People & Body"],["👩🏾‍🤝‍👩🏻","women holding hands: medium-dark skin tone, light skin tone","People & Body"],["👩🏾‍🤝‍👩🏼","women holding hands: medium-dark skin tone, medium-light skin tone","People & Body"],["👩🏾‍🤝‍👩🏽","women holding hands: medium-dark skin tone, medium skin tone","People & Body"],["👭🏾","women holding hands: medium-dark skin tone","People & Body"],["👩🏾‍🤝‍👩🏿","women holding hands: medium-dark skin tone, dark skin tone","People & Body"],["👩🏿‍🤝‍👩🏻","women holding hands: dark skin tone, light skin tone","People & Body"],["👩🏿‍🤝‍👩🏼","women holding hands: dark skin tone, medium-light skin tone","People & Body"],["👩🏿‍🤝‍👩🏽","women holding hands: dark skin tone, medium skin tone","People & Body"],["👩🏿‍🤝‍👩🏾","women holding hands: dark skin tone, medium-dark skin tone","People & Body"],["👭🏿","women holding hands: dark skin tone","People & Body"],["👫","woman and man holding hands","People & Body"],["👫🏻","woman and man holding hands: light skin tone","People & Body"],["👩🏻‍🤝‍👨🏼","woman and man holding hands: light skin tone, medium-light skin tone","People & Body"],["👩🏻‍🤝‍👨🏽","woman and man holding hands: light skin tone, medium skin tone","People & Body"],["👩🏻‍🤝‍👨🏾","woman and man holding hands: light skin tone, medium-dark skin tone","People & Body"],["👩🏻‍🤝‍👨🏿","woman and man holding hands: light skin tone, dark skin tone","People & Body"],["👩🏼‍🤝‍👨🏻","woman and man holding hands: medium-light skin tone, light skin tone","People & Body"],["👫🏼","woman and man holding hands: medium-light skin tone","People & Body"],["👩🏼‍🤝‍👨🏽","woman and man holding hands: medium-light skin tone, medium skin tone","People & Body"],["👩🏼‍🤝‍👨🏾","woman and man holding hands: medium-light skin tone, medium-dark skin tone","People & Body"],["👩🏼‍🤝‍👨🏿","woman and man holding hands: medium-light skin tone, dark skin tone","People & Body"],["👩🏽‍🤝‍👨🏻","woman and man holding hands: medium skin tone, light skin tone","People & Body"],["👩🏽‍🤝‍👨🏼","woman and man holding hands: medium skin tone, medium-light skin tone","People & Body"],["👫🏽","woman and man holding hands: medium skin tone","People & Body"],["👩🏽‍🤝‍👨🏾","woman and man holding hands: medium skin tone, medium-dark skin tone","People & Body"],["👩🏽‍🤝‍👨🏿","woman and man holding hands: medium skin tone, dark skin tone","People & Body"],["👩🏾‍🤝‍👨🏻","woman and man holding hands: medium-dark skin tone, light skin tone","People & Body"],["👩🏾‍🤝‍👨🏼","woman and man holding hands: medium-dark skin tone, medium-light skin tone","People & Body"],["👩🏾‍🤝‍👨🏽","woman and man holding hands: medium-dark skin tone, medium skin tone","People & Body"],["👫🏾","woman and man holding hands: medium-dark skin tone","People & Body"],["👩🏾‍🤝‍👨🏿","woman and man holding hands: medium-dark skin tone, dark skin tone","People & Body"],["👩🏿‍🤝‍👨🏻","woman and man holding hands: dark skin tone, light skin tone","People & Body"],["👩🏿‍🤝‍👨🏼","woman and man holding hands: dark skin tone, medium-light skin tone","People & Body"],["👩🏿‍🤝‍👨🏽","woman and man holding hands: dark skin tone, medium skin tone","People & Body"],["👩🏿‍🤝‍👨🏾","woman and man holding hands: dark skin tone, medium-dark skin tone","People & Body"],["👫🏿","woman and man holding hands: dark skin tone","People & Body"],["👬","men holding hands","People & Body"],["👬🏻","men holding hands: light skin tone","People & Body"],["👨🏻‍🤝‍👨🏼","men holding hands: light skin tone, medium-light skin tone","People & Body"],["👨🏻‍🤝‍👨🏽","men holding hands: light skin tone, medium skin tone","People & Body"],["👨🏻‍🤝‍👨🏾","men holding hands: light skin tone, medium-dark skin tone","People & Body"],["👨🏻‍🤝‍👨🏿","men holding hands: light skin tone, dark skin tone","People & Body"],["👨🏼‍🤝‍👨🏻","men holding hands: medium-light skin tone, light skin tone","People & Body"],["👬🏼","men holding hands: medium-light skin tone","People & Body"],["👨🏼‍🤝‍👨🏽","men holding hands: medium-light skin tone, medium skin tone","People & Body"],["👨🏼‍🤝‍👨🏾","men holding hands: medium-light skin tone, medium-dark skin tone","People & Body"],["👨🏼‍🤝‍👨🏿","men holding hands: medium-light skin tone, dark skin tone","People & Body"],["👨🏽‍🤝‍👨🏻","men holding hands: medium skin tone, light skin tone","People & Body"],["👨🏽‍🤝‍👨🏼","men holding hands: medium skin tone, medium-light skin tone","People & Body"],["👬🏽","men holding hands: medium skin tone","People & Body"],["👨🏽‍🤝‍👨🏾","men holding hands: medium skin tone, medium-dark skin tone","People & Body"],["👨🏽‍🤝‍👨🏿","men holding hands: medium skin tone, dark skin tone","People & Body"],["👨🏾‍🤝‍👨🏻","men holding hands: medium-dark skin tone, light skin tone","People & Body"],["👨🏾‍🤝‍👨🏼","men holding hands: medium-dark skin tone, medium-light skin tone","People & Body"],["👨🏾‍🤝‍👨🏽","men holding hands: medium-dark skin tone, medium skin tone","People & Body"],["👬🏾","men holding hands: medium-dark skin tone","People & Body"],["👨🏾‍🤝‍👨🏿","men holding hands: medium-dark skin tone, dark skin tone","People & Body"],["👨🏿‍🤝‍👨🏻","men holding hands: dark skin tone, light skin tone","People & Body"],["👨🏿‍🤝‍👨🏼","men holding hands: dark skin tone, medium-light skin tone","People & Body"],["👨🏿‍🤝‍👨🏽","men holding hands: dark skin tone, medium skin tone","People & Body"],["👨🏿‍🤝‍👨🏾","men holding hands: dark skin tone, medium-dark skin tone","People & Body"],["👬🏿","men holding hands: dark skin tone","People & Body"],["💏","kiss","People & Body"],["💏🏻","kiss: light skin tone","People & Body"],["💏🏼","kiss: medium-light skin tone","People & Body"],["💏🏽","kiss: medium skin tone","People & Body"],["💏🏾","kiss: medium-dark skin tone","People & Body"],["💏🏿","kiss: dark skin tone","People & Body"],["🧑🏻‍❤️‍💋‍🧑🏼","kiss: person, person, light skin tone, medium-light skin tone","People & Body"],["🧑🏻‍❤️‍💋‍🧑🏽","kiss: person, person, light skin tone, medium skin tone","People & Body"],["🧑🏻‍❤️‍💋‍🧑🏾","kiss: person, person, light skin tone, medium-dark skin tone","People & Body"],["🧑🏻‍❤️‍💋‍🧑🏿","kiss: person, person, light skin tone, dark skin tone","People & Body"],["🧑🏼‍❤️‍💋‍🧑🏻","kiss: person, person, medium-light skin tone, light skin tone","People & Body"],["🧑🏼‍❤️‍💋‍🧑🏽","kiss: person, person, medium-light skin tone, medium skin tone","People & Body"],["🧑🏼‍❤️‍💋‍🧑🏾","kiss: person, person, medium-light skin tone, medium-dark skin tone","People & Body"],["🧑🏼‍❤️‍💋‍🧑🏿","kiss: person, person, medium-light skin tone, dark skin tone","People & Body"],["🧑🏽‍❤️‍💋‍🧑🏻","kiss: person, person, medium skin tone, light skin tone","People & Body"],["🧑🏽‍❤️‍💋‍🧑🏼","kiss: person, person, medium skin tone, medium-light skin tone","People & Body"],["🧑🏽‍❤️‍💋‍🧑🏾","kiss: person, person, medium skin tone, medium-dark skin tone","People & Body"],["🧑🏽‍❤️‍💋‍🧑🏿","kiss: person, person, medium skin tone, dark skin tone","People & Body"],["🧑🏾‍❤️‍💋‍🧑🏻","kiss: person, person, medium-dark skin tone, light skin tone","People & Body"],["🧑🏾‍❤️‍💋‍🧑🏼","kiss: person, person, medium-dark skin tone, medium-light skin tone","People & Body"],["🧑🏾‍❤️‍💋‍🧑🏽","kiss: person, person, medium-dark skin tone, medium skin tone","People & Body"],["🧑🏾‍❤️‍💋‍🧑🏿","kiss: person, person, medium-dark skin tone, dark skin tone","People & Body"],["🧑🏿‍❤️‍💋‍🧑🏻","kiss: person, person, dark skin tone, light skin tone","People & Body"],["🧑🏿‍❤️‍💋‍🧑🏼","kiss: person, person, dark skin tone, medium-light skin tone","People & Body"],["🧑🏿‍❤️‍💋‍🧑🏽","kiss: person, person, dark skin tone, medium skin tone","People & Body"],["🧑🏿‍❤️‍💋‍🧑🏾","kiss: person, person, dark skin tone, medium-dark skin tone","People & Body"],["👩‍❤️‍💋‍👨","kiss: woman, man","People & Body"],["👩🏻‍❤️‍💋‍👨🏻","kiss: woman, man, light skin tone","People & Body"],["👩🏻‍❤️‍💋‍👨🏼","kiss: woman, man, light skin tone, medium-light skin tone","People & Body"],["👩🏻‍❤️‍💋‍👨🏽","kiss: woman, man, light skin tone, medium skin tone","People & Body"],["👩🏻‍❤️‍💋‍👨🏾","kiss: woman, man, light skin tone, medium-dark skin tone","People & Body"],["👩🏻‍❤️‍💋‍👨🏿","kiss: woman, man, light skin tone, dark skin tone","People & Body"],["👩🏼‍❤️‍💋‍👨🏻","kiss: woman, man, medium-light skin tone, light skin tone","People & Body"],["👩🏼‍❤️‍💋‍👨🏼","kiss: woman, man, medium-light skin tone","People & Body"],["👩🏼‍❤️‍💋‍👨🏽","kiss: woman, man, medium-light skin tone, medium skin tone","People & Body"],["👩🏼‍❤️‍💋‍👨🏾","kiss: woman, man, medium-light skin tone, medium-dark skin tone","People & Body"],["👩🏼‍❤️‍💋‍👨🏿","kiss: woman, man, medium-light skin tone, dark skin tone","People & Body"],["👩🏽‍❤️‍💋‍👨🏻","kiss: woman, man, medium skin tone, light skin tone","People & Body"],["👩🏽‍❤️‍💋‍👨🏼","kiss: woman, man, medium skin tone, medium-light skin tone","People & Body"],["👩🏽‍❤️‍💋‍👨🏽","kiss: woman, man, medium skin tone","People & Body"],["👩🏽‍❤️‍💋‍👨🏾","kiss: woman, man, medium skin tone, medium-dark skin tone","People & Body"],["👩🏽‍❤️‍💋‍👨🏿","kiss: woman, man, medium skin tone, dark skin tone","People & Body"],["👩🏾‍❤️‍💋‍👨🏻","kiss: woman, man, medium-dark skin tone, light skin tone","People & Body"],["👩🏾‍❤️‍💋‍👨🏼","kiss: woman, man, medium-dark skin tone, medium-light skin tone","People & Body"],["👩🏾‍❤️‍💋‍👨🏽","kiss: woman, man, medium-dark skin tone, medium skin tone","People & Body"],["👩🏾‍❤️‍💋‍👨🏾","kiss: woman, man, medium-dark skin tone","People & Body"],["👩🏾‍❤️‍💋‍👨🏿","kiss: woman, man, medium-dark skin tone, dark skin tone","People & Body"],["👩🏿‍❤️‍💋‍👨🏻","kiss: woman, man, dark skin tone, light skin tone","People & Body"],["👩🏿‍❤️‍💋‍👨🏼","kiss: woman, man, dark skin tone, medium-light skin tone","People & Body"],["👩🏿‍❤️‍💋‍👨🏽","kiss: woman, man, dark skin tone, medium skin tone","People & Body"],["👩🏿‍❤️‍💋‍👨🏾","kiss: woman, man, dark skin tone, medium-dark skin tone","People & Body"],["👩🏿‍❤️‍💋‍👨🏿","kiss: woman, man, dark skin tone","People & Body"],["👨‍❤️‍💋‍👨","kiss: man, man","People & Body"],["👨🏻‍❤️‍💋‍👨🏻","kiss: man, man, light skin tone","People & Body"],["👨🏻‍❤️‍💋‍👨🏼","kiss: man, man, light skin tone, medium-light skin tone","People & Body"],["👨🏻‍❤️‍💋‍👨🏽","kiss: man, man, light skin tone, medium skin tone","People & Body"],["👨🏻‍❤️‍💋‍👨🏾","kiss: man, man, light skin tone, medium-dark skin tone","People & Body"],["👨🏻‍❤️‍💋‍👨🏿","kiss: man, man, light skin tone, dark skin tone","People & Body"],["👨🏼‍❤️‍💋‍👨🏻","kiss: man, man, medium-light skin tone, light skin tone","People & Body"],["👨🏼‍❤️‍💋‍👨🏼","kiss: man, man, medium-light skin tone","People & Body"],["👨🏼‍❤️‍💋‍👨🏽","kiss: man, man, medium-light skin tone, medium skin tone","People & Body"],["👨🏼‍❤️‍💋‍👨🏾","kiss: man, man, medium-light skin tone, medium-dark skin tone","People & Body"],["👨🏼‍❤️‍💋‍👨🏿","kiss: man, man, medium-light skin tone, dark skin tone","People & Body"],["👨🏽‍❤️‍💋‍👨🏻","kiss: man, man, medium skin tone, light skin tone","People & Body"],["👨🏽‍❤️‍💋‍👨🏼","kiss: man, man, medium skin tone, medium-light skin tone","People & Body"],["👨🏽‍❤️‍💋‍👨🏽","kiss: man, man, medium skin tone","People & Body"],["👨🏽‍❤️‍💋‍👨🏾","kiss: man, man, medium skin tone, medium-dark skin tone","People & Body"],["👨🏽‍❤️‍💋‍👨🏿","kiss: man, man, medium skin tone, dark skin tone","People & Body"],["👨🏾‍❤️‍💋‍👨🏻","kiss: man, man, medium-dark skin tone, light skin tone","People & Body"],["👨🏾‍❤️‍💋‍👨🏼","kiss: man, man, medium-dark skin tone, medium-light skin tone","People & Body"],["👨🏾‍❤️‍💋‍👨🏽","kiss: man, man, medium-dark skin tone, medium skin tone","People & Body"],["👨🏾‍❤️‍💋‍👨🏾","kiss: man, man, medium-dark skin tone","People & Body"],["👨🏾‍❤️‍💋‍👨🏿","kiss: man, man, medium-dark skin tone, dark skin tone","People & Body"],["👨🏿‍❤️‍💋‍👨🏻","kiss: man, man, dark skin tone, light skin tone","People & Body"],["👨🏿‍❤️‍💋‍👨🏼","kiss: man, man, dark skin tone, medium-light skin tone","People & Body"],["👨🏿‍❤️‍💋‍👨🏽","kiss: man, man, dark skin tone, medium skin tone","People & Body"],["👨🏿‍❤️‍💋‍👨🏾","kiss: man, man, dark skin tone, medium-dark skin tone","People & Body"],["👨🏿‍❤️‍💋‍👨🏿","kiss: man, man, dark skin tone","People & Body"],["👩‍❤️‍💋‍👩","kiss: woman, woman","People & Body"],["👩🏻‍❤️‍💋‍👩🏻","kiss: woman, woman, light skin tone","People & Body"],["👩🏻‍❤️‍💋‍👩🏼","kiss: woman, woman, light skin tone, medium-light skin tone","People & Body"],["👩🏻‍❤️‍💋‍👩🏽","kiss: woman, woman, light skin tone, medium skin tone","People & Body"],["👩🏻‍❤️‍💋‍👩🏾","kiss: woman, woman, light skin tone, medium-dark skin tone","People & Body"],["👩🏻‍❤️‍💋‍👩🏿","kiss: woman, woman, light skin tone, dark skin tone","People & Body"],["👩🏼‍❤️‍💋‍👩🏻","kiss: woman, woman, medium-light skin tone, light skin tone","People & Body"],["👩🏼‍❤️‍💋‍👩🏼","kiss: woman, woman, medium-light skin tone","People & Body"],["👩🏼‍❤️‍💋‍👩🏽","kiss: woman, woman, medium-light skin tone, medium skin tone","People & Body"],["👩🏼‍❤️‍💋‍👩🏾","kiss: woman, woman, medium-light skin tone, medium-dark skin tone","People & Body"],["👩🏼‍❤️‍💋‍👩🏿","kiss: woman, woman, medium-light skin tone, dark skin tone","People & Body"],["👩🏽‍❤️‍💋‍👩🏻","kiss: woman, woman, medium skin tone, light skin tone","People & Body"],["👩🏽‍❤️‍💋‍👩🏼","kiss: woman, woman, medium skin tone, medium-light skin tone","People & Body"],["👩🏽‍❤️‍💋‍👩🏽","kiss: woman, woman, medium skin tone","People & Body"],["👩🏽‍❤️‍💋‍👩🏾","kiss: woman, woman, medium skin tone, medium-dark skin tone","People & Body"],["👩🏽‍❤️‍💋‍👩🏿","kiss: woman, woman, medium skin tone, dark skin tone","People & Body"],["👩🏾‍❤️‍💋‍👩🏻","kiss: woman, woman, medium-dark skin tone, light skin tone","People & Body"],["👩🏾‍❤️‍💋‍👩🏼","kiss: woman, woman, medium-dark skin tone, medium-light skin tone","People & Body"],["👩🏾‍❤️‍💋‍👩🏽","kiss: woman, woman, medium-dark skin tone, medium skin tone","People & Body"],["👩🏾‍❤️‍💋‍👩🏾","kiss: woman, woman, medium-dark skin tone","People & Body"],["👩🏾‍❤️‍💋‍👩🏿","kiss: woman, woman, medium-dark skin tone, dark skin tone","People & Body"],["👩🏿‍❤️‍💋‍👩🏻","kiss: woman, woman, dark skin tone, light skin tone","People & Body"],["👩🏿‍❤️‍💋‍👩🏼","kiss: woman, woman, dark skin tone, medium-light skin tone","People & Body"],["👩🏿‍❤️‍💋‍👩🏽","kiss: woman, woman, dark skin tone, medium skin tone","People & Body"],["👩🏿‍❤️‍💋‍👩🏾","kiss: woman, woman, dark skin tone, medium-dark skin tone","People & Body"],["👩🏿‍❤️‍💋‍👩🏿","kiss: woman, woman, dark skin tone","People & Body"],["💑","couple with heart","People & Body"],["💑🏻","couple with heart: light skin tone","People & Body"],["💑🏼","couple with heart: medium-light skin tone","People & Body"],["💑🏽","couple with heart: medium skin tone","People & Body"],["💑🏾","couple with heart: medium-dark skin tone","People & Body"],["💑🏿","couple with heart: dark skin tone","People & Body"],["🧑🏻‍❤️‍🧑🏼","couple with heart: person, person, light skin tone, medium-light skin tone","People & Body"],["🧑🏻‍❤️‍🧑🏽","couple with heart: person, person, light skin tone, medium skin tone","People & Body"],["🧑🏻‍❤️‍🧑🏾","couple with heart: person, person, light skin tone, medium-dark skin tone","People & Body"],["🧑🏻‍❤️‍🧑🏿","couple with heart: person, person, light skin tone, dark skin tone","People & Body"],["🧑🏼‍❤️‍🧑🏻","couple with heart: person, person, medium-light skin tone, light skin tone","People & Body"],["🧑🏼‍❤️‍🧑🏽","couple with heart: person, person, medium-light skin tone, medium skin tone","People & Body"],["🧑🏼‍❤️‍🧑🏾","couple with heart: person, person, medium-light skin tone, medium-dark skin tone","People & Body"],["🧑🏼‍❤️‍🧑🏿","couple with heart: person, person, medium-light skin tone, dark skin tone","People & Body"],["🧑🏽‍❤️‍🧑🏻","couple with heart: person, person, medium skin tone, light skin tone","People & Body"],["🧑🏽‍❤️‍🧑🏼","couple with heart: person, person, medium skin tone, medium-light skin tone","People & Body"],["🧑🏽‍❤️‍🧑🏾","couple with heart: person, person, medium skin tone, medium-dark skin tone","People & Body"],["🧑🏽‍❤️‍🧑🏿","couple with heart: person, person, medium skin tone, dark skin tone","People & Body"],["🧑🏾‍❤️‍🧑🏻","couple with heart: person, person, medium-dark skin tone, light skin tone","People & Body"],["🧑🏾‍❤️‍🧑🏼","couple with heart: person, person, medium-dark skin tone, medium-light skin tone","People & Body"],["🧑🏾‍❤️‍🧑🏽","couple with heart: person, person, medium-dark skin tone, medium skin tone","People & Body"],["🧑🏾‍❤️‍🧑🏿","couple with heart: person, person, medium-dark skin tone, dark skin tone","People & Body"],["🧑🏿‍❤️‍🧑🏻","couple with heart: person, person, dark skin tone, light skin tone","People & Body"],["🧑🏿‍❤️‍🧑🏼","couple with heart: person, person, dark skin tone, medium-light skin tone","People & Body"],["🧑🏿‍❤️‍🧑🏽","couple with heart: person, person, dark skin tone, medium skin tone","People & Body"],["🧑🏿‍❤️‍🧑🏾","couple with heart: person, person, dark skin tone, medium-dark skin tone","People & Body"],["👩‍❤️‍👨","couple with heart: woman, man","People & Body"],["👩🏻‍❤️‍👨🏻","couple with heart: woman, man, light skin tone","People & Body"],["👩🏻‍❤️‍👨🏼","couple with heart: woman, man, light skin tone, medium-light skin tone","People & Body"],["👩🏻‍❤️‍👨🏽","couple with heart: woman, man, light skin tone, medium skin tone","People & Body"],["👩🏻‍❤️‍👨🏾","couple with heart: woman, man, light skin tone, medium-dark skin tone","People & Body"],["👩🏻‍❤️‍👨🏿","couple with heart: woman, man, light skin tone, dark skin tone","People & Body"],["👩🏼‍❤️‍👨🏻","couple with heart: woman, man, medium-light skin tone, light skin tone","People & Body"],["👩🏼‍❤️‍👨🏼","couple with heart: woman, man, medium-light skin tone","People & Body"],["👩🏼‍❤️‍👨🏽","couple with heart: woman, man, medium-light skin tone, medium skin tone","People & Body"],["👩🏼‍❤️‍👨🏾","couple with heart: woman, man, medium-light skin tone, medium-dark skin tone","People & Body"],["👩🏼‍❤️‍👨🏿","couple with heart: woman, man, medium-light skin tone, dark skin tone","People & Body"],["👩🏽‍❤️‍👨🏻","couple with heart: woman, man, medium skin tone, light skin tone","People & Body"],["👩🏽‍❤️‍👨🏼","couple with heart: woman, man, medium skin tone, medium-light skin tone","People & Body"],["👩🏽‍❤️‍👨🏽","couple with heart: woman, man, medium skin tone","People & Body"],["👩🏽‍❤️‍👨🏾","couple with heart: woman, man, medium skin tone, medium-dark skin tone","People & Body"],["👩🏽‍❤️‍👨🏿","couple with heart: woman, man, medium skin tone, dark skin tone","People & Body"],["👩🏾‍❤️‍👨🏻","couple with heart: woman, man, medium-dark skin tone, light skin tone","People & Body"],["👩🏾‍❤️‍👨🏼","couple with heart: woman, man, medium-dark skin tone, medium-light skin tone","People & Body"],["👩🏾‍❤️‍👨🏽","couple with heart: woman, man, medium-dark skin tone, medium skin tone","People & Body"],["👩🏾‍❤️‍👨🏾","couple with heart: woman, man, medium-dark skin tone","People & Body"],["👩🏾‍❤️‍👨🏿","couple with heart: woman, man, medium-dark skin tone, dark skin tone","People & Body"],["👩🏿‍❤️‍👨🏻","couple with heart: woman, man, dark skin tone, light skin tone","People & Body"],["👩🏿‍❤️‍👨🏼","couple with heart: woman, man, dark skin tone, medium-light skin tone","People & Body"],["👩🏿‍❤️‍👨🏽","couple with heart: woman, man, dark skin tone, medium skin tone","People & Body"],["👩🏿‍❤️‍👨🏾","couple with heart: woman, man, dark skin tone, medium-dark skin tone","People & Body"],["👩🏿‍❤️‍👨🏿","couple with heart: woman, man, dark skin tone","People & Body"],["👨‍❤️‍👨","couple with heart: man, man","People & Body"],["👨🏻‍❤️‍👨🏻","couple with heart: man, man, light skin tone","People & Body"],["👨🏻‍❤️‍👨🏼","couple with heart: man, man, light skin tone, medium-light skin tone","People & Body"],["👨🏻‍❤️‍👨🏽","couple with heart: man, man, light skin tone, medium skin tone","People & Body"],["👨🏻‍❤️‍👨🏾","couple with heart: man, man, light skin tone, medium-dark skin tone","People & Body"],["👨🏻‍❤️‍👨🏿","couple with heart: man, man, light skin tone, dark skin tone","People & Body"],["👨🏼‍❤️‍👨🏻","couple with heart: man, man, medium-light skin tone, light skin tone","People & Body"],["👨🏼‍❤️‍👨🏼","couple with heart: man, man, medium-light skin tone","People & Body"],["👨🏼‍❤️‍👨🏽","couple with heart: man, man, medium-light skin tone, medium skin tone","People & Body"],["👨🏼‍❤️‍👨🏾","couple with heart: man, man, medium-light skin tone, medium-dark skin tone","People & Body"],["👨🏼‍❤️‍👨🏿","couple with heart: man, man, medium-light skin tone, dark skin tone","People & Body"],["👨🏽‍❤️‍👨🏻","couple with heart: man, man, medium skin tone, light skin tone","People & Body"],["👨🏽‍❤️‍👨🏼","couple with heart: man, man, medium skin tone, medium-light skin tone","People & Body"],["👨🏽‍❤️‍👨🏽","couple with heart: man, man, medium skin tone","People & Body"],["👨🏽‍❤️‍👨🏾","couple with heart: man, man, medium skin tone, medium-dark skin tone","People & Body"],["👨🏽‍❤️‍👨🏿","couple with heart: man, man, medium skin tone, dark skin tone","People & Body"],["👨🏾‍❤️‍👨🏻","couple with heart: man, man, medium-dark skin tone, light skin tone","People & Body"],["👨🏾‍❤️‍👨🏼","couple with heart: man, man, medium-dark skin tone, medium-light skin tone","People & Body"],["👨🏾‍❤️‍👨🏽","couple with heart: man, man, medium-dark skin tone, medium skin tone","People & Body"],["👨🏾‍❤️‍👨🏾","couple with heart: man, man, medium-dark skin tone","People & Body"],["👨🏾‍❤️‍👨🏿","couple with heart: man, man, medium-dark skin tone, dark skin tone","People & Body"],["👨🏿‍❤️‍👨🏻","couple with heart: man, man, dark skin tone, light skin tone","People & Body"],["👨🏿‍❤️‍👨🏼","couple with heart: man, man, dark skin tone, medium-light skin tone","People & Body"],["👨🏿‍❤️‍👨🏽","couple with heart: man, man, dark skin tone, medium skin tone","People & Body"],["👨🏿‍❤️‍👨🏾","couple with heart: man, man, dark skin tone, medium-dark skin tone","People & Body"],["👨🏿‍❤️‍👨🏿","couple with heart: man, man, dark skin tone","People & Body"],["👩‍❤️‍👩","couple with heart: woman, woman","People & Body"],["👩🏻‍❤️‍👩🏻","couple with heart: woman, woman, light skin tone","People & Body"],["👩🏻‍❤️‍👩🏼","couple with heart: woman, woman, light skin tone, medium-light skin tone","People & Body"],["👩🏻‍❤️‍👩🏽","couple with heart: woman, woman, light skin tone, medium skin tone","People & Body"],["👩🏻‍❤️‍👩🏾","couple with heart: woman, woman, light skin tone, medium-dark skin tone","People & Body"],["👩🏻‍❤️‍👩🏿","couple with heart: woman, woman, light skin tone, dark skin tone","People & Body"],["👩🏼‍❤️‍👩🏻","couple with heart: woman, woman, medium-light skin tone, light skin tone","People & Body"],["👩🏼‍❤️‍👩🏼","couple with heart: woman, woman, medium-light skin tone","People & Body"],["👩🏼‍❤️‍👩🏽","couple with heart: woman, woman, medium-light skin tone, medium skin tone","People & Body"],["👩🏼‍❤️‍👩🏾","couple with heart: woman, woman, medium-light skin tone, medium-dark skin tone","People & Body"],["👩🏼‍❤️‍👩🏿","couple with heart: woman, woman, medium-light skin tone, dark skin tone","People & Body"],["👩🏽‍❤️‍👩🏻","couple with heart: woman, woman, medium skin tone, light skin tone","People & Body"],["👩🏽‍❤️‍👩🏼","couple with heart: woman, woman, medium skin tone, medium-light skin tone","People & Body"],["👩🏽‍❤️‍👩🏽","couple with heart: woman, woman, medium skin tone","People & Body"],["👩🏽‍❤️‍👩🏾","couple with heart: woman, woman, medium skin tone, medium-dark skin tone","People & Body"],["👩🏽‍❤️‍👩🏿","couple with heart: woman, woman, medium skin tone, dark skin tone","People & Body"],["👩🏾‍❤️‍👩🏻","couple with heart: woman, woman, medium-dark skin tone, light skin tone","People & Body"],["👩🏾‍❤️‍👩🏼","couple with heart: woman, woman, medium-dark skin tone, medium-light skin tone","People & Body"],["👩🏾‍❤️‍👩🏽","couple with heart: woman, woman, medium-dark skin tone, medium skin tone","People & Body"],["👩🏾‍❤️‍👩🏾","couple with heart: woman, woman, medium-dark skin tone","People & Body"],["👩🏾‍❤️‍👩🏿","couple with heart: woman, woman, medium-dark skin tone, dark skin tone","People & Body"],["👩🏿‍❤️‍👩🏻","couple with heart: woman, woman, dark skin tone, light skin tone","People & Body"],["👩🏿‍❤️‍👩🏼","couple with heart: woman, woman, dark skin tone, medium-light skin tone","People & Body"],["👩🏿‍❤️‍👩🏽","couple with heart: woman, woman, dark skin tone, medium skin tone","People & Body"],["👩🏿‍❤️‍👩🏾","couple with heart: woman, woman, dark skin tone, medium-dark skin tone","People & Body"],["👩🏿‍❤️‍👩🏿","couple with heart: woman, woman, dark skin tone","People & Body"],["👨‍👩‍👦","family: man, woman, boy","People & Body"],["👨‍👩‍👧","family: man, woman, girl","People & Body"],["👨‍👩‍👧‍👦","family: man, woman, girl, boy","People & Body"],["👨‍👩‍👦‍👦","family: man, woman, boy, boy","People & Body"],["👨‍👩‍👧‍👧","family: man, woman, girl, girl","People & Body"],["👨‍👨‍👦","family: man, man, boy","People & Body"],["👨‍👨‍👧","family: man, man, girl","People & Body"],["👨‍👨‍👧‍👦","family: man, man, girl, boy","People & Body"],["👨‍👨‍👦‍👦","family: man, man, boy, boy","People & Body"],["👨‍👨‍👧‍👧","family: man, man, girl, girl","People & Body"],["👩‍👩‍👦","family: woman, woman, boy","People & Body"],["👩‍👩‍👧","family: woman, woman, girl","People & Body"],["👩‍👩‍👧‍👦","family: woman, woman, girl, boy","People & Body"],["👩‍👩‍👦‍👦","family: woman, woman, boy, boy","People & Body"],["👩‍👩‍👧‍👧","family: woman, woman, girl, girl","People & Body"],["👨‍👦","family: man, boy","People & Body"],["👨‍👦‍👦","family: man, boy, boy","People & Body"],["👨‍👧","family: man, girl","People & Body"],["👨‍👧‍👦","family: man, girl, boy","People & Body"],["👨‍👧‍👧","family: man, girl, girl","People & Body"],["👩‍👦","family: woman, boy","People & Body"],["👩‍👦‍👦","family: woman, boy, boy","People & Body"],["👩‍👧","family: woman, girl","People & Body"],["👩‍👧‍👦","family: woman, girl, boy","People & Body"],["👩‍👧‍👧","family: woman, girl, girl","People & Body"],["🗣️","speaking head","People & Body"],["👤","bust in silhouette","People & Body"],["👥","busts in silhouette","People & Body"],["🫂","people hugging","People & Body"],["👪","family","People & Body"],["🧑‍🧑‍🧒","family: adult, adult, child","People & Body"],["🧑‍🧑‍🧒‍🧒","family: adult, adult, child, child","People & Body"],["🧑‍🧒","family: adult, child","People & Body"],["🧑‍🧒‍🧒","family: adult, child, child","People & Body"],["👣","footprints","People & Body"],["🫆","fingerprint","People & Body"],["🐵","monkey face","Animals & Nature"],["🐒","monkey","Animals & Nature"],["🦍","gorilla","Animals & Nature"],["🦧","orangutan","Animals & Nature"],["🐶","dog face","Animals & Nature"],["🐕","dog","Animals & Nature"],["🦮","guide dog","Animals & Nature"],["🐕‍🦺","service dog","Animals & Nature"],["🐩","poodle","Animals & Nature"],["🐺","wolf","Animals & Nature"],["🦊","fox","Animals & Nature"],["🦝","raccoon","Animals & Nature"],["🐱","cat face","Animals & Nature"],["🐈","cat","Animals & Nature"],["🐈‍⬛","black cat","Animals & Nature"],["🦁","lion","Animals & Nature"],["🐯","tiger face","Animals & Nature"],["🐅","tiger","Animals & Nature"],["🐆","leopard","Animals & Nature"],["🐴","horse face","Animals & Nature"],["🫎","moose","Animals & Nature"],["🫏","donkey","Animals & Nature"],["🐎","horse","Animals & Nature"],["🦄","unicorn","Animals & Nature"],["🦓","zebra","Animals & Nature"],["🦌","deer","Animals & Nature"],["🦬","bison","Animals & Nature"],["🐮","cow face","Animals & Nature"],["🐂","ox","Animals & Nature"],["🐃","water buffalo","Animals & Nature"],["🐄","cow","Animals & Nature"],["🐷","pig face","Animals & Nature"],["🐖","pig","Animals & Nature"],["🐗","boar","Animals & Nature"],["🐽","pig nose","Animals & Nature"],["🐏","ram","Animals & Nature"],["🐑","ewe","Animals & Nature"],["🐐","goat","Animals & Nature"],["🐪","camel","Animals & Nature"],["🐫","two-hump camel","Animals & Nature"],["🦙","llama","Animals & Nature"],["🦒","giraffe","Animals & Nature"],["🐘","elephant","Animals & Nature"],["🦣","mammoth","Animals & Nature"],["🦏","rhinoceros","Animals & Nature"],["🦛","hippopotamus","Animals & Nature"],["🐭","mouse face","Animals & Nature"],["🐁","mouse","Animals & Nature"],["🐀","rat","Animals & Nature"],["🐹","hamster","Animals & Nature"],["🐰","rabbit face","Animals & Nature"],["🐇","rabbit","Animals & Nature"],["🐿️","chipmunk","Animals & Nature"],["🦫","beaver","Animals & Nature"],["🦔","hedgehog","Animals & Nature"],["🦇","bat","Animals & Nature"],["🐻","bear","Animals & Nature"],["🐻‍❄️","polar bear","Animals & Nature"],["🐨","koala","Animals & Nature"],["🐼","panda","Animals & Nature"],["🦥","sloth","Animals & Nature"],["🦦","otter","Animals & Nature"],["🦨","skunk","Animals & Nature"],["🦘","kangaroo","Animals & Nature"],["🦡","badger","Animals & Nature"],["🐾","paw prints","Animals & Nature"],["🦃","turkey","Animals & Nature"],["🐔","chicken","Animals & Nature"],["🐓","rooster","Animals & Nature"],["🐣","hatching chick","Animals & Nature"],["🐤","baby chick","Animals & Nature"],["🐥","front-facing baby chick","Animals & Nature"],["🐦","bird","Animals & Nature"],["🐧","penguin","Animals & Nature"],["🕊️","dove","Animals & Nature"],["🦅","eagle","Animals & Nature"],["🦆","duck","Animals & Nature"],["🦢","swan","Animals & Nature"],["🦉","owl","Animals & Nature"],["🦤","dodo","Animals & Nature"],["🪶","feather","Animals & Nature"],["🦩","flamingo","Animals & Nature"],["🦚","peacock","Animals & Nature"],["🦜","parrot","Animals & Nature"],["🪽","wing","Animals & Nature"],["🐦‍⬛","black bird","Animals & Nature"],["🪿","goose","Animals & Nature"],["🐦‍🔥","phoenix","Animals & Nature"],["🐸","frog","Animals & Nature"],["🐊","crocodile","Animals & Nature"],["🐢","turtle","Animals & Nature"],["🦎","lizard","Animals & Nature"],["🐍","snake","Animals & Nature"],["🐲","dragon face","Animals & Nature"],["🐉","dragon","Animals & Nature"],["🦕","sauropod","Animals & Nature"],["🦖","T-Rex","Animals & Nature"],["🐳","spouting whale","Animals & Nature"],["🐋","whale","Animals & Nature"],["🐬","dolphin","Animals & Nature"],["🫍","orca","Animals & Nature"],["🦭","seal","Animals & Nature"],["🐟","fish","Animals & Nature"],["🐠","tropical fish","Animals & Nature"],["🐡","blowfish","Animals & Nature"],["🦈","shark","Animals & Nature"],["🐙","octopus","Animals & Nature"],["🐚","spiral shell","Animals & Nature"],["🪸","coral","Animals & Nature"],["🪼","jellyfish","Animals & Nature"],["🦀","crab","Animals & Nature"],["🦞","lobster","Animals & Nature"],["🦐","shrimp","Animals & Nature"],["🦑","squid","Animals & Nature"],["🦪","oyster","Animals & Nature"],["🐌","snail","Animals & Nature"],["🦋","butterfly","Animals & Nature"],["🫌","monarch butterfly","Animals & Nature"],["🐛","bug","Animals & Nature"],["🐜","ant","Animals & Nature"],["🐝","honeybee","Animals & Nature"],["🪲","beetle","Animals & Nature"],["🐞","lady beetle","Animals & Nature"],["🦗","cricket","Animals & Nature"],["🪳","cockroach","Animals & Nature"],["🕷️","spider","Animals & Nature"],["🕸️","spider web","Animals & Nature"],["🦂","scorpion","Animals & Nature"],["🦟","mosquito","Animals & Nature"],["🪰","fly","Animals & Nature"],["🪱","worm","Animals & Nature"],["🦠","microbe","Animals & Nature"],["💐","bouquet","Animals & Nature"],["🌸","cherry blossom","Animals & Nature"],["💮","white flower","Animals & Nature"],["🪷","lotus","Animals & Nature"],["🏵️","rosette","Animals & Nature"],["🌹","rose","Animals & Nature"],["🥀","wilted flower","Animals & Nature"],["🌺","hibiscus","Animals & Nature"],["🌻","sunflower","Animals & Nature"],["🌼","blossom","Animals & Nature"],["🌷","tulip","Animals & Nature"],["🪻","hyacinth","Animals & Nature"],["🌱","seedling","Animals & Nature"],["🪴","potted plant","Animals & Nature"],["🌲","evergreen tree","Animals & Nature"],["🌳","deciduous tree","Animals & Nature"],["🌴","palm tree","Animals & Nature"],["🌵","cactus","Animals & Nature"],["🌾","sheaf of rice","Animals & Nature"],["🌿","herb","Animals & Nature"],["☘️","shamrock","Animals & Nature"],["🍀","four leaf clover","Animals & Nature"],["🍁","maple leaf","Animals & Nature"],["🍂","fallen leaf","Animals & Nature"],["🍃","leaf fluttering in wind","Animals & Nature"],["🪹","empty nest","Animals & Nature"],["🪺","nest with eggs","Animals & Nature"],["🍄","mushroom","Animals & Nature"],["🪾","leafless tree","Animals & Nature"],["🍇","grapes","Food & Drink"],["🍈","melon","Food & Drink"],["🍉","watermelon","Food & Drink"],["🍊","tangerine","Food & Drink"],["🍋","lemon","Food & Drink"],["🍋‍🟩","lime","Food & Drink"],["🍌","banana","Food & Drink"],["🍍","pineapple","Food & Drink"],["🥭","mango","Food & Drink"],["🍎","red apple","Food & Drink"],["🍏","green apple","Food & Drink"],["🍐","pear","Food & Drink"],["🍑","peach","Food & Drink"],["🍒","cherries","Food & Drink"],["🍓","strawberry","Food & Drink"],["🫐","blueberries","Food & Drink"],["🥝","kiwi fruit","Food & Drink"],["🍅","tomato","Food & Drink"],["🫒","olive","Food & Drink"],["🥥","coconut","Food & Drink"],["🥑","avocado","Food & Drink"],["🍆","eggplant","Food & Drink"],["🥔","potato","Food & Drink"],["🥕","carrot","Food & Drink"],["🌽","ear of corn","Food & Drink"],["🌶️","hot pepper","Food & Drink"],["🫑","bell pepper","Food & Drink"],["🥒","cucumber","Food & Drink"],["🫝","pickle","Food & Drink"],["🥬","leafy green","Food & Drink"],["🥦","broccoli","Food & Drink"],["🧄","garlic","Food & Drink"],["🧅","onion","Food & Drink"],["🥜","peanuts","Food & Drink"],["🫘","beans","Food & Drink"],["🌰","chestnut","Food & Drink"],["🫚","ginger root","Food & Drink"],["🫛","pea pod","Food & Drink"],["🍄‍🟫","brown mushroom","Food & Drink"],["🫜","root vegetable","Food & Drink"],["🍞","bread","Food & Drink"],["🥐","croissant","Food & Drink"],["🥖","baguette bread","Food & Drink"],["🫓","flatbread","Food & Drink"],["🥨","pretzel","Food & Drink"],["🥯","bagel","Food & Drink"],["🥞","pancakes","Food & Drink"],["🧇","waffle","Food & Drink"],["🧀","cheese wedge","Food & Drink"],["🍖","meat on bone","Food & Drink"],["🍗","poultry leg","Food & Drink"],["🥩","cut of meat","Food & Drink"],["🥓","bacon","Food & Drink"],["🍔","hamburger","Food & Drink"],["🍟","french fries","Food & Drink"],["🍕","pizza","Food & Drink"],["🌭","hot dog","Food & Drink"],["🥪","sandwich","Food & Drink"],["🌮","taco","Food & Drink"],["🌯","burrito","Food & Drink"],["🫔","tamale","Food & Drink"],["🥙","stuffed flatbread","Food & Drink"],["🧆","falafel","Food & Drink"],["🥚","egg","Food & Drink"],["🍳","cooking","Food & Drink"],["🥘","shallow pan of food","Food & Drink"],["🍲","pot of food","Food & Drink"],["🫕","fondue","Food & Drink"],["🥣","bowl with spoon","Food & Drink"],["🥗","green salad","Food & Drink"],["🍿","popcorn","Food & Drink"],["🧈","butter","Food & Drink"],["🧂","salt","Food & Drink"],["🥫","canned food","Food & Drink"],["🍱","bento box","Food & Drink"],["🍘","rice cracker","Food & Drink"],["🍙","rice ball","Food & Drink"],["🍚","cooked rice","Food & Drink"],["🍛","curry rice","Food & Drink"],["🍜","steaming bowl","Food & Drink"],["🍝","spaghetti","Food & Drink"],["🍠","roasted sweet potato","Food & Drink"],["🍢","oden","Food & Drink"],["🍣","sushi","Food & Drink"],["🍤","fried shrimp","Food & Drink"],["🍥","fish cake with swirl","Food & Drink"],["🥮","moon cake","Food & Drink"],["🍡","dango","Food & Drink"],["🥟","dumpling","Food & Drink"],["🥠","fortune cookie","Food & Drink"],["🥡","takeout box","Food & Drink"],["🍦","soft ice cream","Food & Drink"],["🍧","shaved ice","Food & Drink"],["🍨","ice cream","Food & Drink"],["🍩","doughnut","Food & Drink"],["🍪","cookie","Food & Drink"],["🎂","birthday cake","Food & Drink"],["🍰","shortcake","Food & Drink"],["🧁","cupcake","Food & Drink"],["🥧","pie","Food & Drink"],["🍫","chocolate bar","Food & Drink"],["🍬","candy","Food & Drink"],["🍭","lollipop","Food & Drink"],["🍮","custard","Food & Drink"],["🍯","honey pot","Food & Drink"],["🍼","baby bottle","Food & Drink"],["🥛","glass of milk","Food & Drink"],["☕","hot beverage","Food & Drink"],["🫖","teapot","Food & Drink"],["🍵","teacup without handle","Food & Drink"],["🍶","sake","Food & Drink"],["🍾","bottle with popping cork","Food & Drink"],["🍷","wine glass","Food & Drink"],["🍸","cocktail glass","Food & Drink"],["🍹","tropical drink","Food & Drink"],["🍺","beer mug","Food & Drink"],["🍻","clinking beer mugs","Food & Drink"],["🥂","clinking glasses","Food & Drink"],["🥃","tumbler glass","Food & Drink"],["🫗","pouring liquid","Food & Drink"],["🥤","cup with straw","Food & Drink"],["🧋","bubble tea","Food & Drink"],["🧃","beverage box","Food & Drink"],["🧉","mate","Food & Drink"],["🧊","ice","Food & Drink"],["🥢","chopsticks","Food & Drink"],["🍽️","fork and knife with plate","Food & Drink"],["🍴","fork and knife","Food & Drink"],["🥄","spoon","Food & Drink"],["🔪","kitchen knife","Food & Drink"],["🫙","jar","Food & Drink"],["🏺","amphora","Food & Drink"],["🌍","globe showing Europe-Africa","Travel & Places"],["🌎","globe showing Americas","Travel & Places"],["🌏","globe showing Asia-Australia","Travel & Places"],["🌐","globe with meridians","Travel & Places"],["🗺️","world map","Travel & Places"],["🗾","map of Japan","Travel & Places"],["🧭","compass","Travel & Places"],["🏔️","snow-capped mountain","Travel & Places"],["⛰️","mountain","Travel & Places"],["🛘","landslide","Travel & Places"],["🌋","volcano","Travel & Places"],["🗻","mount fuji","Travel & Places"],["🏕️","camping","Travel & Places"],["🏖️","beach with umbrella","Travel & Places"],["🏜️","desert","Travel & Places"],["🏝️","desert island","Travel & Places"],["🏞️","national park","Travel & Places"],["🏟️","stadium","Travel & Places"],["🏛️","classical building","Travel & Places"],["🏗️","building construction","Travel & Places"],["🧱","brick","Travel & Places"],["🪨","rock","Travel & Places"],["🪵","wood","Travel & Places"],["🛖","hut","Travel & Places"],["🏘️","houses","Travel & Places"],["🏚️","derelict house","Travel & Places"],["🏠","house","Travel & Places"],["🏡","house with garden","Travel & Places"],["🏢","office building","Travel & Places"],["🏣","Japanese post office","Travel & Places"],["🏤","post office","Travel & Places"],["🏥","hospital","Travel & Places"],["🏦","bank","Travel & Places"],["🏨","hotel","Travel & Places"],["🏩","love hotel","Travel & Places"],["🏪","convenience store","Travel & Places"],["🏫","school","Travel & Places"],["🏬","department store","Travel & Places"],["🏭","factory","Travel & Places"],["🏯","Japanese castle","Travel & Places"],["🏰","castle","Travel & Places"],["💒","wedding","Travel & Places"],["🗼","Tokyo tower","Travel & Places"],["🗽","Statue of Liberty","Travel & Places"],["⛪","church","Travel & Places"],["🕌","mosque","Travel & Places"],["🛕","hindu temple","Travel & Places"],["🕍","synagogue","Travel & Places"],["⛩️","shinto shrine","Travel & Places"],["🕋","kaaba","Travel & Places"],["⛲","fountain","Travel & Places"],["⛺","tent","Travel & Places"],["🌁","foggy","Travel & Places"],["🌃","night with stars","Travel & Places"],["🏙️","cityscape","Travel & Places"],["🌄","sunrise over mountains","Travel & Places"],["🌅","sunrise","Travel & Places"],["🌆","cityscape at dusk","Travel & Places"],["🌇","sunset","Travel & Places"],["🌉","bridge at night","Travel & Places"],["♨️","hot springs","Travel & Places"],["🎠","carousel horse","Travel & Places"],["🛝","playground slide","Travel & Places"],["🎡","ferris wheel","Travel & Places"],["🎢","roller coaster","Travel & Places"],["💈","barber pole","Travel & Places"],["🎪","circus tent","Travel & Places"],["🚂","locomotive","Travel & Places"],["🚃","railway car","Travel & Places"],["🚄","high-speed train","Travel & Places"],["🚅","bullet train","Travel & Places"],["🚆","train","Travel & Places"],["🚇","metro","Travel & Places"],["🚈","light rail","Travel & Places"],["🚉","station","Travel & Places"],["🚊","tram","Travel & Places"],["🚝","monorail","Travel & Places"],["🚞","mountain railway","Travel & Places"],["🚋","tram car","Travel & Places"],["🚌","bus","Travel & Places"],["🚍","oncoming bus","Travel & Places"],["🚎","trolleybus","Travel & Places"],["🚐","minibus","Travel & Places"],["🚑","ambulance","Travel & Places"],["🚒","fire engine","Travel & Places"],["🚓","police car","Travel & Places"],["🚔","oncoming police car","Travel & Places"],["🚕","taxi","Travel & Places"],["🚖","oncoming taxi","Travel & Places"],["🚗","automobile","Travel & Places"],["🚘","oncoming automobile","Travel & Places"],["🚙","sport utility vehicle","Travel & Places"],["🛻","pickup truck","Travel & Places"],["🚚","delivery truck","Travel & Places"],["🚛","articulated lorry","Travel & Places"],["🚜","tractor","Travel & Places"],["🏎️","racing car","Travel & Places"],["🏍️","motorcycle","Travel & Places"],["🛵","motor scooter","Travel & Places"],["🦽","manual wheelchair","Travel & Places"],["🦼","motorized wheelchair","Travel & Places"],["🛺","auto rickshaw","Travel & Places"],["🚲","bicycle","Travel & Places"],["🛴","kick scooter","Travel & Places"],["🛹","skateboard","Travel & Places"],["🛼","roller skate","Travel & Places"],["🚏","bus stop","Travel & Places"],["🛣️","motorway","Travel & Places"],["🛤️","railway track","Travel & Places"],["🛢️","oil drum","Travel & Places"],["⛽","fuel pump","Travel & Places"],["🛞","wheel","Travel & Places"],["🚨","police car light","Travel & Places"],["🚥","horizontal traffic light","Travel & Places"],["🚦","vertical traffic light","Travel & Places"],["🛑","stop sign","Travel & Places"],["🚧","construction","Travel & Places"],["🛙","lighthouse","Travel & Places"],["⚓","anchor","Travel & Places"],["🛟","ring buoy","Travel & Places"],["⛵","sailboat","Travel & Places"],["🛶","canoe","Travel & Places"],["🚤","speedboat","Travel & Places"],["🛳️","passenger ship","Travel & Places"],["⛴️","ferry","Travel & Places"],["🛥️","motor boat","Travel & Places"],["🚢","ship","Travel & Places"],["✈️","airplane","Travel & Places"],["🛩️","small airplane","Travel & Places"],["🛫","airplane departure","Travel & Places"],["🛬","airplane arrival","Travel & Places"],["🪂","parachute","Travel & Places"],["💺","seat","Travel & Places"],["🚁","helicopter","Travel & Places"],["🚟","suspension railway","Travel & Places"],["🚠","mountain cableway","Travel & Places"],["🚡","aerial tramway","Travel & Places"],["🛰️","satellite","Travel & Places"],["🚀","rocket","Travel & Places"],["🛸","flying saucer","Travel & Places"],["🛎️","bellhop bell","Travel & Places"],["🧳","luggage","Travel & Places"],["⌛","hourglass done","Travel & Places"],["⏳","hourglass not done","Travel & Places"],["⌚","watch","Travel & Places"],["⏰","alarm clock","Travel & Places"],["⏱️","stopwatch","Travel & Places"],["⏲️","timer clock","Travel & Places"],["🕰️","mantelpiece clock","Travel & Places"],["🕛","twelve o’clock","Travel & Places"],["🕧","twelve-thirty","Travel & Places"],["🕐","one o’clock","Travel & Places"],["🕜","one-thirty","Travel & Places"],["🕑","two o’clock","Travel & Places"],["🕝","two-thirty","Travel & Places"],["🕒","three o’clock","Travel & Places"],["🕞","three-thirty","Travel & Places"],["🕓","four o’clock","Travel & Places"],["🕟","four-thirty","Travel & Places"],["🕔","five o’clock","Travel & Places"],["🕠","five-thirty","Travel & Places"],["🕕","six o’clock","Travel & Places"],["🕡","six-thirty","Travel & Places"],["🕖","seven o’clock","Travel & Places"],["🕢","seven-thirty","Travel & Places"],["🕗","eight o’clock","Travel & Places"],["🕣","eight-thirty","Travel & Places"],["🕘","nine o’clock","Travel & Places"],["🕤","nine-thirty","Travel & Places"],["🕙","ten o’clock","Travel & Places"],["🕥","ten-thirty","Travel & Places"],["🕚","eleven o’clock","Travel & Places"],["🕦","eleven-thirty","Travel & Places"],["🌑","new moon","Travel & Places"],["🌒","waxing crescent moon","Travel & Places"],["🌓","first quarter moon","Travel & Places"],["🌔","waxing gibbous moon","Travel & Places"],["🌕","full moon","Travel & Places"],["🌖","waning gibbous moon","Travel & Places"],["🌗","last quarter moon","Travel & Places"],["🌘","waning crescent moon","Travel & Places"],["🌙","crescent moon","Travel & Places"],["🌚","new moon face","Travel & Places"],["🌛","first quarter moon face","Travel & Places"],["🌜","last quarter moon face","Travel & Places"],["🌡️","thermometer","Travel & Places"],["☀️","sun","Travel & Places"],["🌝","full moon face","Travel & Places"],["🌞","sun with face","Travel & Places"],["🪐","ringed planet","Travel & Places"],["⭐","star","Travel & Places"],["🌟","glowing star","Travel & Places"],["🌠","shooting star","Travel & Places"],["🌌","milky way","Travel & Places"],["☁️","cloud","Travel & Places"],["⛅","sun behind cloud","Travel & Places"],["⛈️","cloud with lightning and rain","Travel & Places"],["🌤️","sun behind small cloud","Travel & Places"],["🌥️","sun behind large cloud","Travel & Places"],["🌦️","sun behind rain cloud","Travel & Places"],["🌧️","cloud with rain","Travel & Places"],["🌨️","cloud with snow","Travel & Places"],["🌩️","cloud with lightning","Travel & Places"],["🌪️","tornado","Travel & Places"],["🌫️","fog","Travel & Places"],["🌬️","wind face","Travel & Places"],["🌀","cyclone","Travel & Places"],["🌈","rainbow","Travel & Places"],["🌂","closed umbrella","Travel & Places"],["☂️","umbrella","Travel & Places"],["☔","umbrella with rain drops","Travel & Places"],["⛱️","umbrella on ground","Travel & Places"],["⚡","high voltage","Travel & Places"],["❄️","snowflake","Travel & Places"],["☃️","snowman","Travel & Places"],["⛄","snowman without snow","Travel & Places"],["☄️","comet","Travel & Places"],["🪋","meteor","Travel & Places"],["🔥","fire","Travel & Places"],["💧","droplet","Travel & Places"],["🌊","water wave","Travel & Places"],["🎃","jack-o-lantern","Activities"],["🎄","Christmas tree","Activities"],["🎆","fireworks","Activities"],["🎇","sparkler","Activities"],["🧨","firecracker","Activities"],["✨","sparkles","Activities"],["🎈","balloon","Activities"],["🎉","party popper","Activities"],["🎊","confetti ball","Activities"],["🎋","tanabata tree","Activities"],["🎍","pine decoration","Activities"],["🎎","Japanese dolls","Activities"],["🎏","carp streamer","Activities"],["🎐","wind chime","Activities"],["🎑","moon viewing ceremony","Activities"],["🧧","red envelope","Activities"],["🎀","ribbon","Activities"],["🎁","wrapped gift","Activities"],["🎗️","reminder ribbon","Activities"],["🎟️","admission tickets","Activities"],["🎫","ticket","Activities"],["🎖️","military medal","Activities"],["🏆","trophy","Activities"],["🏅","sports medal","Activities"],["🥇","1st place medal","Activities"],["🥈","2nd place medal","Activities"],["🥉","3rd place medal","Activities"],["⚽","soccer ball","Activities"],["⚾","baseball","Activities"],["🥎","softball","Activities"],["🏀","basketball","Activities"],["🏐","volleyball","Activities"],["🏈","american football","Activities"],["🏉","rugby football","Activities"],["🎾","tennis","Activities"],["🥏","flying disc","Activities"],["🎳","bowling","Activities"],["🏏","cricket game","Activities"],["🏑","field hockey","Activities"],["🏒","ice hockey","Activities"],["🥍","lacrosse","Activities"],["🏓","ping pong","Activities"],["🏸","badminton","Activities"],["🥊","boxing glove","Activities"],["🥋","martial arts uniform","Activities"],["🥅","goal net","Activities"],["⛳","flag in hole","Activities"],["⛸️","ice skate","Activities"],["🎣","fishing pole","Activities"],["🤿","diving mask","Activities"],["🎽","running shirt","Activities"],["🎿","skis","Activities"],["🛷","sled","Activities"],["🥌","curling stone","Activities"],["🎯","bullseye","Activities"],["🪀","yo-yo","Activities"],["🪁","kite","Activities"],["🔫","water pistol","Activities"],["🎱","pool 8 ball","Activities"],["🔮","crystal ball","Activities"],["🪄","magic wand","Activities"],["🎮","video game","Activities"],["🕹️","joystick","Activities"],["🎰","slot machine","Activities"],["🎲","game die","Activities"],["🧩","puzzle piece","Activities"],["🧸","teddy bear","Activities"],["🪅","piñata","Activities"],["🪩","mirror ball","Activities"],["🪆","nesting dolls","Activities"],["♠️","spade suit","Activities"],["♥️","heart suit","Activities"],["♦️","diamond suit","Activities"],["♣️","club suit","Activities"],["♟️","chess pawn","Activities"],["🃏","joker","Activities"],["🀄","mahjong red dragon","Activities"],["🎴","flower playing cards","Activities"],["🎭","performing arts","Activities"],["🖼️","framed picture","Activities"],["🎨","artist palette","Activities"],["🧵","thread","Activities"],["🪡","sewing needle","Activities"],["🧶","yarn","Activities"],["🪢","knot","Activities"],["👓","glasses","Objects"],["🕶️","sunglasses","Objects"],["🥽","goggles","Objects"],["🥼","lab coat","Objects"],["🦺","safety vest","Objects"],["👔","necktie","Objects"],["👕","t-shirt","Objects"],["👖","jeans","Objects"],["🧣","scarf","Objects"],["🧤","gloves","Objects"],["🧥","coat","Objects"],["🧦","socks","Objects"],["👗","dress","Objects"],["👘","kimono","Objects"],["🥻","sari","Objects"],["🩱","one-piece swimsuit","Objects"],["🩲","briefs","Objects"],["🩳","shorts","Objects"],["👙","bikini","Objects"],["👚","woman’s clothes","Objects"],["🪭","folding hand fan","Objects"],["👛","purse","Objects"],["👜","handbag","Objects"],["👝","clutch bag","Objects"],["🛍️","shopping bags","Objects"],["🎒","backpack","Objects"],["🩴","thong sandal","Objects"],["👞","man’s shoe","Objects"],["👟","running shoe","Objects"],["🥾","hiking boot","Objects"],["🥿","flat shoe","Objects"],["👠","high-heeled shoe","Objects"],["👡","woman’s sandal","Objects"],["🩰","ballet shoes","Objects"],["👢","woman’s boot","Objects"],["🪮","hair pick","Objects"],["👑","crown","Objects"],["👒","woman’s hat","Objects"],["🎩","top hat","Objects"],["🎓","graduation cap","Objects"],["🧢","billed cap","Objects"],["🪖","military helmet","Objects"],["⛑️","rescue worker’s helmet","Objects"],["📿","prayer beads","Objects"],["💄","lipstick","Objects"],["💍","ring","Objects"],["💎","gem stone","Objects"],["🔇","muted speaker","Objects"],["🔈","speaker low volume","Objects"],["🔉","speaker medium volume","Objects"],["🔊","speaker high volume","Objects"],["📢","loudspeaker","Objects"],["📣","megaphone","Objects"],["📯","postal horn","Objects"],["🔔","bell","Objects"],["🔕","bell with slash","Objects"],["🎼","musical score","Objects"],["🎵","musical note","Objects"],["🎶","musical notes","Objects"],["🎙️","studio microphone","Objects"],["🎚️","level slider","Objects"],["🎛️","control knobs","Objects"],["🎤","microphone","Objects"],["🎧","headphone","Objects"],["📻","radio","Objects"],["🎷","saxophone","Objects"],["🎺","trumpet","Objects"],["🪊","trombone","Objects"],["🪗","accordion","Objects"],["🎸","guitar","Objects"],["🎹","musical keyboard","Objects"],["🎻","violin","Objects"],["🪕","banjo","Objects"],["🥁","drum","Objects"],["🪘","long drum","Objects"],["🪇","maracas","Objects"],["🪈","flute","Objects"],["🪉","harp","Objects"],["📱","mobile phone","Objects"],["📲","mobile phone with arrow","Objects"],["☎️","telephone","Objects"],["📞","telephone receiver","Objects"],["📟","pager","Objects"],["📠","fax machine","Objects"],["🔋","battery","Objects"],["🪫","low battery","Objects"],["🔌","electric plug","Objects"],["💻","laptop","Objects"],["🖥️","desktop computer","Objects"],["🖨️","printer","Objects"],["⌨️","keyboard","Objects"],["🖱️","computer mouse","Objects"],["🖲️","trackball","Objects"],["💽","computer disk","Objects"],["💾","floppy disk","Objects"],["💿","optical disk","Objects"],["📀","dvd","Objects"],["🧮","abacus","Objects"],["🎥","movie camera","Objects"],["🎞️","film frames","Objects"],["📽️","film projector","Objects"],["🎬","clapper board","Objects"],["📺","television","Objects"],["📷","camera","Objects"],["📸","camera with flash","Objects"],["📹","video camera","Objects"],["📼","videocassette","Objects"],["🔍","magnifying glass tilted left","Objects"],["🔎","magnifying glass tilted right","Objects"],["🕯️","candle","Objects"],["💡","light bulb","Objects"],["🔦","flashlight","Objects"],["🏮","red paper lantern","Objects"],["🪔","diya lamp","Objects"],["📔","notebook with decorative cover","Objects"],["📕","closed book","Objects"],["📖","open book","Objects"],["📗","green book","Objects"],["📘","blue book","Objects"],["📙","orange book","Objects"],["📚","books","Objects"],["📓","notebook","Objects"],["📒","ledger","Objects"],["📃","page with curl","Objects"],["📜","scroll","Objects"],["📄","page facing up","Objects"],["📰","newspaper","Objects"],["🗞️","rolled-up newspaper","Objects"],["📑","bookmark tabs","Objects"],["🔖","bookmark","Objects"],["🏷️","label","Objects"],["🪙","coin","Objects"],["💰","money bag","Objects"],["🪎","treasure chest","Objects"],["💴","yen banknote","Objects"],["💵","dollar banknote","Objects"],["💶","euro banknote","Objects"],["💷","pound banknote","Objects"],["💸","money with wings","Objects"],["💳","credit card","Objects"],["🧾","receipt","Objects"],["💹","chart increasing with yen","Objects"],["✉️","envelope","Objects"],["📧","e-mail","Objects"],["📨","incoming envelope","Objects"],["📩","envelope with arrow","Objects"],["📤","outbox tray","Objects"],["📥","inbox tray","Objects"],["📦","package","Objects"],["📫","closed mailbox with raised flag","Objects"],["📪","closed mailbox with lowered flag","Objects"],["📬","open mailbox with raised flag","Objects"],["📭","open mailbox with lowered flag","Objects"],["📮","postbox","Objects"],["🗳️","ballot box with ballot","Objects"],["✏️","pencil","Objects"],["✒️","black nib","Objects"],["🖋️","fountain pen","Objects"],["🖊️","pen","Objects"],["🖌️","paintbrush","Objects"],["🖍️","crayon","Objects"],["📝","memo","Objects"],["🪌","eraser","Objects"],["💼","briefcase","Objects"],["📁","file folder","Objects"],["📂","open file folder","Objects"],["🗂️","card index dividers","Objects"],["📅","calendar","Objects"],["📆","tear-off calendar","Objects"],["🗒️","spiral notepad","Objects"],["🗓️","spiral calendar","Objects"],["📇","card index","Objects"],["📈","chart increasing","Objects"],["📉","chart decreasing","Objects"],["📊","bar chart","Objects"],["📋","clipboard","Objects"],["📌","pushpin","Objects"],["📍","round pushpin","Objects"],["📎","paperclip","Objects"],["🖇️","linked paperclips","Objects"],["📏","straight ruler","Objects"],["📐","triangular ruler","Objects"],["✂️","scissors","Objects"],["🗃️","card file box","Objects"],["🗄️","file cabinet","Objects"],["🗑️","wastebasket","Objects"],["🔒","locked","Objects"],["🔓","unlocked","Objects"],["🔏","locked with pen","Objects"],["🔐","locked with key","Objects"],["🔑","key","Objects"],["🗝️","old key","Objects"],["🪍","net with handle","Objects"],["🔨","hammer","Objects"],["🪓","axe","Objects"],["⛏️","pick","Objects"],["⚒️","hammer and pick","Objects"],["🛠️","hammer and wrench","Objects"],["🗡️","dagger","Objects"],["⚔️","crossed swords","Objects"],["💣","bomb","Objects"],["🪃","boomerang","Objects"],["🏹","bow and arrow","Objects"],["🛡️","shield","Objects"],["🪚","carpentry saw","Objects"],["🔧","wrench","Objects"],["🪛","screwdriver","Objects"],["🔩","nut and bolt","Objects"],["⚙️","gear","Objects"],["🗜️","clamp","Objects"],["⚖️","balance scale","Objects"],["🦯","white cane","Objects"],["🔗","link","Objects"],["⛓️‍💥","broken chain","Objects"],["⛓️","chains","Objects"],["🪝","hook","Objects"],["🧰","toolbox","Objects"],["🧲","magnet","Objects"],["🪜","ladder","Objects"],["🪏","shovel","Objects"],["⚗️","alembic","Objects"],["🧪","test tube","Objects"],["🧫","petri dish","Objects"],["🧬","dna","Objects"],["🔬","microscope","Objects"],["🔭","telescope","Objects"],["📡","satellite antenna","Objects"],["💉","syringe","Objects"],["🩸","drop of blood","Objects"],["💊","pill","Objects"],["🩹","adhesive bandage","Objects"],["🩼","crutch","Objects"],["🩺","stethoscope","Objects"],["🩻","x-ray","Objects"],["🚪","door","Objects"],["🛗","elevator","Objects"],["🪞","mirror","Objects"],["🪟","window","Objects"],["🛏️","bed","Objects"],["🛋️","couch and lamp","Objects"],["🪑","chair","Objects"],["🚽","toilet","Objects"],["🪠","plunger","Objects"],["🚿","shower","Objects"],["🛁","bathtub","Objects"],["🪤","mouse trap","Objects"],["🪒","razor","Objects"],["🧴","lotion bottle","Objects"],["🧷","safety pin","Objects"],["🧹","broom","Objects"],["🧺","basket","Objects"],["🧻","roll of paper","Objects"],["🪣","bucket","Objects"],["🧼","soap","Objects"],["🫧","bubbles","Objects"],["🪥","toothbrush","Objects"],["🧽","sponge","Objects"],["🧯","fire extinguisher","Objects"],["🛒","shopping cart","Objects"],["🚬","cigarette","Objects"],["⚰️","coffin","Objects"],["🪦","headstone","Objects"],["⚱️","funeral urn","Objects"],["🧿","nazar amulet","Objects"],["🪬","hamsa","Objects"],["🗿","moai","Objects"],["🪧","placard","Objects"],["🪪","identification card","Objects"],["🏧","ATM sign","Symbols"],["🚮","litter in bin sign","Symbols"],["🚰","potable water","Symbols"],["♿","wheelchair symbol","Symbols"],["🚹","men’s room","Symbols"],["🚺","women’s room","Symbols"],["🚻","restroom","Symbols"],["🚼","baby symbol","Symbols"],["🚾","water closet","Symbols"],["🛂","passport control","Symbols"],["🛃","customs","Symbols"],["🛄","baggage claim","Symbols"],["🛅","left luggage","Symbols"],["⚠️","warning","Symbols"],["🚸","children crossing","Symbols"],["⛔","no entry","Symbols"],["🚫","prohibited","Symbols"],["🚳","no bicycles","Symbols"],["🚭","no smoking","Symbols"],["🚯","no littering","Symbols"],["🚱","non-potable water","Symbols"],["🚷","no pedestrians","Symbols"],["📵","no mobile phones","Symbols"],["🔞","no one under eighteen","Symbols"],["☢️","radioactive","Symbols"],["☣️","biohazard","Symbols"],["⬆️","up arrow","Symbols"],["↗️","up-right arrow","Symbols"],["➡️","right arrow","Symbols"],["↘️","down-right arrow","Symbols"],["⬇️","down arrow","Symbols"],["↙️","down-left arrow","Symbols"],["⬅️","left arrow","Symbols"],["↖️","up-left arrow","Symbols"],["↕️","up-down arrow","Symbols"],["↔️","left-right arrow","Symbols"],["↩️","right arrow curving left","Symbols"],["↪️","left arrow curving right","Symbols"],["⤴️","right arrow curving up","Symbols"],["⤵️","right arrow curving down","Symbols"],["🔃","clockwise vertical arrows","Symbols"],["🔄","counterclockwise arrows button","Symbols"],["🔙","BACK arrow","Symbols"],["🔚","END arrow","Symbols"],["🔛","ON! arrow","Symbols"],["🔜","SOON arrow","Symbols"],["🔝","TOP arrow","Symbols"],["🛐","place of worship","Symbols"],["⚛️","atom symbol","Symbols"],["🕉️","om","Symbols"],["✡️","star of David","Symbols"],["☸️","wheel of dharma","Symbols"],["☯️","yin yang","Symbols"],["✝️","latin cross","Symbols"],["☦️","orthodox cross","Symbols"],["☪️","star and crescent","Symbols"],["☮️","peace symbol","Symbols"],["🕎","menorah","Symbols"],["🔯","dotted six-pointed star","Symbols"],["🪯","khanda","Symbols"],["♈","Aries","Symbols"],["♉","Taurus","Symbols"],["♊","Gemini","Symbols"],["♋","Cancer","Symbols"],["♌","Leo","Symbols"],["♍","Virgo","Symbols"],["♎","Libra","Symbols"],["♏","Scorpio","Symbols"],["♐","Sagittarius","Symbols"],["♑","Capricorn","Symbols"],["♒","Aquarius","Symbols"],["♓","Pisces","Symbols"],["⛎","Ophiuchus","Symbols"],["🔀","shuffle tracks button","Symbols"],["🔁","repeat button","Symbols"],["🔂","repeat single button","Symbols"],["▶️","play button","Symbols"],["⏩","fast-forward button","Symbols"],["⏭️","next track button","Symbols"],["⏯️","play or pause button","Symbols"],["◀️","reverse button","Symbols"],["⏪","fast reverse button","Symbols"],["⏮️","last track button","Symbols"],["🔼","upwards button","Symbols"],["⏫","fast up button","Symbols"],["🔽","downwards button","Symbols"],["⏬","fast down button","Symbols"],["⏸️","pause button","Symbols"],["⏹️","stop button","Symbols"],["⏺️","record button","Symbols"],["⏏️","eject button","Symbols"],["🎦","cinema","Symbols"],["🔅","dim button","Symbols"],["🔆","bright button","Symbols"],["📶","antenna bars","Symbols"],["🛜","wireless","Symbols"],["📳","vibration mode","Symbols"],["📴","mobile phone off","Symbols"],["♀️","female sign","Symbols"],["♂️","male sign","Symbols"],["⚧️","transgender symbol","Symbols"],["✖️","multiply","Symbols"],["➕","plus","Symbols"],["➖","minus","Symbols"],["➗","divide","Symbols"],["🟰","heavy equals sign","Symbols"],["♾️","infinity","Symbols"],["‼️","double exclamation mark","Symbols"],["⁉️","exclamation question mark","Symbols"],["❓","red question mark","Symbols"],["❔","white question mark","Symbols"],["❕","white exclamation mark","Symbols"],["❗","red exclamation mark","Symbols"],["〰️","wavy dash","Symbols"],["💱","currency exchange","Symbols"],["💲","heavy dollar sign","Symbols"],["⚕️","medical symbol","Symbols"],["♻️","recycling symbol","Symbols"],["⚜️","fleur-de-lis","Symbols"],["🔱","trident emblem","Symbols"],["📛","name badge","Symbols"],["🔰","Japanese symbol for beginner","Symbols"],["⭕","hollow red circle","Symbols"],["✅","check mark button","Symbols"],["☑️","check box with check","Symbols"],["✔️","check mark","Symbols"],["❌","cross mark","Symbols"],["❎","cross mark button","Symbols"],["➰","curly loop","Symbols"],["➿","double curly loop","Symbols"],["〽️","part alternation mark","Symbols"],["✳️","eight-spoked asterisk","Symbols"],["✴️","eight-pointed star","Symbols"],["❇️","sparkle","Symbols"],["©️","copyright","Symbols"],["®️","registered","Symbols"],["™️","trade mark","Symbols"],["🫟","splatter","Symbols"],["#️⃣","keycap: #","Symbols"],["*️⃣","keycap: *","Symbols"],["0️⃣","keycap: 0","Symbols"],["1️⃣","keycap: 1","Symbols"],["2️⃣","keycap: 2","Symbols"],["3️⃣","keycap: 3","Symbols"],["4️⃣","keycap: 4","Symbols"],["5️⃣","keycap: 5","Symbols"],["6️⃣","keycap: 6","Symbols"],["7️⃣","keycap: 7","Symbols"],["8️⃣","keycap: 8","Symbols"],["9️⃣","keycap: 9","Symbols"],["🔟","keycap: 10","Symbols"],["🔠","input latin uppercase","Symbols"],["🔡","input latin lowercase","Symbols"],["🔢","input numbers","Symbols"],["🔣","input symbols","Symbols"],["🔤","input latin letters","Symbols"],["🅰️","A button (blood type)","Symbols"],["🆎","AB button (blood type)","Symbols"],["🅱️","B button (blood type)","Symbols"],["🆑","CL button","Symbols"],["🆒","COOL button","Symbols"],["🆓","FREE button","Symbols"],["ℹ️","information","Symbols"],["🆔","ID button","Symbols"],["Ⓜ️","circled M","Symbols"],["🆕","NEW button","Symbols"],["🆖","NG button","Symbols"],["🅾️","O button (blood type)","Symbols"],["🆗","OK button","Symbols"],["🅿️","P button","Symbols"],["🆘","SOS button","Symbols"],["🆙","UP! button","Symbols"],["🆚","VS button","Symbols"],["🈁","Japanese “here” button","Symbols"],["🈂️","Japanese “service charge” button","Symbols"],["🈷️","Japanese “monthly amount” button","Symbols"],["🈶","Japanese “not free of charge” button","Symbols"],["🈯","Japanese “reserved” button","Symbols"],["🉐","Japanese “bargain” button","Symbols"],["🈹","Japanese “discount” button","Symbols"],["🈚","Japanese “free of charge” button","Symbols"],["🈲","Japanese “prohibited” button","Symbols"],["🉑","Japanese “acceptable” button","Symbols"],["🈸","Japanese “application” button","Symbols"],["🈴","Japanese “passing grade” button","Symbols"],["🈳","Japanese “vacancy” button","Symbols"],["㊗️","Japanese “congratulations” button","Symbols"],["㊙️","Japanese “secret” button","Symbols"],["🈺","Japanese “open for business” button","Symbols"],["🈵","Japanese “no vacancy” button","Symbols"],["🔴","red circle","Symbols"],["🟠","orange circle","Symbols"],["🟡","yellow circle","Symbols"],["🟢","green circle","Symbols"],["🔵","blue circle","Symbols"],["🟣","purple circle","Symbols"],["🟤","brown circle","Symbols"],["⚫","black circle","Symbols"],["⚪","white circle","Symbols"],["🟥","red square","Symbols"],["🟧","orange square","Symbols"],["🟨","yellow square","Symbols"],["🟩","green square","Symbols"],["🟦","blue square","Symbols"],["🟪","purple square","Symbols"],["🟫","brown square","Symbols"],["⬛","black large square","Symbols"],["⬜","white large square","Symbols"],["◼️","black medium square","Symbols"],["◻️","white medium square","Symbols"],["◾","black medium-small square","Symbols"],["◽","white medium-small square","Symbols"],["▪️","black small square","Symbols"],["▫️","white small square","Symbols"],["🔶","large orange diamond","Symbols"],["🔷","large blue diamond","Symbols"],["🔸","small orange diamond","Symbols"],["🔹","small blue diamond","Symbols"],["🔺","red triangle pointed up","Symbols"],["🔻","red triangle pointed down","Symbols"],["💠","diamond with a dot","Symbols"],["🔘","radio button","Symbols"],["🔳","white square button","Symbols"],["🔲","black square button","Symbols"],["🏁","chequered flag","Flags"],["🚩","triangular flag","Flags"],["🎌","crossed flags","Flags"],["🏴","black flag","Flags"],["🏳️","white flag","Flags"],["🏳️‍🌈","rainbow flag","Flags"],["🏳️‍⚧️","transgender flag","Flags"],["🏴‍☠️","pirate flag","Flags"],["🇦🇨","flag: Ascension Island","Flags"],["🇦🇩","flag: Andorra","Flags"],["🇦🇪","flag: United Arab Emirates","Flags"],["🇦🇫","flag: Afghanistan","Flags"],["🇦🇬","flag: Antigua & Barbuda","Flags"],["🇦🇮","flag: Anguilla","Flags"],["🇦🇱","flag: Albania","Flags"],["🇦🇲","flag: Armenia","Flags"],["🇦🇴","flag: Angola","Flags"],["🇦🇶","flag: Antarctica","Flags"],["🇦🇷","flag: Argentina","Flags"],["🇦🇸","flag: American Samoa","Flags"],["🇦🇹","flag: Austria","Flags"],["🇦🇺","flag: Australia","Flags"],["🇦🇼","flag: Aruba","Flags"],["🇦🇽","flag: Åland Islands","Flags"],["🇦🇿","flag: Azerbaijan","Flags"],["🇧🇦","flag: Bosnia & Herzegovina","Flags"],["🇧🇧","flag: Barbados","Flags"],["🇧🇩","flag: Bangladesh","Flags"],["🇧🇪","flag: Belgium","Flags"],["🇧🇫","flag: Burkina Faso","Flags"],["🇧🇬","flag: Bulgaria","Flags"],["🇧🇭","flag: Bahrain","Flags"],["🇧🇮","flag: Burundi","Flags"],["🇧🇯","flag: Benin","Flags"],["🇧🇱","flag: St. Barthélemy","Flags"],["🇧🇲","flag: Bermuda","Flags"],["🇧🇳","flag: Brunei","Flags"],["🇧🇴","flag: Bolivia","Flags"],["🇧🇶","flag: Caribbean Netherlands","Flags"],["🇧🇷","flag: Brazil","Flags"],["🇧🇸","flag: Bahamas","Flags"],["🇧🇹","flag: Bhutan","Flags"],["🇧🇻","flag: Bouvet Island","Flags"],["🇧🇼","flag: Botswana","Flags"],["🇧🇾","flag: Belarus","Flags"],["🇧🇿","flag: Belize","Flags"],["🇨🇦","flag: Canada","Flags"],["🇨🇨","flag: Cocos (Keeling) Islands","Flags"],["🇨🇩","flag: Congo - Kinshasa","Flags"],["🇨🇫","flag: Central African Republic","Flags"],["🇨🇬","flag: Congo - Brazzaville","Flags"],["🇨🇭","flag: Switzerland","Flags"],["🇨🇮","flag: Côte d’Ivoire","Flags"],["🇨🇰","flag: Cook Islands","Flags"],["🇨🇱","flag: Chile","Flags"],["🇨🇲","flag: Cameroon","Flags"],["🇨🇳","flag: China","Flags"],["🇨🇴","flag: Colombia","Flags"],["🇨🇵","flag: Clipperton Island","Flags"],["🇨🇶","flag: Sark","Flags"],["🇨🇷","flag: Costa Rica","Flags"],["🇨🇺","flag: Cuba","Flags"],["🇨🇻","flag: Cape Verde","Flags"],["🇨🇼","flag: Curaçao","Flags"],["🇨🇽","flag: Christmas Island","Flags"],["🇨🇾","flag: Cyprus","Flags"],["🇨🇿","flag: Czechia","Flags"],["🇩🇪","flag: Germany","Flags"],["🇩🇬","flag: Diego Garcia","Flags"],["🇩🇯","flag: Djibouti","Flags"],["🇩🇰","flag: Denmark","Flags"],["🇩🇲","flag: Dominica","Flags"],["🇩🇴","flag: Dominican Republic","Flags"],["🇩🇿","flag: Algeria","Flags"],["🇪🇦","flag: Ceuta & Melilla","Flags"],["🇪🇨","flag: Ecuador","Flags"],["🇪🇪","flag: Estonia","Flags"],["🇪🇬","flag: Egypt","Flags"],["🇪🇭","flag: Western Sahara","Flags"],["🇪🇷","flag: Eritrea","Flags"],["🇪🇸","flag: Spain","Flags"],["🇪🇹","flag: Ethiopia","Flags"],["🇪🇺","flag: European Union","Flags"],["🇫🇮","flag: Finland","Flags"],["🇫🇯","flag: Fiji","Flags"],["🇫🇰","flag: Falkland Islands","Flags"],["🇫🇲","flag: Micronesia","Flags"],["🇫🇴","flag: Faroe Islands","Flags"],["🇫🇷","flag: France","Flags"],["🇬🇦","flag: Gabon","Flags"],["🇬🇧","flag: United Kingdom","Flags"],["🇬🇩","flag: Grenada","Flags"],["🇬🇪","flag: Georgia","Flags"],["🇬🇫","flag: French Guiana","Flags"],["🇬🇬","flag: Guernsey","Flags"],["🇬🇭","flag: Ghana","Flags"],["🇬🇮","flag: Gibraltar","Flags"],["🇬🇱","flag: Greenland","Flags"],["🇬🇲","flag: Gambia","Flags"],["🇬🇳","flag: Guinea","Flags"],["🇬🇵","flag: Guadeloupe","Flags"],["🇬🇶","flag: Equatorial Guinea","Flags"],["🇬🇷","flag: Greece","Flags"],["🇬🇸","flag: South Georgia & South Sandwich Islands","Flags"],["🇬🇹","flag: Guatemala","Flags"],["🇬🇺","flag: Guam","Flags"],["🇬🇼","flag: Guinea-Bissau","Flags"],["🇬🇾","flag: Guyana","Flags"],["🇭🇰","flag: Hong Kong SAR China","Flags"],["🇭🇲","flag: Heard Island & McDonald Islands","Flags"],["🇭🇳","flag: Honduras","Flags"],["🇭🇷","flag: Croatia","Flags"],["🇭🇹","flag: Haiti","Flags"],["🇭🇺","flag: Hungary","Flags"],["🇮🇨","flag: Canary Islands","Flags"],["🇮🇩","flag: Indonesia","Flags"],["🇮🇪","flag: Ireland","Flags"],["🇮🇱","flag: Israel","Flags"],["🇮🇲","flag: Isle of Man","Flags"],["🇮🇳","flag: India","Flags"],["🇮🇴","flag: British Indian Ocean Territory","Flags"],["🇮🇶","flag: Iraq","Flags"],["🇮🇷","flag: Iran","Flags"],["🇮🇸","flag: Iceland","Flags"],["🇮🇹","flag: Italy","Flags"],["🇯🇪","flag: Jersey","Flags"],["🇯🇲","flag: Jamaica","Flags"],["🇯🇴","flag: Jordan","Flags"],["🇯🇵","flag: Japan","Flags"],["🇰🇪","flag: Kenya","Flags"],["🇰🇬","flag: Kyrgyzstan","Flags"],["🇰🇭","flag: Cambodia","Flags"],["🇰🇮","flag: Kiribati","Flags"],["🇰🇲","flag: Comoros","Flags"],["🇰🇳","flag: St. Kitts & Nevis","Flags"],["🇰🇵","flag: North Korea","Flags"],["🇰🇷","flag: South Korea","Flags"],["🇰🇼","flag: Kuwait","Flags"],["🇰🇾","flag: Cayman Islands","Flags"],["🇰🇿","flag: Kazakhstan","Flags"],["🇱🇦","flag: Laos","Flags"],["🇱🇧","flag: Lebanon","Flags"],["🇱🇨","flag: St. Lucia","Flags"],["🇱🇮","flag: Liechtenstein","Flags"],["🇱🇰","flag: Sri Lanka","Flags"],["🇱🇷","flag: Liberia","Flags"],["🇱🇸","flag: Lesotho","Flags"],["🇱🇹","flag: Lithuania","Flags"],["🇱🇺","flag: Luxembourg","Flags"],["🇱🇻","flag: Latvia","Flags"],["🇱🇾","flag: Libya","Flags"],["🇲🇦","flag: Morocco","Flags"],["🇲🇨","flag: Monaco","Flags"],["🇲🇩","flag: Moldova","Flags"],["🇲🇪","flag: Montenegro","Flags"],["🇲🇫","flag: St. Martin","Flags"],["🇲🇬","flag: Madagascar","Flags"],["🇲🇭","flag: Marshall Islands","Flags"],["🇲🇰","flag: North Macedonia","Flags"],["🇲🇱","flag: Mali","Flags"],["🇲🇲","flag: Myanmar (Burma)","Flags"],["🇲🇳","flag: Mongolia","Flags"],["🇲🇴","flag: Macao SAR China","Flags"],["🇲🇵","flag: Northern Mariana Islands","Flags"],["🇲🇶","flag: Martinique","Flags"],["🇲🇷","flag: Mauritania","Flags"],["🇲🇸","flag: Montserrat","Flags"],["🇲🇹","flag: Malta","Flags"],["🇲🇺","flag: Mauritius","Flags"],["🇲🇻","flag: Maldives","Flags"],["🇲🇼","flag: Malawi","Flags"],["🇲🇽","flag: Mexico","Flags"],["🇲🇾","flag: Malaysia","Flags"],["🇲🇿","flag: Mozambique","Flags"],["🇳🇦","flag: Namibia","Flags"],["🇳🇨","flag: New Caledonia","Flags"],["🇳🇪","flag: Niger","Flags"],["🇳🇫","flag: Norfolk Island","Flags"],["🇳🇬","flag: Nigeria","Flags"],["🇳🇮","flag: Nicaragua","Flags"],["🇳🇱","flag: Netherlands","Flags"],["🇳🇴","flag: Norway","Flags"],["🇳🇵","flag: Nepal","Flags"],["🇳🇷","flag: Nauru","Flags"],["🇳🇺","flag: Niue","Flags"],["🇳🇿","flag: New Zealand","Flags"],["🇴🇲","flag: Oman","Flags"],["🇵🇦","flag: Panama","Flags"],["🇵🇪","flag: Peru","Flags"],["🇵🇫","flag: French Polynesia","Flags"],["🇵🇬","flag: Papua New Guinea","Flags"],["🇵🇭","flag: Philippines","Flags"],["🇵🇰","flag: Pakistan","Flags"],["🇵🇱","flag: Poland","Flags"],["🇵🇲","flag: St. Pierre & Miquelon","Flags"],["🇵🇳","flag: Pitcairn Islands","Flags"],["🇵🇷","flag: Puerto Rico","Flags"],["🇵🇸","flag: Palestinian Territories","Flags"],["🇵🇹","flag: Portugal","Flags"],["🇵🇼","flag: Palau","Flags"],["🇵🇾","flag: Paraguay","Flags"],["🇶🇦","flag: Qatar","Flags"],["🇷🇪","flag: Réunion","Flags"],["🇷🇴","flag: Romania","Flags"],["🇷🇸","flag: Serbia","Flags"],["🇷🇺","flag: Russia","Flags"],["🇷🇼","flag: Rwanda","Flags"],["🇸🇦","flag: Saudi Arabia","Flags"],["🇸🇧","flag: Solomon Islands","Flags"],["🇸🇨","flag: Seychelles","Flags"],["🇸🇩","flag: Sudan","Flags"],["🇸🇪","flag: Sweden","Flags"],["🇸🇬","flag: Singapore","Flags"],["🇸🇭","flag: St. Helena, Ascension & Tristan da Cunha","Flags"],["🇸🇮","flag: Slovenia","Flags"],["🇸🇯","flag: Svalbard & Jan Mayen","Flags"],["🇸🇰","flag: Slovakia","Flags"],["🇸🇱","flag: Sierra Leone","Flags"],["🇸🇲","flag: San Marino","Flags"],["🇸🇳","flag: Senegal","Flags"],["🇸🇴","flag: Somalia","Flags"],["🇸🇷","flag: Suriname","Flags"],["🇸🇸","flag: South Sudan","Flags"],["🇸🇹","flag: São Tomé & Príncipe","Flags"],["🇸🇻","flag: El Salvador","Flags"],["🇸🇽","flag: Sint Maarten","Flags"],["🇸🇾","flag: Syria","Flags"],["🇸🇿","flag: Eswatini","Flags"],["🇹🇦","flag: Tristan da Cunha","Flags"],["🇹🇨","flag: Turks & Caicos Islands","Flags"],["🇹🇩","flag: Chad","Flags"],["🇹🇫","flag: French Southern and Antarctic Lands","Flags"],["🇹🇬","flag: Togo","Flags"],["🇹🇭","flag: Thailand","Flags"],["🇹🇯","flag: Tajikistan","Flags"],["🇹🇰","flag: Tokelau","Flags"],["🇹🇱","flag: Timor-Leste","Flags"],["🇹🇲","flag: Turkmenistan","Flags"],["🇹🇳","flag: Tunisia","Flags"],["🇹🇴","flag: Tonga","Flags"],["🇹🇷","flag: Türkiye","Flags"],["🇹🇹","flag: Trinidad & Tobago","Flags"],["🇹🇻","flag: Tuvalu","Flags"],["🇹🇼","flag: Taiwan","Flags"],["🇹🇿","flag: Tanzania","Flags"],["🇺🇦","flag: Ukraine","Flags"],["🇺🇬","flag: Uganda","Flags"],["🇺🇲","flag: U.S. Outlying Islands","Flags"],["🇺🇳","flag: United Nations","Flags"],["🇺🇸","flag: United States","Flags"],["🇺🇾","flag: Uruguay","Flags"],["🇺🇿","flag: Uzbekistan","Flags"],["🇻🇦","flag: Vatican City","Flags"],["🇻🇨","flag: St. Vincent & Grenadines","Flags"],["🇻🇪","flag: Venezuela","Flags"],["🇻🇬","flag: British Virgin Islands","Flags"],["🇻🇮","flag: U.S. Virgin Islands","Flags"],["🇻🇳","flag: Vietnam","Flags"],["🇻🇺","flag: Vanuatu","Flags"],["🇼🇫","flag: Wallis & Futuna","Flags"],["🇼🇸","flag: Samoa","Flags"],["🇽🇰","flag: Kosovo","Flags"],["🇾🇪","flag: Yemen","Flags"],["🇾🇹","flag: Mayotte","Flags"],["🇿🇦","flag: South Africa","Flags"],["🇿🇲","flag: Zambia","Flags"],["🇿🇼","flag: Zimbabwe","Flags"],["🏴󠁧󠁢󠁥󠁮󠁧󠁿","flag: England","Flags"],["🏴󠁧󠁢󠁳󠁣󠁴󠁿","flag: Scotland","Flags"],["🏴󠁧󠁢󠁷󠁬󠁳󠁿","flag: Wales","Flags"]];
const emojiSet=new Set(emojiList.map(row=>row[0]));
const reactions=['😀','😂','🤣','😍','😎','😭','😅','🥳','🤔','😮','👀','💀','❤️','🔥','👏','👍','👎','🙏','💯','✅','🎉','🚀','🚗','🏎️','🌴','🎮','🔧','💜','⭐','😆'];
const groups = {
  'VI-Engine':['download','devblog','report-bug','can-you-run-it','support-us'],
  Supporter:['discussion'], 'VIceLink':['welcome','rules'],
  Community:['general','community-share','screenshot','music'],
  International:['fr-french','us-english','ro-romania'],
  Resources:['servers','mods'], 'Story Mode':['story-mods','discussion-spoil'],
  Voice:['voice-1','voice-2','voice-3','voice-4','voice-5'],
  Archives:['build','dedicated-server-build'], Developer:['team','disboard-bump','private']
};
const channels=Object.values(groups).flat();
const caps={'voice-1':8,'voice-2':8,'voice-3':8,'voice-4':5,'voice-5':2,private:8};
const locked=['download','devblog','support-us','welcome','rules',...groups.Archives];
const rolesBase=[
  {id:'moderator',name:'Moderator',moderate:true},{id:'admin',name:'Admin',moderate:true},{id:'developer',name:'Developer',moderate:true},
  {id:'supporter',name:'Supporter',moderate:false},{id:'member',name:'Member',moderate:false}
];
function defaults(){
  return {roles:rolesBase,rooms:channels.map(id=>{
    const category=Object.keys(groups).find(k=>groups[k].includes(id));
    const read=category==='Developer'?['developer']:id==='discussion'?['supporter','developer']:['*'];
    return {id,name:id.startsWith('voice-')?'Voice #'+id.at(-1):id==='story-mods'?'mods':id,
      category,cap:caps[id]||0,read,write:locked.includes(id)?['developer']:['*']};
  })};
}
let config;
function settings(){
  if(!config)config=JSON.parse(sql("SELECT data FROM config WHERE id='settings'").get()?.data||'null')||defaults();
  if(!config.roles.some(r=>r.id==='moderator'))config.roles.push(rolesBase.find(r=>r.id==='moderator'));
  // The members' clips: a room of threads whose first message is a film. The page shows it as a tab of its own.
  if(!config.rooms.some(r=>r.id==='clips'))config.rooms.push({id:'clips',name:'clips',category:'Community',cap:0,read:['*'],write:['*']});
  return config;
}
const can=(user,list)=>user?.role==='admin'||list.includes('*')||!!user&&list.includes(user.role);
// A channel of a community carries the number of its community in .club; the others are those of the panel.
// A call between two friends (29/12/2026, the user): a voice room made of their two numbers, for them alone, while they are friends.
const callRoomId=/^dm-([1-9]\d{0,11})-([1-9]\d{0,11})$/;
const callRoom=id=>{const m=callRoomId.exec(id),two=m&&[Number(m[1]),Number(m[2])];return two&&two[0]<two[1]?{id,name:'',cap:2,call:two,perms:{},only:[]}:undefined};
// No longer friends, or blocked: the call between them ends.
function endCall(a,b){const id='dm-'+Math.min(a,b)+'-'+Math.max(a,b);for(const p of [...peers.values()])if(p.room===id){peers.delete(p.id);emit(p,'silenced',{})}presence()}
const mayCall=(user,two)=>!!user&&two.includes(user.id)&&!!sql('SELECT 1 FROM friends WHERE a=? AND b=? AND ok=1').get(...two)&&!sql('SELECT 1 FROM dm_blocks WHERE (uid=? AND peer=?) OR (uid=? AND peer=?)').get(two[0],two[1],two[1],two[0]);
const roomFor=id=>{if(typeof id==='string'&&id.startsWith('dm-'))return callRoom(id);const m=clubRoomId.exec(id);return m?clubOf(Number(m[1]))?.rooms.find(r=>r.id===id):settings().rooms.find(r=>r.id===id)};
// The official community "VIceLink" (the channels of the panel) is joined and left like the others. Its rules are open to
// everybody, and a visitor without an account reads its public channels from a direct link.
let homeKept;
const homePeople=()=>homeKept??=new Set(sql('SELECT uid FROM home_members').all().map(r=>r.uid));
const joinsHome=uid=>{const fresh=sql('INSERT OR IGNORE INTO home_members VALUES(?,?)').run(Number(uid),Date.now()).changes;homeKept=undefined;if(fresh)welcomeIn(Number(uid),settings().welcome,settings().rooms,homePeople().size)};
// Somebody comes into a community: a message of welcome with their card, in the channel its owner chose (none: nothing). Written
// by the site only: `welcome` is their number among the members, and no other message can carry one. Once a week for one person.
function welcomeIn(uid,set,rooms,number){
  const room=rooms.find(r=>r.id===set?.room&&!r.cap&&!r.forum);
  if(!room||room.id==='clips'||sql('SELECT 1 FROM posts WHERE room=? AND uid=? AND welcome>0 AND ts>?').get(room.id,uid,Date.now()-604800000))return;
  sql('INSERT INTO posts(room,uid,body,ts,welcome) VALUES(?,?,?,?,?)').run(room.id,uid,lockText(set.text||'',room.id,uid),Date.now(),number);
  setTimeout(()=>{try{publish(room.id,{action:'post'})}catch{}},50);
}
const welcomeSet=(body,rooms)=>{
  const {room=null}=body,text=body.text??'';check(room===null||rooms.some(r=>r.id===room&&!r.cap&&!r.forum&&r.id!=='clips'));
  check(plain(text,300,0)&&!/vi_[\w-]{43}/.test(text));return room?{room,text:text.trim()}:null;
};
// The visitors of the panel ("view") cannot join anything: they see it as before.
const inHome=user=>!user||homePeople().has(user.id)||viewer(user);
const allowed=(user,id)=>{const r=roomFor(id);return !!r&&(r.call?mayCall(user,r.call):r.club?clubOpen(user,r):can(user,r.read)&&(id==='rules'||inHome(user)))};
const forum=id=>['servers','mods','story-mods','clips'].includes(id)||!!roomFor(id)?.forum;
// 99 seats: as many as come. The voices go straight from one person to the others, so a big room depends on their connections.
const seatsOk=cap=>Number.isInteger(cap)&&(cap===0||cap>=2&&cap<=16||cap===99);
const writable=(user,id)=>{const r=roomFor(id);return id!=='rules'&&!!user&&allowed(user,id)&&(r.call?true:r.club?!clubOf(r.club).archived&&(!r.lock||clubCan(user,r.club,'announce'))&&roomMay(user,id,r.cap?'enter':'write'):can(user,r.write))};
// A visitor ("view" in the Team page) reads everything the team reads, except private messages and personal keys,
// and changes nothing: sees() is for reading only, allowed() stays the rule for every action.
const viewer=user=>panelRights(user).includes('view');
const sees=(user,id)=>allowed(user,id)||!!roomFor(id)&&!roomFor(id).club&&!roomFor(id).call&&viewer(user)&&inHome(user);
const staff=user=>!viewer(user)&&!!settings().roles.find(r=>r.id===user?.role)?.moderate;
// Who moderates a channel: the staff of the site, or the staff of the community it belongs to.
const moderates=(user,id)=>{const club=roomFor(id)?.club;return club?clubCan(user,club,'moderate'):staff(user)};
// The order of the channels, categories and voice rooms belongs to the place, and is the same for everybody in it.
// Who may change it: in VIceLink the staff who moderates or manages the channels, in a community its founder and every
// role with "moderate" or "rooms" (homeMove here, "move" in clubWrite). Action "arrange", always one thing at a time.
const homeMover=user=>!!user&&inHome(user)&&!viewer(user)&&(staff(user)||panelRights(user).includes('rooms'));
const firstZones=['Community','International','Resources','Story Mode','VIceLink','VI-Engine'];
// The categories of VIceLink that hold text channels. Those of the kept order that are empty stay in it for the staff.
function homeZones(c=settings()){
  const rank=z=>{const i=firstZones.indexOf(z);return i<0?firstZones.length:i};
  const used=[...new Set(c.rooms.filter(r=>!r.cap).map(zoneOf))].sort((a,b)=>rank(a)-rank(b)),kept=c.zones||[];
  return kept.length?[...kept,...used.filter(z=>!kept.includes(z))]:used;
}
// Puts x in the list before the one asked for, or after the last one that fits, or at the end.
function placeIn(list,x,before,fits){
  const at=before==null?-1:list.findIndex(o=>before===(o.id??o)&&fits(o)),last=list.findLastIndex(fits);
  list.splice(at>=0?at:last>=0?last+1:list.length,0,x);
}
function homeMove(user,{kind,item,group,before}){
  check(homeMover(user),403);limit('arrange'+user.id,90);
  const c=structuredClone(settings()),zones=homeZones(c),zoneKey=k=>{check(typeof k==='string'&&k.startsWith('z:')&&zones.includes(k.slice(2)),404);return k.slice(2)};
  let name;
  if(kind==='zone'){
    name=zoneKey(item);zones.splice(zones.indexOf(name),1);
    placeIn(zones,name,before==null?null:String(before).slice(2),()=>true);
  }else{
    const room=c.rooms.find(r=>r.id===item);check(room&&['room','voice'].includes(kind)&&!!room.cap===(kind==='voice'),404);
    check(allowed(user,room.id),403);name=room.name;c.rooms.splice(c.rooms.indexOf(room),1);
    if(kind==='room'){const zone=zoneKey(group);if(zoneOf(room)!==zone)room.category=zone}
    placeIn(c.rooms,room,before,r=>!!r.cap===!!room.cap&&(!!room.cap||zoneOf(r)===zoneOf(room)));
  }
  c.zones=zones;sql("INSERT OR REPLACE INTO config VALUES('settings',?)").run(JSON.stringify(c));config=c;
  note(user,'Ordre des salons changé',name);
  for(const s of streams)emit(s,'settings',{});
}
function view(user){
  const sections=Object.create(null),voice=Object.create(null),labels=Object.create(null);
  const access=[],readOnly=[],restricted=[];
  for(const r of settings().rooms){
    (sections[['VISocial','VI-Social'].includes(r.category)?'VIceLink':r.category]??=[]).push(r.id);
    if(r.cap)voice[r.id]=r.cap;
    labels[r.id]=r.name;
    if(!r.read.includes('*'))restricted.push(r.id);
    if(sees(user,r.id))access.push(r.id);
    if(!writable(user,r.id))readOnly.push(r.id);
  }
  const mine=clubView(user);
  for(const club of mine)for(const r of club.rooms){
    labels[r.id]=r.name;access.push(r.id);if(r.cap)voice[r.id]=r.cap;
    if(!club.public||r.only)restricted.push(r.id);
    if(!writable(user,r.id))readOnly.push(r.id);
  }
  const mover=homeMover(user),zones=homeZones().filter(z=>mover||sections[z]?.some(id=>!voice[id]));
  return {home:!!user&&inHome(user),homeCard:homeCard(),zones,arrange:mover,clubs:mine,art:artFor(sections,access,mine),groups:sections,caps:voice,labels,access,locked:readOnly,restricted,moderate:staff(user),
    titles:Object.fromEntries(settings().roles.map(r=>[r.id,r.name]))};
}
const themeOk=v=>!!v&&['base','accent','light'].every(k=>/^#[0-9a-f]{6}$/.test(v[k]))&&Number.isInteger(v.dim)&&v.dim>=0&&v.dim<=90&&typeof v.force==='boolean';
function admin(body){
  const c=structuredClone(settings()),{op,id}=body;
  const valid=(s,max)=>typeof s==='string'&&s.trim()&&s.length<=max&&!/[\x00-\x1f<>]/.test(s);
  const validRole=k=>c.roles.some(r=>r.id===k);
  if(op==='assign'){
    check(Number.isSafeInteger(id)&&body.role!=='admin'&&(validRole(body.role)||body.role==='banned'));
    check(sql("UPDATE users SET role=? WHERE id=? AND role!='admin'").run(body.role,id).changes,403);
    if(body.role!=='banned')sql('DELETE FROM ban_marks WHERE uid=?').run(id);
    if(body.role==='banned'){
      sql('DELETE FROM sessions WHERE uid=?').run(id);
      sql('UPDATE hosts SET keyhash=NULL WHERE uid=?').run(id);
      sql('DELETE FROM panel_team WHERE uid=?').run(id);
      sql('DELETE FROM suggestions WHERE uid=?').run(id);
    }else if(body.role!=='member')joinsHome(id);   // who gets a role works in the official community
  }else if(op==='role'){
    check(valid(body.name,28)&&!['admin','banned'].includes(body.name.toLowerCase()));
    check(!c.roles.some(r=>r.id!==id&&r.name.toLowerCase()===body.name.trim().toLowerCase()),409);
    const role=c.roles.find(r=>r.id===id);
    check(!id||role&&!rolesBase.some(r=>r.id===id));
    const item={id:id||'r-'+token().slice(0,12),name:body.name.trim(),moderate:body.moderate===true};
    if(role)Object.assign(role,item);else{check(c.roles.length<40);c.roles.push(item)}
  }else if(op==='dropRole'){
    check(validRole(id)&&!rolesBase.some(r=>r.id===id));
    check(!sql('SELECT id FROM users WHERE role=? LIMIT 1').get(id),409);
    c.roles=c.roles.filter(r=>r.id!==id);
    for(const r of c.rooms)for(const k of ['read','write'])r[k]=r[k].filter(x=>x!==id);
  }else if(op==='room'){
    const {name,category,cap,read,write}=body;
    check(valid(name,36)&&valid(category,28)&&!['__proto__','constructor','prototype'].includes(category.trim()));
    check(seatsOk(cap));
    for(const list of [read,write])check(Array.isArray(list)&&list.length<=41&&list.every(x=>x==='*'||validRole(x)));
    const existing=c.rooms.find(r=>r.id===id);
    check(!id||existing&&!!cap===!!existing.cap);
    check(!c.rooms.some(r=>r.id!==id&&r.name===name.trim()&&r.category===category.trim()),409);
    const item={id:id||'ch-'+token().slice(0,12),category:category.trim(),name:name.trim(),cap,read,write};
    if(existing)Object.assign(existing,item);else{check(c.rooms.length<100);c.rooms.push(item)}
  }else if(op==='homeTheme'){
    const v=body.theme;check(v===null||themeOk(v));
    const pic=body.ground==null?null:imageData(body.ground,2097152),fresh=body.ground!==undefined||v===null;
    if(fresh)sql("INSERT OR REPLACE INTO config VALUES('home-ground',?)").run(pic?JSON.stringify({mime:pic.mime,data:Buffer.from(pic.bytes).toString('base64')}):'');
    c.homeTheme=v?{base:v.base,accent:v.accent,light:v.light,dim:v.dim,force:v.force,ground:fresh?pic?Date.now():0:c.homeTheme?.ground||0}:null;
  }else if(op==='homeCard'){
    // The official community's card, with the same choices as any other (30/12/2026, the user): line, theme, colour, flags.
    const {about,kind,color,flags='',game}=clubFields({role:'admin'},{game:body.game??c.homeCard?.game??'global',name:'x x',about:body.about,kind:body.kind,color:body.color,flags:body.flags,public:true,invites:true},null);
    c.homeCard={game,about,kind,color,flags:flags.length?flags.split(','):[]};
  }else if(op==='homeName'){
    // The name shown for the official community. Empty: its first one.
    check(plain(body.name??'',40,0)&&!(body.name||'').includes('\n')&&(!body.name?.trim()||body.name.trim().length>1));c.homeName=(body.name||'').trim();
  }else if(op==='welcome'){
    c.welcome=welcomeSet(body,c.rooms);
  }else if(op==='zone'){
    // A category takes another name: its channels, its place and its picture follow.
    const {from}=body,to=typeof body.to==='string'?body.to.trim():'';
    check(valid(to,28)&&!['__proto__','constructor','prototype'].includes(to)&&c.rooms.some(r=>zoneOf(r)===from));
    check(!c.rooms.some(r=>zoneOf(r)===to),409);
    c.zones=homeZones(c).map(z=>z===from?to:z);   // it keeps its place
    for(const r of c.rooms)if(zoneOf(r)===from)r.category=to;
    sql('DELETE FROM banners WHERE key=?').run('z:'+to);sql('UPDATE banners SET key=? WHERE key=?').run('z:'+to,'z:'+from);
  }else if(op==='dropRoom'){
    check(id!=='general'&&c.rooms.some(r=>r.id===id));
    c.rooms=c.rooms.filter(r=>r.id!==id);
    sql('DELETE FROM banners WHERE key=?').run(id);
  }else check(false);
  if(c.zones&&['room','dropRoom'].includes(op))c.zones=c.zones.filter(z=>c.rooms.some(r=>!r.cap&&zoneOf(r)===z));
  if(op!=='assign'){
    sql("INSERT OR REPLACE INTO config VALUES('settings',?)").run(JSON.stringify(c));
    config=c;
  }
  for(const s of streams){
    const fresh=session(s.hash);
    if(!fresh){drop(s);continue}
    s.user=fresh;
    if(!writable(fresh,s.room))peers.delete(s.id);
    emit(s,'settings',{});
  }
  presence();
}
// --- Site panel (admin.html) ---------------------------------------------------------------------
// The owner (role admin) controls everything and gives areas to other accounts, one by one.
// Every request checks these rights again here: the page only hides what is not allowed.
const panelAreas=['devblog','site','bench','members','rooms','servers','dev','view'];
// 'dev' opens the Developer page (devsync.mjs) only: alone, it gives no access to this panel.
const opensPanel=user=>panelRights(user).some(a=>a!=='dev');
function panelRights(user){
  if(!user||user.role==='banned')return [];
  if(user.role==='admin')return panelAreas.filter(a=>a!=='view');
  const row=sql('SELECT areas FROM panel_team WHERE uid=?').get(user.id);
  return row?JSON.parse(row.areas).filter(a=>panelAreas.includes(a)):[];
}
const inTeam=id=>!!sql('SELECT 1 FROM panel_team WHERE uid=?').get(id);
function note(user,action,detail=''){
  sql('INSERT INTO panel_log(name,action,detail,ts) VALUES(?,?,?,?)').run(user.name,action,String(detail).slice(0,200),Date.now());
  sql('DELETE FROM panel_log WHERE id<=(SELECT max(id) FROM panel_log)-1000').run();
  trace(user,'team',action,detail);if(user.id)noted.set(user.id,Date.now());
}
// The journal of the owner (29/12/2026): who did what on the site and in VIceLink, kept 30 days. Never what a message says, never the
// private messages nor the friends, never an address: only that something was done, and where.
const noted=new Map();
let traced=0;
export function trace(user,kind,action,detail=''){
  try{
    sql('INSERT INTO events(uid,name,kind,action,detail,ts) VALUES(?,?,?,?,?,?)').run(user?.id||0,user?.name||'',kind,action,String(detail??'').replace(/[\p{C}]+/gu,' ').slice(0,200),Date.now());
    if(traced++%200===0)sql('DELETE FROM events WHERE ts<? OR id<=(SELECT max(id) FROM events)-60000').run(Date.now()-2592000000);
  }catch(e){console.error('journal',e.message)}
}
const clubNamed=id=>{const c=clubOf(Number(id));return !c?'':c.public?c.name:'Communauté privée'};
const roomNamed=id=>{const r=roomFor(id);return !r?'':r.club?clubNamed(r.club):'#'+r.name};
const clubActs={create:'Communauté créée',join:'Communauté rejointe',leave:'Communauté quittée',delete:'Communauté supprimée',edit:'Communauté modifiée',report:'Communauté signalée',addEvent:'Événement créé',dropEvent:'Événement supprimé',addEmoji:'Emoji ajouté',dropEmoji:'Emoji supprimé',theme:'Thème de communauté changé',room:'Salon de communauté enregistré',dropRoom:'Salon de communauté supprimé',setRole:'Rôle de communauté enregistré',dropRole:'Rôle de communauté supprimé',newCode:'Invitation créée',invite:'Invitation créée',role:'Rôle donné dans une communauté',transfer:'Communauté transmise',kick:'Membre exclu d’une communauté',ban:'Membre banni d’une communauté',unban:'Bannissement levé dans une communauté'};
const modActs={send:'Mod envoyé',edit:'Mod modifié',remove:'Mod supprimé',review:'Mod relu'};
// One line for one thing done, from what was asked. Nothing for the small signals (read marks, status, voice signalling).
function traceOf(user,action,body){
  if(noted.get(user.id)>Date.now()-1500){noted.delete(user.id);return}
  const say=(kind,text,detail)=>trace(user,kind,text,detail),own=v=>typeof v==='string'?v.slice(0,80):'';
  switch(action){
    case 'post':return say('messages',body.image?'Message avec image ou vidéo':body.title?'Sujet créé':'Message envoyé',roomNamed(body.room));
    case 'edit':return say('messages','Message modifié',roomNamed(body.room));
    case 'remove':return say('messages','Message supprimé',roomNamed(body.room));
    case 'join':return String(body.room).startsWith('dm-')?undefined:say('messages','Vocal rejoint',roomNamed(body.room));
    case 'share':return body.sharing===true?say('messages',body.music?'Musique partagée':'Écran partagé',''):undefined;
    case 'club':return clubActs[body.op]?say('clubs',clubActs[body.op],body.op==='create'?(body.public?own(body.name):'Communauté privée'):clubNamed(body.id)):undefined;
    case 'mod':return modActs[body.op]?say('mods',modActs[body.op],own(body.name)||(body.id?'#'+Number(body.id):'')):undefined;
    case 'map':return say('site',{add:'Note ajoutée sur la carte',ok:'Note de la carte acceptée',drop:'Note de la carte supprimée',report:'Note de la carte signalée'}[body.op]||'Carte',body.op==='add'?own(body.title):'');
    case 'profile':return say('accounts','Profil modifié',body.name&&body.name!==user.name?'nouveau pseudo : '+own(body.name):body.image!==undefined?'photo':'');
    case 'look':return body.banner!==undefined||body.ground!==undefined?say('accounts','Bannière ou fond changé',''):undefined;
    case 'link':return body.op==='drop'?say('accounts','Compte lié retiré',own(body.service)):undefined;
    case 'password':return say('accounts','Mot de passe changé','');
    case 'devices':return say('accounts','Autres appareils déconnectés','');
    case 'logout':return say('accounts','Déconnexion','');
    case 'bench':return say('game','Benchmark publié','');
    case 'host':return say('game',{save:'Serveur enregistré',rotate:'Clé de serveur créée',revoke:'Clé de serveur retirée',delete:'Serveur supprimé'}[body.op]||'Serveur',own(body.name)||'#'+Number(body.id||0));
    case 'handserver':return say('game',{add:'Serveur ajouté à la main',remove:'Serveur retiré'}[body.op]||'Serveur',own(body.name));
    case 'ticket':return say('game','Connexion à un serveur demandée','');
    case 'suggest':return say('site',body.op==='withdraw'?'Suggestion retirée':'Suggestion envoyée',own(body.title));
    case 'art':return say('site','Image de salon changée','');
  }
}
const journalKinds=['accounts','messages','clubs','mods','game','site','team'];
function journal(user,params){
  check(user.role==='admin',403);
  const kind=params.get('kind')||'',before=Number(params.get('before')||0),q=(params.get('q')||'').slice(0,60);check(!kind||journalKinds.includes(kind));check(Number.isSafeInteger(before)&&before>=0);
  return {rows:sql(`SELECT id,name,kind,action,detail,ts FROM events WHERE (?='' OR kind=?) AND (?=0 OR id<?) AND (?='' OR instr(lower(name||' '||action||' '||detail),lower(?))>0) ORDER BY id DESC LIMIT 100`).all(kind,kind,before,before,q,q),
    today:Object.fromEntries(sql('SELECT kind,count(*) AS n FROM events WHERE ts>? GROUP BY kind').all(Date.now()-86400000).map(r=>[r.kind,r.n]))};
}
// The accounts of other sites (links.mjs). The keys of the Discord application come from the panel, and are never shown again.
let linkKept;
const links=()=>linkKept??=linkShelf({sql,check,limit,discordKeys:()=>JSON.parse(sql("SELECT data FROM config WHERE id='link-discord'").get()?.data||'null'),
  told:(uid,service)=>{const u=sql('SELECT id,name FROM users WHERE id=?').get(uid);if(service)trace(u,'accounts','Compte lié',service);for(const s of streams)if(s.user.id===uid)emit(s,'linked',{})}});
const siteLanguages=['fr','en','ru','it','es','de'];
const siteTabs=['servers','project','download','wiki','bench'];
const blankSite=()=>({maintenance:{on:false,text:''},legal:{},announce:null,snow:{mode:'auto',from:'12-01',to:'01-01'},hidden:[],texts:{},links:{},bench:{runs:[],hidden:[]}});
const siteData=()=>({...blankSite(),...JSON.parse(sql("SELECT data FROM config WHERE id='site'").get()?.data||'{}')});
const saveSite=data=>sql("INSERT OR REPLACE INTO config VALUES('site',?)").run(JSON.stringify(data));
const secretLine=/vi_[\w-]{43}/;
const plain=(s,max,min=0)=>typeof s==='string'&&s.trim().length>=min&&s.length<=max&&!/[\x00-\x09\x0b-\x1f\x7f]/.test(s)&&!secretLine.test(s);
const sixTexts=(list,max)=>Array.isArray(list)&&list.length===6&&list.every(s=>plain(s,max));
function safeLink(value,max=300){
  if(typeof value!=='string'||!value||value.length>max||/[\s\\<>"]/.test(value))return false;
  if(/^(#|\/(?!\/))/.test(value))return true;
  try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}
}
function blogRows(){
  return sql(`SELECT d.id,d.origin,d.date,d.state,d.title,d.body AS text,d.i18n,d.hidden,d.ts,u.name AS author
    FROM devblog d LEFT JOIN users u ON u.id=d.author ORDER BY d.id DESC`).all().map(r=>({...r,i18n:JSON.parse(r.i18n||'{}')}));
}
// "theme" stays in the answers for pages still open: the second look of the site is gone.
function publicSite(user){
  const rows=blogRows(),site=siteData();
  if(!site.announce?.on)site.announce=null;
  return {...site,maintenance:site.maintenance.on?{text:site.maintenance.text}:null,theme:false,blog:{entries:rows.filter(r=>!r.hidden),hidden:rows.filter(r=>r.hidden).map(r=>r.origin)},
    user:user?{name:user.name,pass:passes(user),panel:opensPanel(user),dev:panelRights(user).some(a=>a==='dev'||a==='view')}:null};
}
// During maintenance the pages are only served to the owner and to people with a right in the panel, visitors included.
const passes=user=>panelRights(user).length>0;
export const closedFor=req=>siteData().maintenance.on&&!passes(siteUser(req));
// For devsync.mjs: the signed-in account of a request, and an account while it has the Developer right.
export function siteUser(req){
  const local=/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host||''),name=(local?'visocial':'__Host-vimpVISocial')+'=';
  return session(digest(req.headers.cookie?.split(/;\s*/).find(x=>x.startsWith(name))?.slice(name.length)||''))||null;
}
// For the owner's backups (devsync.mjs). Every open connection of the page is closed when the database is replaced.
export const accountsDatabase=()=>db();
// Servers put in by hand (29/12/2026, the user), beside those of the directory: the team's show at once, a member's once the team has said yes.
// `app`: the program they need, empty for VIMP. `link`: the page of that program, from the team only. Never opened by us but for how many play,
// asked to the server itself on its public address (dynamic.json, as many server programs give it).
const publicIp=ip=>/^(?:\d{1,3}\.){3}\d{1,3}$/.test(ip)&&ip.split('.').every(n=>Number(n)<256&&String(Number(n))===n)&&!/^(?:0|10|127|169\.254|192\.168|192\.0\.[02]|198\.1[89]|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])|172\.(?:1[6-9]|2\d|3[01])|22[4-9]|2[3-5]\d)\./.test(ip);
const handSeen=new Map();
async function handPlayers(address){
  const kept=handSeen.get(address);if(kept?.until>Date.now())return kept.value;
  const value=(async()=>{
    const r=await fetch('http://'+address+'/dynamic.json',{redirect:'error',signal:AbortSignal.timeout(1500)});if(!r.ok)return null;
    let text='';const read=new TextDecoder();for await(const part of r.body){text+=read.decode(part,{stream:true});if(text.length>65536)return null}
    const d=JSON.parse(text),n=Number(d.clients),most=Number(d.sv_maxclients??d.maxclients);
    return Number.isInteger(n)&&n>=0&&n<=10000?{players:n,maxPlayers:Number.isInteger(most)&&most>0&&most<=10000?most:null}:null;
  })().catch(()=>null);
  if(handSeen.size>300)handSeen.clear();handSeen.set(address,{value,until:Date.now()+60000});return value;
}
// Native servers are listed only by the authenticated master. Keep old submissions intact.
function nativeHand({game,app}){
  return (game||'gta6')==='gta6' && /^(?:vice[\s-]*link|vi[\s-]*engine)?$/i.test((app||'').trim());
}
async function handList(user){
  const boss=!!user&&staff(user),rows=sql('SELECT h.*,u.name AS by FROM hand_servers h JOIN users u ON u.id=h.uid ORDER BY h.ok,h.ts DESC').all().filter(r=>!nativeHand(r)&&(r.ok||boss||r.uid===user?.id)).slice(0,200);
  return Promise.all(rows.map(async r=>({id:r.id,name:r.name,address:r.address,game:r.game,app:r.app,description:r.about,link:r.link,ok:!!r.ok,by:r.by,mine:boss||r.uid===user?.id,...r.ok&&r.game==='gta6'?await handPlayers(r.address):null})));
}
const directoryGames=new Set(['gta6','minecraft','rust','valheim','terraria','cs2','gmod','palworld','ark','zomboid']);
for(const at of ['./vl-catalog.js','./www/vl-catalog.js','../site/vl-catalog.js']){
  try{
    const rows=JSON.parse(readFileSync(new URL(at,import.meta.url),'utf8').split('globalThis.vlCatalogue=')[1].split(/;\r?\nglobalThis\.vlGog=/)[0]);
    for(const [id] of rows)directoryGames.add(id);
    break
  }catch(e){if(e.code!=='ENOENT')throw e}
}
function handWrite(user,body){
  const boss=staff(user),row=body.id===undefined?null:sql('SELECT * FROM hand_servers WHERE id=?').get(Number(body.id)||0);
  if(body.op==='add'){
    const line=(v,max,min)=>{check(plain(v??'',max,min)&&!(v??'').includes('\n'));return (v??'').trim()},[ip,port,...rest]=String(body.address).split(':');
    check(publicIp(ip)&&/^\d{1,5}$/.test(port||'')&&Number(port)>0&&Number(port)<65536&&String(Number(port))===port&&!rest.length);
    const game=body.game??'gta6';check(directoryGames.has(game));const name=line(body.name,60,3),app=game==='gta6'?line(body.app,40,0):game,about=line(body.about,200,0),link=boss?line(body.link,200,0):'';check(!link||safeLink(link,200)&&/^https:/.test(link));
    check(!nativeHand({game,app}));
    check(!sql('SELECT 1 FROM hand_servers WHERE address=?').get(ip+':'+port),409);
    check(boss||sql('SELECT game,app FROM hand_servers WHERE uid=?').all(user.id).filter(r=>!nativeHand(r)).length<3,409);limit('handserver'+user.id,10,3600000);
    sql('INSERT INTO hand_servers(uid,name,address,app,about,link,ok,ts,game) VALUES(?,?,?,?,?,?,?,?,?)').run(user.id,name,ip+':'+port,app,about,link,Number(boss),Date.now(),game);
    if(!boss)note(user,'Serveur proposé',name+' · '+ip+':'+port);return {ok:boss};
  }
  check(row,404);
  if(body.op==='accept'){check(boss,403);check(!nativeHand(row));sql('UPDATE hand_servers SET ok=1 WHERE id=?').run(row.id);note(user,'Serveur accepté',row.name);return {}}
  check(body.op==='remove'&&(boss||row.uid===user.id),403);sql('DELETE FROM hand_servers WHERE id=?').run(row.id);if(row.uid!==user.id)note(user,'Serveur retiré',row.name);return {};
}
// The servers of the VIMP team, told apart from the players' own by their address, never by their name. The first time, the ones there now.
export function ownServers(rows){
  const d=siteData();
  if(!Array.isArray(d.ownServers)){const first=rows.filter(r=>/^VIMP Officiel/.test(r.name)).map(r=>r.address);if(!first.length)return new Set();d.ownServers=first;saveSite(d)}
  return new Set(d.ownServers);
}
export const siteLinks={get:key=>siteData().links[key],set(key,value){const d=siteData();if(value===null)delete d.links[key];else d.links[key]=value;saveSite(d)}};
export async function ownerPassword(id,password){
  check(typeof password==='string'&&password.length<=128,401);limit('restore'+id,10);
  const row=sql("SELECT salt,pw FROM users WHERE id=? AND role='admin'").get(id);
  check(row,403);check(busy<2,429);busy++;
  try{return timingSafeEqual(row.pw,await passwordHash(password,row.salt))}finally{busy--}
}
// Erases an account for good. The row stays, empty: its number is never given to somebody else, and a first message
// that others answered keeps its place without its text. Also used on a restored backup (devsync.mjs).
export function eraseAccount(conn,id){
  const run=(q,...a)=>conn.prepare(q).run(...a);
  leaveAllClubs(conn,id);
  run("UPDATE posts SET body='',title='Message supprimé',everyone=0 WHERE uid=? AND EXISTS(SELECT 1 FROM posts r WHERE r.topic=posts.id AND r.uid<>?)",id,id);
  run("DELETE FROM media WHERE post IN (SELECT id FROM posts WHERE uid=?)",id);
  run("DELETE FROM posts WHERE uid=? AND NOT EXISTS(SELECT 1 FROM posts r WHERE r.topic=posts.id AND r.uid<>?)",id,id);
  run('DELETE FROM direct_messages WHERE sender=? OR recipient=?',id,id);
  run('DELETE FROM dm_blocks WHERE uid=? OR peer=?',id,id);
  run('DELETE FROM host_identity WHERE id IN (SELECT id FROM hosts WHERE uid=?)',id);
  // A backup from before does not have these tables.
  const has=name=>conn.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?").get(name);
  if(has('dm_keys'))run('DELETE FROM dm_keys WHERE uid=?',id);
  if(has('dm_reactions'))run('DELETE FROM dm_reactions WHERE uid=?',id);
  // The bots of somebody go with them.
  if(has('bots')){for(const b of conn.prepare('SELECT uid FROM bots WHERE owner=?').all(id))if(b.uid!==id)eraseAccount(conn,b.uid);run('DELETE FROM bots WHERE uid=?',id)}
  if(has('friends'))run('DELETE FROM friends WHERE a=? OR b=?',id,id);
  if(has('home_members')){run('DELETE FROM home_members WHERE uid=?',id);homeKept=undefined}
  for(const table of ['sessions','covers','seen','profiles','restrictions','reactions','suggestions','panel_team','play_stats','game_time','game_icons','story_done','play_keys','benches','benches_day','bench_kept','ages','hand_servers','visited','looks','server_plans','hosts'])run(`DELETE FROM ${table} WHERE uid=?`,id);
  for(const table of ['chat_stats','badges_told','map_pins','events','linked'])if(has(table))run(`DELETE FROM ${table} WHERE uid=?`,id);
  run('UPDATE devblog SET author=NULL WHERE author=?',id);
  run("UPDATE users SET name=?,email=?,salt=?,pw=?,role='banned' WHERE id=?",'supprimé-'+id,'erased:'+id,token(),randomBytes(64),id);
}
export function replaceAccounts(swap){
  const conn=db();
  for(const s of [...streams])drop(s);
  conn.exec('PRAGMA wal_checkpoint(TRUNCATE)');conn.close();database=undefined;config=undefined;tops=undefined;shelfKept=undefined;homeKept=undefined;clubs.clear();
  swap();
}
export function devAccount(id){
  const user=sql('SELECT id,name,role FROM users WHERE id=?').get(id);
  if(user&&viewer(user))return {id:user.id,name:user.name,owner:false,view:true};
  return user&&panelRights(user).includes('dev')?{id:user.id,name:user.name,owner:user.role==='admin'}:null;
}
function blockHost(id,blocked){
  check(Number.isSafeInteger(id)&&typeof blocked==='boolean'&&sql('SELECT id FROM hosts WHERE id=?').get(id),400);
  if(blocked){
    sql('INSERT OR IGNORE INTO blocked_hosts VALUES(?)').run(id);
    sql('UPDATE hosts SET keyhash=NULL WHERE id=?').run(id);
    sql('DELETE FROM join_tickets WHERE host=?').run(id);
  }else sql('DELETE FROM blocked_hosts WHERE id=?').run(id);
}
function hostRows(){
  const hosts=sql('SELECT h.id,h.uid,h.name,u.name AS owner,h.seen,h.keyhash IS NOT NULL AS active,b.id IS NOT NULL AS blocked FROM hosts h JOIN users u ON h.uid=u.id LEFT JOIN blocked_hosts b ON h.id=b.id ORDER BY h.id DESC').all();
  const plans=new Map();
  for(const h of hosts){if(!plans.has(h.uid))plans.set(h.uid,serverPlan(h.uid));h.plan=plans.get(h.uid)}
  return hosts;
}
function panelRead(user,params){
  const areas=panelRights(user),owner=user.role==='admin',look=viewer(user),has=a=>look||areas.includes(a);
  check(opensPanel(user),403);
  const out={me:{id:user.id,name:user.name,owner,view:look},areas};
  // For the owner alone: everybody with an account (closed and banned ones left out), and those here now.
  if(owner)out.total={members:sql("SELECT count(*) AS n FROM users WHERE role!='banned'").get().n,online:shown.size};
  if(has('devblog')){
    out.blog=blogRows();
    out.suggestions=sql('SELECT s.id,s.title,s.body AS text,s.ts,u.name AS author FROM suggestions s JOIN users u ON u.id=s.uid ORDER BY s.id').all();
  }
  if(has('site')||has('bench'))out.site=siteData();
  if(has('members')){
    const q=(params.get('q')||'').slice(0,24);
    out.users=sql(`SELECT u.id,u.name,u.role,coalesce(r.chat,0) AS chat,coalesce(r.voice,0) AS voice,EXISTS(SELECT 1 FROM panel_team WHERE uid=u.id) AS team
      FROM users u LEFT JOIN restrictions r ON r.uid=u.id WHERE instr(lower(u.name),lower(?))>0 ORDER BY u.id DESC LIMIT 100`).all(q)
      .map(u=>({...u,staff:u.role==='admin'||staff(u)||!!u.team}));
  }
  if(has('members')||has('rooms'))out.roles=settings().roles;
  if(has('rooms'))out.rooms=settings().rooms.filter(r=>owner||look||can(user,r.read));
  if(has('servers'))out.hosts=hostRows();
  if(owner||look){
    out.team=sql('SELECT p.uid AS id,u.name,u.role,p.areas FROM panel_team p JOIN users u ON u.id=p.uid ORDER BY u.name COLLATE NOCASE').all().map(r=>({...r,areas:JSON.parse(r.areas)}));
    out.log=sql('SELECT name,action,detail,ts FROM panel_log ORDER BY id DESC LIMIT 200').all();
    if(owner)out.discord=!!sql("SELECT 1 FROM config WHERE id='link-discord'").get();
  }
  return out;
}
function panelWrite(user,body){
  const areas=panelRights(user),owner=user.role==='admin',{op}=body;
  const need=area=>check(areas.includes(area),403);
  check(opensPanel(user)&&!viewer(user)&&typeof op==='string',403);
  if(op==='entry'){
    need('devblog');
    const {id,origin,date,state,title,text,i18n={},suggestion}=body;
    check(/^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/20\d\d$/.test(date)&&['ko','test','idea','done','ok','fix'].includes(state));
    check(plain(title,140,1)&&!title.includes('\n')&&plain(text,2000,1));
    check(i18n&&typeof i18n==='object'&&!Array.isArray(i18n));
    const extra={};
    for(const [code,pair] of Object.entries(i18n)){
      check(siteLanguages.includes(code)&&code!=='fr'&&Array.isArray(pair)&&pair.length===2&&plain(pair[0],160)&&plain(pair[1],2400));
      if(pair[0].trim()||pair[1].trim())extra[code]=pair.map(x=>x.trim());
    }
    const values=[date,state,title.trim(),text.trim(),JSON.stringify(extra),Date.now()];
    if(id){
      check(Number.isSafeInteger(id));
      check(sql('UPDATE devblog SET date=?,state=?,title=?,body=?,i18n=?,ts=?,hidden=0 WHERE id=?').run(...values,id).changes,404);
      note(user,'Devblog : modifiée',title);
    }else if(origin!==undefined&&origin!==null){
      check(plain(origin,400,1));
      sql(`INSERT INTO devblog(date,state,title,body,i18n,ts,origin) VALUES(?,?,?,?,?,?,?) ON CONFLICT(origin) DO UPDATE SET
        date=excluded.date,state=excluded.state,title=excluded.title,body=excluded.body,i18n=excluded.i18n,ts=excluded.ts,hidden=0`).run(...values,origin);
      note(user,'Devblog : modifiée',title);
    }else{
      let author=null;
      if(suggestion!==undefined&&suggestion!==null){
        author=sql('DELETE FROM suggestions WHERE id=? RETURNING uid').get(suggestion)?.uid;
        check(author,409);
      }
      sql('INSERT INTO devblog(date,state,title,body,i18n,ts,author) VALUES(?,?,?,?,?,?,?)').run(...values,author);
      note(user,author?'Suggestion acceptée':'Devblog : ajoutée',title);
    }
  }else if(op==='dropEntry'){
    // An entry that comes with the site's files is only hidden: it can be shown again.
    need('devblog');
    const {id,origin}=body;
    if(origin!==undefined&&origin!==null){
      check(plain(origin,400,1));
      sql(`INSERT INTO devblog(date,state,title,body,ts,origin,hidden) VALUES('','ok',?,'',?,?,1) ON CONFLICT(origin) DO UPDATE SET hidden=1,ts=excluded.ts`).run(origin.split('|')[1]||origin,Date.now(),origin);
      note(user,'Devblog : masquée',origin.split('|')[1]||origin);
    }else{
      const row=sql('DELETE FROM devblog WHERE id=? AND origin IS NULL RETURNING title').get(id??0);
      check(row,404);note(user,'Devblog : supprimée',row.title);
    }
  }else if(op==='restoreEntry'){
    need('devblog');
    const row=sql('DELETE FROM devblog WHERE origin=? RETURNING origin').get(String(body.origin));
    check(row,404);note(user,'Devblog : version d’origine rétablie',row.origin.split('|')[1]);
  }else if(op==='refuse'){
    need('devblog');
    const row=sql('DELETE FROM suggestions WHERE id=? RETURNING title').get(Number(body.id)||0);
    check(row,404);note(user,'Suggestion refusée',row.title);
  }else if(op==='announce'){
    need('site');
    const {on,kind,text,link=''}=body;
    check(typeof on==='boolean'&&['info','update','warn'].includes(kind)&&sixTexts(text,300)&&(!on||text[0].trim())&&(link===''||safeLink(link)));
    // Links that leave the site stay with the owner, here as in the Links page.
    const data=siteData();
    check(owner||!/^https:/.test(link)||link===data.announce?.link,403);
    data.announce={on,kind,text:text.map(x=>x.trim()),link,id:Date.now()};
    saveSite(data);note(user,on?'Annonce publiée':'Annonce retirée',text[0]);
  }else if(op==='tabs'){
    need('site');
    check(Array.isArray(body.hidden)&&body.hidden.every(t=>siteTabs.includes(t)));
    saveSite({...siteData(),hidden:[...new Set(body.hidden)]});
    note(user,'Menu modifié',body.hidden.length?'masqué : '+body.hidden.join(', '):'tout affiché');
  }else if(op==='legal'){
    // Everything in here is published on legal.html.
    check(owner,403);
    const legal={status:body.status};
    check(['','person','pro'].includes(body.status));
    for(const k of ['name','address','phone','number','director','host','hostAddress','hostPhone','email']){check(plain(body[k]??'',200));legal[k]=(body[k]??'').trim()}
    check(!legal.email||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(legal.email));
    // An individual who stays anonymous publishes nothing about themselves, even if the fields were filled in before.
    if(body.status!=='pro')for(const k of ['name','address','phone','number','director'])legal[k]='';
    if(body.status)check(legal.host&&legal.hostAddress&&legal.email);
    if(body.status==='pro')check(legal.name&&legal.address&&legal.phone);
    saveSite({...siteData(),legal});note(user,'Mentions légales',body.status||'retirées');
  }else if(op==='maintenance'){
    check(owner,403);
    const {on,text=''}=body;
    check(typeof on==='boolean'&&plain(text,300));
    saveSite({...siteData(),maintenance:{on,text:text.trim()}});note(user,on?'Maintenance activée':'Maintenance terminée',text);
    // Pages already open close too. The voice of players who are talking is cut with them.
    if(on)for(const s of streams)if(!passes(s.user))emit(s,'maintenance',{});
  }else if(op==='snow'){
    need('site');
    // from and to are a month and a day, both included, the same every year. The period may cross New Year.
    const {mode,from,to}=body,real=d=>typeof d==='string'&&/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d)&&new Date('2024-'+d+'T00:00:00Z').toISOString().slice(5,10)===d;
    check(['auto','on','off'].includes(mode)&&real(from)&&real(to));
    saveSite({...siteData(),snow:{mode,from,to}});note(user,'Thème de Noël',mode==='auto'?'automatique, '+from+' au '+to:mode==='on'?'activé':'désactivé');
  }else if(op==='text'){
    need('site');
    const {key,values}=body,data=siteData();
    check(plain(key,4000,1)&&!['__proto__','constructor','prototype'].includes(key));
    if(values===null)delete data.texts[key];
    else{
      check(sixTexts(values,4000)&&values.some(x=>x.trim())&&(owner||!values.some(x=>/[<>]/.test(x))));
      check(Object.keys(data.texts).length<2000||Object.hasOwn(data.texts,key),409);
      data.texts[key]=values;
    }
    saveSite(data);note(user,values===null?'Texte rétabli':'Texte modifié',key);
  }else if(op==='link'){
    check(owner,403);
    const {key,value}=body,data=siteData();
    check(safeLink(key,500)&&(value===null||safeLink(value,500)));
    if(value===null)delete data.links[key];else data.links[key]=value;
    saveSite(data);note(user,value===null?'Lien rétabli':'Lien modifié',value===null?key:key+' → '+value);
  }else if(op==='bench'){
    need('bench');
    const {id,run}=body,data=siteData();
    const int=(n,lo,hi)=>Number.isInteger(n)&&n>=lo&&n<=hi,num=n=>typeof n==='number'&&n>0&&n<=1000;
    check(run&&[run.gpu,run.chip,run.version].every(x=>plain(x,60,1))&&plain(run.settings,300)&&int(run.ram,1,1024)
      &&int(run.width,640,16000)&&int(run.height,360,9000)&&num(run.fps)&&num(run.low)&&run.low<=run.fps
      &&Array.isArray(run.report)&&run.report.length<=30&&run.report.every(x=>plain(x,300)));
    const {gpu,chip,version,settings:setup,ram,width,height,fps,low,report}=run;
    const item={id:id||'b-'+token().slice(0,12),gpu,chip,ram,width,height,version,fps,low,settings:setup,report};
    const at=data.bench.runs.findIndex(x=>x.id===id);
    check(!id||at>=0,404);
    if(id)data.bench.runs[at]=item;else{check(data.bench.runs.length<300,409);data.bench.runs.push(item)}
    saveSite(data);note(user,id?'Mesure modifiée':'Mesure ajoutée',gpu+' · '+fps+' FPS');
  }else if(op==='dropBench'){
    need('bench');
    const {id,key,hidden}=body,data=siteData();
    if(id){
      check(data.bench.runs.some(x=>x.id===id),404);
      data.bench.runs=data.bench.runs.filter(x=>x.id!==id);
    }else{
      check(plain(key,200,1)&&typeof hidden==='boolean');
      data.bench.hidden=data.bench.hidden.filter(x=>x!==key);
      if(hidden){check(data.bench.hidden.length<300);data.bench.hidden.push(key)}
    }
    saveSite(data);note(user,id?'Mesure supprimée':hidden?'Mesure masquée':'Mesure affichée',id||key);
  }else if(op==='room'||op==='dropRoom'){
    need('rooms');
    if(!owner){
      // A helper never opens a channel closed to them, nor locks themselves out of one.
      const current=body.id&&roomFor(body.id);
      check(!body.id||current&&can(user,current.read),403);
      check(op==='dropRoom'||Array.isArray(body.read)&&can(user,body.read),403);
    }
    const name=body.name||roomFor(body.id)?.name;
    admin(body);note(user,op==='room'?'Salon enregistré':'Salon supprimé',name);
  }else if(op==='discordKeys'){
    check(owner,403);
    if(!body.id)sql("DELETE FROM config WHERE id='link-discord'").run();
    else{check(/^\d{15,25}$/.test(body.id)&&/^[\w-]{20,80}$/.test(body.secret||''));sql("INSERT OR REPLACE INTO config VALUES('link-discord',?)").run(JSON.stringify({id:body.id,secret:body.secret}))}
    note(user,body.id?'Connexion Discord réglée':'Connexion Discord retirée');
  }else if(op==='blockHost'){
    need('servers');
    blockHost(body.id,body.blocked);
    note(user,body.blocked?'Serveur bloqué':'Serveur débloqué','#'+body.id+' '+sql('SELECT name FROM hosts WHERE id=?').get(body.id).name);
  }else if(op==='team'){
    check(owner,403);
    const {name,areas:list,moderator}=body;
    check(typeof name==='string'&&Array.isArray(list)&&list.every(a=>panelAreas.includes(a)));
    if(list.includes('view'))list.splice(0,list.length,'view');   // a visitor has no other right
    const target=sql('SELECT id,name,role FROM users WHERE name=?').get(name.trim());
    check(target,404);
    check(!['admin','banned'].includes(target.role),409);
    if(list.length)sql('INSERT OR REPLACE INTO panel_team VALUES(?,?)').run(target.id,JSON.stringify([...new Set(list)]));
    else sql('DELETE FROM panel_team WHERE uid=?').run(target.id);
    if(list.length&&!list.includes('view')&&moderator===true&&target.role!=='moderator')admin({op:'assign',id:target.id,role:'moderator'});
    for(const s of streams)if(s.user.id===target.id)emit(s,'settings',{});
    note(user,list.length?'Équipe : accès réglé':'Équipe : accès retiré',target.name+(list.length?' · '+list.join(', '):''));
  }else check(false);
}

// --- Achievements: those of the VIMP launcher ----------------------------------------------------
// Joins are counted here when a server checks a ticket. Play time and friends come from the launcher,
// which could be modified: a badge gives no right.
// Each has its points, a thousand in all, the same as in the launcher (vimp_client.inc).
const achievementList=[['first','servers',1,10],['explorer','servers',10,50],['globetrotter','servers',25,150],['regular','joins',50,100],
  ['started','minutes',60,20],['veteran','minutes',600,100],['legend','minutes',6000,300],['linked','linked',1,20],
  // The benchmark's (28/12/2026): done once, then a rank each; the best score, from the launcher or published here.
  ['bench','benched',1,20],['rankd','bench',15000,15],['rankc','bench',22500,25],['rankb','bench',30000,40],['ranka','bench',37500,60],['ranks','bench',45000,90],['ranksp','bench',50000,120],
  // Story Mode with VI-Engine (29/12/2026), from the launcher too: the minutes, a mod, a trainer.
  ['solo1','solo',60,20],['solo10','solo',600,60],['solo50','solo',3000,150],['modder','modded',1,20],['cheater','trainer',1,10]];
// VIceLink's own (28/12/2026): what is said and shared here, a thousand too. Counted by this server (chat_stats), so a
// message deleted later stays counted, and the same message twice in a row counts once.
const chatList=[['hello','messages',1,5],['chatty','messages',10,10],['talker','messages',100,30],['novelist','messages',1000,80],['parrot','messages',10000,200],
  ['gif1','gifs',1,10],['gif50','gifs',50,40],['gif500','gifs',500,100],['owl','night',25,40],['sixsix','six',1,30],
  ['giver','given',100,30],['star','received',100,60],['crew','friends',5,20],['popular','friends',25,60],['photo','pictures',25,30],
  ['week','days',7,25],['pillar','days',100,120],['founder','founded',1,20],['neighbour','clubs',5,20],['maker','mods',1,70]];
const parisTime=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const lastSaid=new Map();
function countMessage(s,text,picture,ts){
  const p=Object.fromEntries(parisTime.formatToParts(ts).map(x=>[x.type,x.value])),day=p.year+'-'+p.month+'-'+p.day;
  s.messages++;if(/\[gif:[A-Za-z0-9]{1,60}\]/.test(text))s.gifs++;if(picture)s.pictures++;
  if(+p.hour<5)s.night++;if(+p.hour===6&&+p.minute===6)s.six=1;if(day!==s.day){s.days++;s.day=day}
  return s;
}
const saveChat=(uid,s)=>sql('INSERT OR REPLACE INTO chat_stats VALUES(?,?,?,?,?,?,?,?)').run(uid,s.messages,s.gifs,s.pictures,s.night,s.six,s.days,s.day);
// The first time, the messages already there are counted.
function chatStats(uid){
  const kept=sql('SELECT * FROM chat_stats WHERE uid=?').get(uid);if(kept)return kept;
  const s={messages:0,gifs:0,pictures:0,night:0,six:0,days:0,day:''};
  for(const m of sql('SELECT p.room,p.body,p.ts,EXISTS(SELECT 1 FROM media WHERE post=p.id) AS picture FROM posts p WHERE p.uid=? AND p.welcome=0 ORDER BY p.ts,p.id').all(uid)){
    let text='';try{text=openText(m.body,m.room,uid)||''}catch{}
    countMessage(s,text,m.picture,m.ts);
  }
  saveChat(uid,s);return s;
}
function chatCounts(uid){
  const n=(q,...a)=>sql(q).get(...a).n;
  return {...chatStats(uid),given:n('SELECT count(*) AS n FROM reactions r JOIN posts p ON p.id=r.post WHERE r.uid=? AND p.uid<>?',uid,uid),
    received:n('SELECT count(*) AS n FROM reactions r JOIN posts p ON p.id=r.post WHERE p.uid=? AND r.uid<>?',uid,uid),
    friends:n('SELECT count(*) AS n FROM friends WHERE ok=1 AND (a=? OR b=?)',uid,uid),founded:n('SELECT count(*) AS n FROM clubs WHERE owner=?',uid),
    clubs:n('SELECT count(*) AS n FROM club_members WHERE uid=?',uid),mods:shelf()&&n("SELECT count(*) AS n FROM mods WHERE uid=? AND status='online'",uid)};
}
// What a profile shows, when its owner lets it.
function statsOf(uid){
  const {messages,gifs,pictures,days,given,received,friends,clubs}=chatCounts(uid),told=sql('SELECT servers,minutes FROM play_stats WHERE uid=?').get(uid)||{servers:0,minutes:0};
  return {messages,gifs,pictures,days,given,received,friends,clubs,replies:sql('SELECT count(*) AS n FROM posts WHERE uid=? AND reply IS NOT NULL').get(uid).n,
    servers:Math.max(told.servers,sql('SELECT count(*) AS n FROM visited WHERE uid=?').get(uid).n),minutes:told.minutes,games:gamesOf(uid),story:sql('SELECT count(*) AS n FROM story_done WHERE uid=?').get(uid).n};
}
function chatAchievements(uid,own){
  const have=chatCounts(uid);
  return chatList.map(([id,key,need,points])=>own?{id,points,need,have:Math.min(have[key],need),done:have[key]>=need}:{id,points,done:have[key]>=need});
}
// The achievements an account has and was not told of yet: a badge's id, or the name of one of the story's. Told once.
function newsOfBadges(uid){
  const now=[...achievements(uid,false).filter(a=>a.done).map(a=>a.id),...storyDone(uid).map(a=>a.name)],told=new Set(JSON.parse(sql('SELECT ids FROM badges_told WHERE uid=?').get(uid)?.ids||'[]'));
  const fresh=now.filter(id=>!told.has(id));
  if(fresh.length)sql('INSERT OR REPLACE INTO badges_told VALUES(?,?)').run(uid,JSON.stringify([...told,...fresh]));
  return fresh;
}
// A message just posted: the achievements it unlocks, told to its author.
function said(uid,text,picture,ts){
  const before=chatStats(uid),same=text&&lastSaid.get(uid)===text;
  if(lastSaid.size>5000)lastSaid.clear();
  lastSaid.set(uid,text);if(same)return [];
  const old={...before},now=countMessage({...before},text,picture,ts);saveChat(uid,now);
  const won=chatList.filter(([,key,need])=>key in now&&old[key]<need&&now[key]>=need).map(a=>a[0]);
  if(!won.length)return [];
  scoresKept.delete(uid);return newsOfBadges(uid);
}
// The story's, by the ids the game gives (1 first), as in the engine (achievements.rs): name and points, a thousand in all.
const storyList=[["Just Like Paradise",5],["Paradise Lost",20],["T**s Ass Drug Money",20],["Vice City, Baby!",20],["Top Of The World, Ma",20],["You Gotta Know When to Get Off",50],["Trust",10],["Break the Bank",25],["Family Matters",15],["DWNFALL",15],["Hi-Jacked",25],["Snow Storm",25],["A Long Road",100],["Cunning Stunts",40],["Master of None",20],["The Shootist",40],["Top Fun",15],["Earn Cash, Not Kudos",20],["Baited My Tackle",10],["Stick Fiddler",10],["Road to Rehabilitation",15],["This Was No Boat Accident",15],["The Lone Rider",15],["Strangers & Freaks",30],["Supply & Demand",20],["Spin On This!",15],["Positive Mental Attitude",10],["Fair Game",15],["Don't Touch My Deck",30],["You WAiNKer!",30],["One Last Thing",5],["Hot Together",20],["Retail Therapy",20],["Whip It Good",20],["Gunslinger",10],["Catch Me If You Can",10],["Challenging Tank",10],["Sneakthief",10],["Maximum Withdrawal",40],["A Classic Blitz Play",10],["The Goodtime State",20],["Pest Control",20],["In The Beginning...",5],["Capital Offense",5],["Let's Go Bowling",5],["Personal Best",5],["Actions Speak Louder",5],["Bad Luck, I Guess",5],["The Truth Is Out There",5],["Ten Pin",5],["Dime on the Dollar",20],["Treat Yo Self",15],["Little Boxes",15],["On the Spot",15],["Vice Got a Price!",0]];
function achievements(uid,own){
  const told=sql('SELECT servers,joins,minutes,bench,solo,modded,trainer FROM play_stats WHERE uid=?').get(uid)||{servers:0,joins:0,minutes:0,bench:-1,solo:0,modded:0,trainer:0};
  const bench=Math.max(told.bench??-1,sql('SELECT score FROM benches WHERE uid=?').get(uid)?.score??-1,sql('SELECT 1 FROM benches_day WHERE uid=?').get(uid)?0:-1);
  const seen=sql('SELECT count(*) AS servers,coalesce(sum(joins),0) AS joins FROM visited WHERE uid=?').get(uid);
  const have={...told,servers:Math.max(told.servers,seen.servers),joins:Math.max(told.joins,seen.joins),linked:1,
    // The time VIceLink saw in Story Mode counts too: the profile and the achievements say the same (30/12/2026).
    solo:Math.max(told.solo,Math.floor((sql("SELECT ms FROM game_time WHERE uid=? AND game='solo'").get(uid)?.ms||0)/60000)),benched:bench>=0?1:0,bench:Math.max(0,bench)};
  // Visitors only learn which badges are unlocked, not the numbers behind them.
  // Story Mode's are shown once a launcher that counts them (1.4.5 r2) has spoken.
  const solo=have.solo||have.modded||have.trainer;
  return [...achievementList.filter(([,key])=>solo||!['solo','modded','trainer'].includes(key)).map(([id,key,need,points])=>own?{id,points,need,have:Math.min(have[key],need),done:have[key]>=need}:{id,points,done:have[key]>=need}),...chatAchievements(uid,own)];
}
// The story's achievements an account has, the newest first.
const storyDone=uid=>sql('SELECT id FROM story_done WHERE uid=? ORDER BY ts DESC,id DESC').all(uid).map(({id})=>({name:storyList[id-1][0],points:storyList[id-1][1]}));
// The points of all an account's achievements, beside its name everywhere: worked out again after a minute at most.
const scoresKept=new Map();
function scoreOf(uid){
  const kept=scoresKept.get(uid);if(kept?.until>Date.now())return kept.n;
  const n=[...achievements(uid,false).filter(a=>a.done),...storyDone(uid)].reduce((sum,a)=>sum+a.points,0);
  if(scoresKept.size>5000)scoresKept.clear();
  scoresKept.set(uid,{n,until:Date.now()+60000});return n;
}
// A benchmark somebody publishes: the file the launcher writes after the benchmark (launcher.cpp, BenchFile). It comes from
// the player's PC, so the figures must agree with each other and the score is worked out here, but it proves nothing.
const benchRank=n=>n>=50000?'S+':n>=45000?'S':n>=37500?'A':n>=30000?'B':n>=22500?'C':n>=15000?'D':'E';
// The average gives the rank: 60 FPS (2K shown in 4K) is S+, 35 S, 25 A, 20 B, 15 C, 10 D. S+ starts at 48,000 points, S at 45,000; from
// there the 1 % low counts too, for 500 at most (60 FPS). The same in the launcher (BenchPoints) and in the game (visp_bench.rs).
export function benchScore(avg,low){const a=Math.min(900,Math.round(avg*10)),b=Math.min(600,Math.round(low*10)),calm=Math.floor(b*5/6);return a>=600?50000:a>=350?45000+(a-350)*18+calm:a>=250?37500+(a-250)*75:a*150}
function benchData(f){
  check(f&&typeof f==='object'&&f.format==='vi-engine-benchmark'&&f.version===1&&f.pc&&f.results&&typeof f.pc==='object'&&typeof f.results==='object',415);
  const text=(v,max)=>{check(typeof v==='string'&&v.length<=max&&plain(v,max)&&!v.includes('\n'),415);return v.trim()};
  const r={},number=(key,min,max)=>{const v=f.results[key];check(typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max,415);r[key]=v};
  for(const [key,min,max] of [['duration_s',70,95],['frames',50,120000],['avg_fps',.5,1000],['low1_fps',.1,1000],['low01_fps',.1,1000],['avg_ms',.5,2000],['p99_ms',.5,5000],['max_ms',.5,60000]])number(key,min,max);
  check(r.low1_fps<=r.avg_fps&&r.low01_fps<=r.low1_fps&&r.p99_ms>=r.avg_ms*.9&&r.max_ms>=r.p99_ms,415);
  check(Math.abs(r.frames/r.duration_s-r.avg_fps)<=Math.max(1,r.avg_fps*.05)&&Math.abs(1000/r.avg_ms-r.avg_fps)<=Math.max(1,r.avg_fps*.05),415);
  const score=benchScore(r.avg_fps,r.low1_fps);
  const engine=text(f.engine,20);check(/^\d+\.\d+\.\d+$/.test(engine),415);
  // The whole of the version, revision included ("Release 1.4.5 r1"), and the rest of the PC: shown when the file has them.
  const build=typeof f.build==='string'?/^\S{1,20} (\d+\.\d+\.\d+(?: r[1-9])?)$/.exec(f.build)?.[1]:null,more={};
  for(const key of ['driver','vram','os'])if(typeof f.pc[key]==='string'&&f.pc[key].trim()&&f.pc[key]!=='n/a')more[key]=text(f.pc[key],80);
  const pc={...more,gpu:text(f.pc.gpu,80),cpu:text(f.pc.cpu,80),ram_gb:Number.isInteger(f.pc.ram_gb)&&f.pc.ram_gb>0&&f.pc.ram_gb<5000?f.pc.ram_gb:0};
  check(pc.gpu&&pc.cpu,415);
  const seconds=Array.isArray(f.seconds)?f.seconds.slice(0,100).filter(n=>typeof n==='number'&&n>=0&&n<=1000).map(n=>Math.round(n*10)/10):[];
  check(f.weather===undefined||f.weather==='storm'||f.weather==='day',415);
  check(f.mode===undefined||f.mode==='quality',415);   // the lighter modes are for the player alone
  return {score,data:{engine,...build?.startsWith(engine)?{build}:{},weather:f.weather||'storm',pc,avg:r.avg_fps,low1:r.low1_fps,low01:r.low01_fps,p99:r.p99_ms,longest:r.max_ms,seconds}};
}
// Two weathers (1.4.52), two rankings: the storm's (benches; the files from before are all of it) and the sunny day's, which
// asks less of a PC. The ranks' badges and "Can you run it?" are the storm's alone.
const benchTable=weather=>weather==='day'?'benches_day':'benches';
const benchOf=(uid,weather='storm')=>{const row=sql(`SELECT score,data,ts FROM ${benchTable(weather)} WHERE uid=?`).get(uid);return row?{...JSON.parse(row.data),score:row.score,rank:benchRank(row.score),ts:row.ts}:null};
function saveBench(user,body){
  scoresKept.delete(user.id);
  limit('bench'+user.id,10,3600000);
  if(body.remove===true){for(const w of ['storm','day'])sql(`DELETE FROM ${benchTable(w)} WHERE uid=?`).run(user.id);sql('DELETE FROM bench_kept WHERE uid=?').run(user.id);return {bench:null,benchDay:null}}
  const {score,data}=benchData(body.file),{weather}=data,old=benchOf(user.id,weather);
  // One for each version of the engine (bench_kept holds those of the older ones), the best of each. A newer engine's is the player's own.
  const mine=data.build||data.engine,his=old&&(old.build||old.engine),aside=(build,n,json,ts)=>sql('INSERT INTO bench_kept VALUES(?,?,?,?,?,?) ON CONFLICT(uid,weather,build) DO UPDATE SET score=excluded.score,data=excluded.data,ts=excluded.ts WHERE excluded.score>=score').run(user.id,weather,build,n,json,ts);
  if(old&&his!==mine){
    if(versionOrder(his,mine)<0){aside(mine,score,JSON.stringify(data),Date.now());return {bench:benchOf(user.id),benchDay:benchOf(user.id,'day'),score,weather,kept:true}}
    const row=sql('SELECT score,data,ts FROM '+benchTable(weather)+' WHERE uid=?').get(user.id);aside(his,row.score,row.data,row.ts);
  }
  const better=!old||score>=old.score||his!==mine;
  if(better)sql('INSERT INTO '+benchTable(weather)+' VALUES(?,?,?,?) ON CONFLICT(uid) DO UPDATE SET score=excluded.score,data=excluded.data,ts=excluded.ts').run(user.id,score,JSON.stringify(data),Date.now());
  return {bench:benchOf(user.id),benchDay:benchOf(user.id,'day'),score,weather,kept:better};
}
// Every version of the engine has its own ranking (29/12/2026, the user): the newest first, then the scores. 50 of each at most.
const versionOrder=(a,b)=>{const n=v=>(v.match(/\d+/g)||[]).map(Number),x=n(a),y=n(b);for(let i=0;i<4;i++)if((x[i]||0)!==(y[i]||0))return (y[i]||0)-(x[i]||0);return 0};
const allBenches=weather=>{const w=weather==='day'?'day':'storm';return sql(`SELECT u.name,b.score,b.data,b.ts FROM ${benchTable(w)} b JOIN users u ON u.id=b.uid WHERE u.role!='banned' UNION ALL SELECT u.name,k.score,k.data,k.ts FROM bench_kept k JOIN users u ON u.id=k.uid WHERE u.role!='banned' AND k.weather=?`).all(w)};
const topBenches=weather=>allBenches(weather)
  .map(({name,score,data})=>{const {pc,avg,low1,engine,build}=JSON.parse(data);return {name,score,rank:benchRank(score),gpu:pc.gpu,cpu:pc.cpu,ram:pc.ram_gb,avg,low1,engine:build||engine}})
  .sort((a,b)=>versionOrder(a.engine,b.engine)||b.score-a.score).filter((r,i,all)=>i-all.findIndex(x=>x.engine===r.engine)<50);
// For "Can you run it?" (/site#bench): the players' benchmarks by version of the engine and by graphics card, the middle of each, without any name.
function benchCards(){
  const cards=new Map(),middle=list=>{list.sort((a,b)=>a-b);const i=list.length>>1;return Math.round((list.length%2?list[i]:(list[i-1]+list[i])/2)*10)/10};
  for(const {data} of allBenches('storm')){
    const {pc,avg,low1,engine,build}=JSON.parse(data),gpu=pc.gpu.replace(/\((?:R|TM)\)/gi,'').replace(/\b(?:NVIDIA|GeForce|AMD|Radeon|Intel|Graphics)\b/gi,'').replace(/\s+/g,' ').trim()||pc.gpu;
    const version=build||engine,key=version+'|'+gpu;
    if(!cards.has(key))cards.set(key,{version,gpu,avg:[],low:[],pcs:[]});cards.get(key).avg.push(avg);cards.get(key).low.push(low1);
    cards.get(key).pcs.push({cpu:pc.cpu.replace(/\((?:R|TM)\)/gi,'').replace(/\s+(?:CPU|\d+-Core Processor)\b.*$/i,'').replace(/\s+/g,' ').trim()||pc.cpu,ram:pc.ram_gb||0,vram:pc.vram||'',version:build||engine,avg});
  }
  return [...cards.values()].map(c=>({version:c.version,gpu:c.gpu,pcs:c.pcs.sort((a,b)=>b.avg-a.avg).slice(0,3),n:c.avg.length,avg:middle(c.avg),low1:middle(c.low)})).sort((a,b)=>versionOrder(a.version,b.version)||b.avg-a.avg).slice(0,120);
}
function saveStats(uid,body){
  scoresKept.delete(uid);
  const caps={servers:100000,joins:1000000,minutes:10000000,friends:10000};
  for(const [key,max] of Object.entries(caps))check(Number.isSafeInteger(body[key])&&body[key]>=0&&body[key]<=max);
  // The story's come with newer launchers only. One gained stays gained.
  if(body.story!==undefined){
    check(Array.isArray(body.story)&&body.story.length<=storyList.length&&body.story.every(id=>Number.isInteger(id)&&id>=1&&id<=storyList.length));
    for(const id of new Set(body.story))sql('INSERT OR IGNORE INTO story_done VALUES(?,?,?)').run(uid,id,Date.now());
  }
  // The best benchmark comes with 1.4.4; -1: none.
  const bench=body.bench===undefined?-1:body.bench;check(Number.isSafeInteger(bench)&&bench>=-1&&bench<=50000);
  // Another PC may have played less: the best numbers stay.
  sql(`INSERT INTO play_stats(uid,servers,joins,minutes,friends,bench) VALUES(?,?,?,?,?,?) ON CONFLICT(uid) DO UPDATE SET servers=max(servers,excluded.servers),
    joins=max(joins,excluded.joins),minutes=max(minutes,excluded.minutes),friends=max(friends,excluded.friends),bench=max(bench,excluded.bench)`).run(uid,body.servers,body.joins,body.minutes,body.friends,bench);
  // Story Mode's come with 1.4.5 r2.
  const {solo=0,modded=0,trainer=0}=body;check([[solo,10000000],[modded,1],[trainer,1]].every(([n,max])=>Number.isSafeInteger(n)&&n>=0&&n<=max));
  sql('UPDATE play_stats SET solo=max(solo,?),modded=max(modded,?),trainer=max(trainer,?) WHERE uid=?').run(solo,modded,trainer,uid);
}

// --- Account look and preferences ------------------------------------------------------------------
const blankLook={accent:'',bar:0,frame:0,shape:0,emoji:'',status:'',links:[],dm:'all',invisible:false,busy:false,play:true,receipts:true,points:true,ui:{theme:'vice',density:'normal',size:'normal'}};
const lookCache=new Map();
function lookOf(uid){
  let look=lookCache.get(uid);
  if(!look){
    const row=sql('SELECT data,mime,banner IS NOT NULL AS banner FROM looks WHERE uid=?').get(uid);
    look={...blankLook,...JSON.parse(row?.data||'{}'),banner:!!row?.banner&&(isFilm(row.mime)?'video':true)};
    if(lookCache.size>5000)lookCache.clear();
    lookCache.set(uid,look);
  }
  return look;
}
const shortLook=({accent,frame,shape,emoji,status,pins})=>({accent,frame,shape,emoji,status,...pins?.length?{pins}:{}});
// The small banner behind a name in the list of the members (29/12/2026, the user). `bar`: 0 as on the profile, 1 to 8 one of our
// pictures, 9 none. Told to the others: the picture's number, 'own' or 'film' for the profile's own one, nothing without.
const barOf=(uid,{bar,banner})=>{if(bar)return bar<9?bar:0;if(banner)return banner==='video'?'film':'own';const row=sql('SELECT theme FROM covers WHERE uid=?').get(uid);return row?row.theme+1:0};
const seenLook=uid=>{const look=lookOf(uid),bar=barOf(uid,look);return {...shortLook(look),...bar?{bar}:{}}};
// The badges to wear and the points each asks for (drawn in visocial.js, tagList).
const tagNeeds={tourist:25,wave:75,sunset:150,palm:250,cocktail:400,wheel:600,bolt:800,moon:1000,skyline:1300,anchor:1600,gem:1900,shark:2200,crown:2500,legend:2800};
let looksKept,looksAt=0;
function allLooks(){
  if(looksKept&&Date.now()-looksAt<2000)return looksKept;
  const list={};looksAt=Date.now();
  for(const row of sql("SELECT u.id,u.name FROM looks l JOIN users u ON u.id=l.uid WHERE u.role!='banned'").all())list[row.name]=seenLook(row.id);
  return looksKept=list;
}
// The order a person gave to the communities of their band (visocial.js): only for them. Numbers, 0 is VIceLink.
function orderData(o){
  check(o&&typeof o==='object'&&Object.keys(o).every(k=>k==='band'||k==='off'||k==='mute')&&(o.mute===undefined||Array.isArray(o.mute)&&o.mute.length<=300&&o.mute.every(x=>Number.isSafeInteger(x)&&x>=0||typeof x==='string'&&/^[a-z0-9-]{1,48}$/.test(x)))&&(o.off===undefined||Array.isArray(o.off)&&o.off.length<=101&&o.off.every(n=>Number.isSafeInteger(n)&&n>=0))&&Array.isArray(o.band)&&o.band.length<=101&&o.band.every(n=>Number.isSafeInteger(n)&&n>=0));
  return {band:[...new Set(o.band)],...o.off?.length?{off:[...new Set(o.off)]}:{},...o.mute?.length?{mute:[...new Set(o.mute)]}:{}};   // off: those not kept at the top
}
// The emojis and the GIFs a person keeps (30/12/2026, suggested by Diphool): only for them, on all their devices.
function favData(f){
  const list=(x,most,ok)=>{check(Array.isArray(x)&&x.length<=most&&x.every(v=>typeof v==='string'&&ok(v)));return [...new Set(x)]};
  check(f&&typeof f==='object');
  return {emoji:list(f.emoji,100,v=>emojiSet.has(v)||/^\[e:[a-f0-9]{16}:\w{2,24}\]$/.test(v)),gif:list(f.gif,200,v=>/^[A-Za-z0-9]{1,60}$/.test(v))};
}
function saveLook(user,body){
  const uid=user.id;
  const {banner,...current}=lookOf(uid),next={...current};
  const choose=(key,ok)=>{if(body[key]!==undefined){check(ok(body[key]));next[key]=body[key]}};
  const index=max=>n=>Number.isInteger(n)&&n>=0&&n<max;
  choose('accent',v=>v===''||typeof v==='string'&&/^#[0-9a-f]{6}$/.test(v));
  choose('bar',index(10));choose('frame',index(7));choose('shape',index(3));
  choose('emoji',v=>v===''||emojiSet.has(v));
  choose('status',v=>plain(v,60)&&!v.includes('\n'));
  choose('links',v=>Array.isArray(v)&&v.length<=4&&v.every(x=>/^https:/.test(x)&&safeLink(x,200)));
  choose('dm',v=>['all','friends','staff','none'].includes(v));
  choose('invisible',v=>typeof v==='boolean');
  choose('busy',v=>typeof v==='boolean');
  choose('stats',v=>typeof v==='boolean');
  if(body.pins!==undefined){scoresKept.delete(uid);const mine=scoreOf(uid);check(Array.isArray(body.pins)&&body.pins.length<=5&&new Set(body.pins).size===body.pins.length&&body.pins.every(id=>Object.hasOwn(tagNeeds,id)&&mine>=tagNeeds[id]),403);next.pins=body.pins}
  choose('play',v=>typeof v==='boolean');
  choose('receipts',v=>typeof v==='boolean');
  choose('points',v=>typeof v==='boolean');
  choose('ui',v=>v&&['vice','ocean','city','coast','sunset','forest','mono','social','dark','own'].includes(v.theme)&&(v.own===undefined||v.own&&['base','accent','light'].every(k=>/^#[0-9a-f]{6}$/.test(v.own[k]))&&Number.isInteger(v.own.dim)&&v.own.dim>=0&&v.own.dim<=90)&&(v.theme!=='own'||!!v.own)&&['normal','compact'].includes(v.density)&&['small','normal','large'].includes(v.size));
  if(body.favs!==undefined)next.favs=favData(body.favs);
  if(body.order!==undefined)next.order=body.order===null?null:orderData(body.order);
  if(body.ui!==undefined)next.ui={theme:body.ui.theme,density:body.ui.density,size:body.ui.size,...body.ui.own?{own:{base:body.ui.own.base,accent:body.ui.own.accent,light:body.ui.own.light,dim:body.ui.own.dim}}:{}};
  // The picture behind a theme of one's own: seen by its owner alone. `ground`: when it was put, 0 without one.
  const ground=body.ground==null?null:imageData(body.ground,2097152);if(body.ground!==undefined)next.ground=ground?Date.now():0;
  const pic=body.banner==null?null:pictureOf(user,body.banner,2097152);
  sql('INSERT INTO looks(uid,data) VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET data=excluded.data').run(uid,JSON.stringify(next));
  if(body.banner!==undefined)sql('UPDATE looks SET mime=?,banner=? WHERE uid=?').run(pic?.mime||null,pic?.bytes||null,uid);
  if(body.ground!==undefined)sql('UPDATE looks SET groundmime=?,ground=? WHERE uid=?').run(ground?.mime||null,ground?.bytes||null,uid);
  lookCache.delete(uid);looksKept=undefined;
}
const homeCard=()=>{const all=homePeople();let online=0;for(const uid of shown.keys())if(all.has(uid))online++;return {name:settings().homeName||'VIceLink',theme:settings().homeTheme||null,...settings().homeCard,members:all.size,online}};
function homeWrite(user,on){
  check(user.role!=='banned'&&typeof on==='boolean',403);limit('home'+user.id,20,3600000);
  if(on===homePeople().has(user.id))return {};
  if(on){
    joinsHome(user.id);
    // What was written before is not "unread".
    for(const r of settings().rooms)if(!r.cap)sql(`INSERT OR REPLACE INTO seen SELECT ?,?,${forum(r.id)?'coalesce(topic,id)':0},max(id) FROM posts WHERE room=? GROUP BY ${forum(r.id)?'coalesce(topic,id)':'room'}`).run(user.id,r.id,r.id);
  }else sql('DELETE FROM home_members WHERE uid=?').run(user.id);
  homeKept=undefined;
  if(!on)for(const p of [...peers.values()])if(p.user.id===user.id&&!roomFor(p.room)?.club)peers.delete(p.id);
  for(const s of streams)if(s.user.id===user.id)emit(s,'settings',{});
  presence();return {};
}
// --- Communities -----------------------------------------------------------------------------------
// Made by members, listed on the Explore page or private. A community has its own channels (ids "c12-abcdefgh"), its
// own staff (owner, mod) and its own bans. Everything below checks membership here: a channel of a community is never
// open to somebody who is not in it, not even to the visitors of the panel or to the owner of the site.
const clubKinds=['play','rp','create','mods','tech','chat','other'];
const clubRoomId=/^c(\d{1,12})-[a-z0-9]{8}$/;
const clubIdOf=id=>Number(/^c(\d+)-/.exec(id||'')?.[1]||0);
const clubLetters='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // no I, O, 0 or 1: an ID can be read aloud
const clubCode=()=>Array.from(randomBytes(10),b=>clubLetters[b%32]).join('');
const readCode=value=>{const s=String(value??'').toUpperCase().replace(/[^A-Z0-9]/g,'');return /^[A-HJ-NP-Z2-9]{10}$/.test(s)?s:null};
const clubs=new Map();
function clubOf(id){
  let club=clubs.get(id);
  if(!club){
    const row=sql(`SELECT id,owner,name,about,kind,public,barred,invites,color,code,ts,icon IS NOT NULL AS icon,CASE WHEN banner IS NULL THEN 0 WHEN bannermime GLOB 'video/*' THEN 2 ELSE 1 END AS banner,version,lobby,brief,welcome,theme,last,archived,asked,adult,flags,game FROM clubs WHERE id=?`).get(id);
    if(!row)return null;
    club={...row,rooms:sql('SELECT id,name,cap,lock,grp,only_for,forum,about,emoji,color,slow,perms FROM club_rooms WHERE club=? ORDER BY pos,rowid').all(id).map(({only_for,perms,...r})=>({...r,perms:JSON.parse(perms||'{}'),only:JSON.parse(only_for||'[]'),club:id})),
      groups:sql('SELECT id,name FROM club_groups WHERE club=? ORDER BY pos,id').all(id),
      roles:sql('SELECT id,name,color,rights FROM club_roles WHERE club=? ORDER BY pos,id').all(id).map(r=>({id:'r'+r.id,name:r.name,color:r.color,rights:JSON.parse(r.rights)})),
      emojis:sql('SELECT key,name,sticker,mime FROM club_emojis WHERE club=? ORDER BY ts,key').all(id).map(e=>({key:e.key,name:e.name,sticker:!!e.sticker,moves:e.mime==='image/gif'})),
      members:new Map(sql('SELECT uid,role FROM club_members WHERE club=? ORDER BY ts,uid').all(id).map(r=>[r.uid,r.role]))};
    if(clubs.size>2000)clubs.clear();
    clubs.set(id,club);
  }
  return club;
}
const clubRole=(user,id)=>user&&user.role!=='banned'?clubOf(id)?.members.get(user.id):undefined;
// What a role of a community may do. The founder has everything, and is the only one who changes the roles.
const clubRights=['moderate','rooms','look','invite','announce'];
const rightsIn=(club,role)=>role==='owner'?clubRights:club.roles.find(r=>r.id===role)?.rights||[];
// The owner of the site helps with moderation in the communities they joined, and with nothing else.
const clubCan=(user,id,right)=>{const role=clubRole(user,id);return !!role&&(rightsIn(clubOf(id),role).includes(right)||right==='moderate'&&user.role==='admin')};
// A channel can be kept for some roles. Who manages the channels sees them all.
const clubOpen=(user,r)=>{if(clubOf(r.club)?.adult&&!adultOk(user))return false;const role=clubRole(user,r.club);return !!role&&(!r.only.length||r.only.includes(role)||rightsIn(clubOf(r.club),role).includes('rooms'))};
// What each role may do in one channel: a list of roles by right, or nothing said, and then it is everybody who sees the channel.
// Who manages the channels keeps every right there.
const roomRights={text:['write','media','links','react'],forum:['write','topic','media','links','react'],voice:['enter','speak','share']};
const roomKind=r=>r.cap?'voice':r.forum?'forum':'text';
const roomMay=(user,id,right)=>{const r=roomFor(id);if(!r?.club||!r.perms[right])return true;const role=clubRole(user,r.club);return role==='owner'||r.perms[right].includes(role)||rightsIn(clubOf(r.club),role).includes('rooms')};
// Nobody but the founder acts on somebody who has rights here.
const clubAbove=(user,club,uid)=>{const target=club.members.get(uid);return clubRole(user,club.id)==='owner'||target!=='owner'&&(user.role==='admin'||!rightsIn(club,target).length)};
const myClubs=user=>user?sql('SELECT club FROM club_members WHERE uid=? ORDER BY ts,club').all(user.id).map(r=>clubOf(r.club)).filter(Boolean):[];
// Counted again after three seconds at the earliest.
const clubOnline=club=>{if(!(Date.now()-club.counted<3000)){club.counted=Date.now();club.here=0;for(const uid of club.members.size<shown.size?club.members.keys():shown.keys())if(club.members.has(uid)&&shown.has(uid))club.here++}return club.here};
const clubCard=(club,user)=>({game:club.game,...club.adult?{adult:true}:{},...club.flags?{flags:club.flags.split(',')}:{},id:club.id,name:club.name,about:club.about,kind:club.kind,public:!!club.public,color:club.color,icon:!!club.icon,banner:club.banner===2?'video':!!club.banner,version:club.version,
  members:club.members.size,online:clubOnline(club),joined:!!clubRole(user,club.id)});
// What a community has planned: from three hours after it began it is over. A voice room that somebody may not see is not named.
const eventLength=10800000;
const clubEvents=(user,club)=>sql('SELECT e.id,e.name,e.about,e.place,e.room,e.at,(SELECT count(*) FROM club_goers g WHERE g.event=e.id) AS n,EXISTS(SELECT 1 FROM club_goers g WHERE g.event=e.id AND g.uid=?) AS going FROM club_events e WHERE e.club=? AND e.at>? ORDER BY e.at,e.id').all(user.id,club.id,Date.now()-eventLength)
  .map(e=>({...e,going:!!e.going,room:club.rooms.some(r=>r.id===e.room&&clubOpen(user,r))?e.room:null}));
const tellEvent=(club,event,kind,uids)=>{for(const s of streams)if(uids.has(s.user.id)&&clubRole(s.user,club.id))emit(s,'event',{club:club.id,id:event.id,name:event.name,at:event.at,kind})};
// Those who said they come are told when it begins.
function eventsDue(){
  const now=Date.now();
  for(const e of sql('SELECT * FROM club_events WHERE told=0 AND at<=?').all(now)){
    sql('UPDATE club_events SET told=1 WHERE id=?').run(e.id);const club=clubOf(e.club);
    if(club&&now-e.at<900000)tellEvent(club,e,'start',new Set([e.uid,...sql('SELECT uid FROM club_goers WHERE event=?').all(e.id).map(r=>r.uid)]));
  }
}
const mayInvite=(user,club)=>clubCan(user,club.id,'invite')||!!clubRole(user,club.id)&&(!!club.public||!!club.invites);
const clubWelcome=club=>{try{return JSON.parse(club.welcome||'null')}catch{return null}};
function clubView(user,managed=null){
  return (managed?[managed]:myClubs(user)).map(club=>{
    // A lobby has nothing to arrange: its icon and its background, and that is all (Ela, 29/12).
    const role=managed?'owner':clubRole(user,club.id),rights=clubRights.filter(x=>(managed||clubCan(user,club.id,x))&&!(club.brief&&['rooms','announce'].includes(x))),arrange=rights.includes('rooms');
    return {...clubCard(club,user),role,can:rights,lobby:club.lobby,brief:!!club.brief,...club.brief?{owner:sql('SELECT name FROM users WHERE id=?').get(club.owner)?.name||''}:{},...club.archived?{archived:club.archived,asked:!!club.asked}:{},theme:club.theme?JSON.parse(club.theme):null,...rights.includes('rooms')?{welcome:clubWelcome(club)}:{},emojis:club.emojis,events:clubEvents(user,club),roles:club.roles,groups:club.groups,invites:!!club.invites,code:mayInvite(user,club)?club.code:null,
      rooms:club.rooms.filter(r=>managed||clubOpen(user,r)).map(({id,name,cap,lock,grp,only,forum,about,emoji,color,slow,perms})=>({may:Object.fromEntries(roomRights[roomKind({cap,forum})].filter(k=>!roomMay(user,id,k)).map(k=>[k,false])),...(arrange?{perms}:{}),id,name,cap,lock:!!lock,group:grp,forum:!!forum,about,emoji,color,slow,only:only.length?arrange?only:[]:null}))};
  });
}
function tellClub(club){
  clubs.delete(club.id);
  // Somebody who may no longer enter a voice room leaves it.
  for(const p of [...peers.values()])if(clubIdOf(p.room)===club.id&&!allowed(p.user,p.room))peers.delete(p.id);
  for(const s of streams)if(club.members.has(s.user.id))emit(s,'settings',{});
}
// One person came or left: everything is read again by that person only. The others only learn the new numbers.
function tellMember(club,uid){
  clubs.delete(club.id);const now=clubOf(club.id),data={id:now.id,members:now.members.size,online:clubOnline(now)};
  for(const s of streams)if(s.user.id===uid)emit(s,'settings',{});else if(now.members.has(s.user.id))emit(s,'club',data);
}
// Someone who leaves, or who is put out, also leaves the voice rooms of the community.
function outOfClub(club,uid){
  sql('DELETE FROM club_members WHERE club=? AND uid=?').run(club.id,uid);
  sql('DELETE FROM seen WHERE uid=? AND room GLOB ?').run(uid,'c'+club.id+'-*');
  sql('DELETE FROM club_goers WHERE uid=? AND event IN (SELECT id FROM club_events WHERE club=?)').run(uid,club.id);
  for(const p of [...peers.values()])if(p.user.id===uid&&club.rooms.some(r=>r.id===p.room))peers.delete(p.id);
}
// Also used on a backup made before the communities (devsync.mjs), where the tables do not exist.
const hasClubs=conn=>!!conn.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='clubs'").get();
function removeClub(conn,id){
  for(const table of ['posts','seen'])conn.prepare(`DELETE FROM ${table} WHERE room GLOB ?`).run('c'+id+'-*');
  conn.prepare('DELETE FROM banners WHERE key GLOB ? OR key GLOB ?').run('c'+id+'-*','c'+id+':*');
  conn.prepare('DELETE FROM club_goers WHERE event IN (SELECT id FROM club_events WHERE club=?)').run(id);
  for(const table of ['club_events','club_rooms','club_groups','club_roles','club_members','club_invites','club_bans','club_reports','club_emojis'])conn.prepare(`DELETE FROM ${table} WHERE club=?`).run(id);
  conn.prepare('DELETE FROM clubs WHERE id=?').run(id);
}
function leaveAllClubs(conn,uid){
  if(!hasClubs(conn))return;
  for(const {id} of conn.prepare('SELECT id FROM clubs WHERE owner=?').all(uid)){
    // The community goes to its oldest member with a role, or else to its oldest member. Nobody left: it goes away.
    const next=conn.prepare("SELECT uid FROM club_members WHERE club=? AND uid<>? ORDER BY role<>'member' DESC,ts,uid LIMIT 1").get(id,uid);
    if(!next){removeClub(conn,id);continue}
    conn.prepare('UPDATE clubs SET owner=? WHERE id=?').run(next.uid,id);
    conn.prepare("UPDATE club_members SET role='owner' WHERE club=? AND uid=?").run(id,next.uid);
  }
  for(const table of ['club_goers','club_members','club_bans','club_reports'])conn.prepare(`DELETE FROM ${table} WHERE uid=?`).run(uid);
  conn.prepare('DELETE FROM club_invites WHERE uid=?').run(uid);
}
function findInvite(value){
  const code=readCode(value);if(!code)return null;
  const own=sql('SELECT id FROM clubs WHERE code=?').get(code);
  if(own)return {club:clubOf(own.id)};
  const row=sql('SELECT club FROM club_invites WHERE code=? AND (expires IS NULL OR expires>?) AND (most IS NULL OR used<most)').get(code,Date.now());
  return row?{club:clubOf(row.club),code}:null;
}
// A lobby is a private community; its owner may let their friends, or everyone, see it in the list and come in without a code.
// Communities for adults (29/12/2026, the user): never on the Communities page nor among the lobbies, opened to adults alone. `level`: 1 said 18
// or over, 2 checked by a certified service (none is connected yet), -1 said younger. In France saying it is not enough. Only that is kept,
// never the date of birth.
const adultOk=user=>{if(user?.role==='admin'||user?.bot)return true;const a=user&&sql('SELECT level,france FROM ages WHERE uid=?').get(user.id);return !!a&&(a.level===2||a.level===1&&!a.france)};
function sayAge(user,{birth,country,zone}){
  limit('age'+user.id,5,86400000);const was=sql('SELECT level,ts FROM ages WHERE uid=?').get(user.id),now=new Date();
  if(was?.level===2)return {ok:true};
  check(typeof birth==='string'&&/^\d{4}-\d\d-\d\d$/.test(birth)&&typeof country==='string'&&/^[A-Z]{2}$/.test(country)&&typeof zone==='string'&&zone.length<60);
  const [y,m,d]=birth.split('-').map(Number),day=new Date(Date.UTC(y,m-1,d));check(day.getUTCMonth()===m-1&&day.getUTCDate()===d&&y>1900&&day<now);
  // Who said younger does not try another date the same month.
  if(was?.level===-1&&Date.now()-was.ts<30*86400000)return {ok:false,young:true};
  const grown=new Date(Date.UTC(y+18,m-1,d))<=now,france=country==='FR'||['Europe/Paris','America/Martinique','America/Guadeloupe','America/Cayenne','Indian/Reunion','Indian/Mayotte','Pacific/Tahiti','Pacific/Noumea'].includes(zone);
  sql('INSERT INTO ages VALUES(?,?,?,?) ON CONFLICT(uid) DO UPDATE SET level=excluded.level,france=excluded.france,ts=excluded.ts').run(user.id,grown?1:-1,Number(france),Date.now());
  return {ok:grown&&!france,...grown?{}:{young:true},...grown&&france?{verify:true}:{}};
}
const mayEnter=(user,club)=>!club.archived&&(!!club.public||club.lobby===2||club.lobby===1&&!!user&&isFriend(user.id,club.owner));
const barredFrom=(user,club)=>!!sql('SELECT 1 FROM club_bans WHERE club=? AND uid=?').get(club.id,user.id)||!!sql('SELECT 1 FROM dm_blocks WHERE (uid=? AND peer=?) OR (uid=? AND peer=?)').get(club.owner,user.id,user.id,club.owner);
// Those I am in, then those I may enter where somebody is now. Never one that its owner did not open.
function lobbyList(user){
  const card=club=>({...clubCard(club,user),lobby:club.lobby,brief:!!club.brief,owner:sql('SELECT name FROM users WHERE id=?').get(club.owner)?.name||'',
    talking:[...peers.values()].filter(p=>clubIdOf(p.room)===club.id&&!lookOf(p.user.id).invisible).map(p=>p.user.name).slice(0,12)});
  const mine=myClubs(user).filter(c=>c.brief).map(card);
  const open=sql('SELECT id FROM clubs WHERE brief=1 AND barred=0 AND lobby>0 ORDER BY id DESC LIMIT 300').all().map(r=>clubOf(r.id))
    .filter(c=>!c.members.has(user.id)&&mayEnter(user,c)&&clubOnline(c)>0&&!barredFrom(user,c)).slice(0,60).map(card);
  return {mine,open};
}
// A lobby is one chat and one voice room, and being in it is being in its voice room. Who leaves the voice room leaves the lobby; the
// last one takes it away. A cut connection or a closed page has a minute to come back.
const lobbySeen=new Map();
// A community where nobody of its members came for six months sleeps: read only, in no list. Its founder asks, the owner of the site wakes it.
const clubSleep=182*86400000;let sleepAt=0;
function clubsSleep(now=Date.now()){
  if(now-sleepAt<3600000)return;sleepAt=now;
  const here=[...shown.keys()];
  for(let i=0;i<here.length;i+=400){const part=here.slice(i,i+400);sql(`UPDATE clubs SET last=? WHERE archived=0 AND id IN (SELECT club FROM club_members WHERE uid IN (${part.map(()=>'?').join(',')}))`).run(now,...part)}
  for(const {id} of sql('SELECT id FROM clubs WHERE brief=0 AND archived=0 AND last<?').all(now-clubSleep)){
    sql('UPDATE clubs SET archived=? WHERE id=?').run(now,id);clubs.delete(id);const club=clubOf(id);
    for(const p of [...peers.values()])if(clubIdOf(p.room)===id)peers.delete(p.id);
    sql('INSERT INTO panel_log(name,action,detail,ts) VALUES(?,?,?,?)').run('VIceLink','Communauté archivée (6 mois sans personne)',club.name,now);tellClub(club)
  }
}
const clubsAsked=()=>sql('SELECT count(*) AS n FROM clubs WHERE archived>0 AND asked>0').get().n;
function lobbiesEnd(now=Date.now()){
  const here=new Set([...peers.values()].map(p=>clubIdOf(p.room)+':'+p.user.id)),kept=new Set();
  for(const {id} of sql('SELECT id FROM clubs WHERE brief=1').all())for(const uid of [...clubOf(id).members.keys()]){
    const key=id+':'+uid;kept.add(key);
    if(here.has(key)||!lobbySeen.has(key))lobbySeen.set(key,now);else if(now-lobbySeen.get(key)>=60000){lobbyOut(uid,id);if(!clubOf(id))break}
  }
  for(const key of lobbySeen.keys())if(!kept.has(key))lobbySeen.delete(key);
}
function lobbyOut(uid,id){
  const club=id&&clubOf(id);if(!club?.brief||!club.members.has(uid))return;
  const there=[...peers.values()].filter(p=>clubIdOf(p.room)===id).map(p=>p.user.id);if(there.includes(uid))return;
  if(!there.length)return endLobby(club);
  // Its owner is gone: somebody who is still in the call takes it over.
  const next=there.find(x=>club.members.has(x));
  if(club.members.get(uid)==='owner'){if(!next)return endLobby(club);sql("UPDATE club_members SET role='owner' WHERE club=? AND uid=?").run(id,next);sql("UPDATE club_members SET role='member' WHERE club=? AND uid=?").run(id,uid);sql('UPDATE clubs SET owner=? WHERE id=?').run(next,id);clubs.delete(id)}
  const fresh=clubOf(id);outOfClub(fresh,uid);tellClub(clubOf(id));for(const s of streams)if(s.user.id===uid)emit(s,'settings',{});presence()
}
function endLobby(club){
  for(const p of [...peers.values()])if(clubIdOf(p.room)===club.id)peers.delete(p.id);
  removeClub(db(),club.id);tellClub(club);presence();
}
// The flags a community may show (30/12/2026, the user), three at most: their places in vl-flags.png are in visocial.js. WW: the whole world.
const clubFlags=new Set('WW EU AD AE AF AG AI AL AM AO AR AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BM BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CK CL CM CN CO CR CU CV CW CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NG NI NL NO NP NR NZ OM PA PE PF PG PH PK PL PM PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'.split(' '));
function clubFields(user,body,old){
  const out={},reserved=/^(vicelink|vimp|vi-?engine|bozak ?gaming)$/i;
  const text=(key,max,min)=>{if(body[key]!==undefined||!old){check(plain(body[key]??'',max,min)&&(key==='about'||!body[key].includes('\n')));out[key]=(body[key]??'').trim()}};
  text('name',40,2);text('about',300,0);
  if(out.name)check(!reserved.test(out.name)||user.role==='admin',409);
  for(const key of ['public','invites'])if(body[key]!==undefined||!old){check(typeof body[key]==='boolean');out[key]=Number(body[key])}
  if(body.lobby!==undefined){check([0,1,2].includes(body.lobby)&&!(body.lobby&&old?.barred));out.lobby=body.lobby}
  if(out.public&&old?.barred)check(false,403);
  if(body.adult!==undefined){check(typeof body.adult==='boolean'&&!body.brief);if(body.adult)check(adultOk(user),451);out.adult=Number(body.adult)}
  if(out.adult??old?.adult)out.lobby=0;
  if(body.kind!==undefined||!old){check(clubKinds.includes(body.kind));out.kind=body.kind}
  if(body.color!==undefined||!old){check(/^#[0-9a-f]{6}$/.test(body.color));out.color=body.color}
  if(body.game!==undefined){check(directoryGames.has(body.game)||body.game==='global');out.game=body.game}
  if(body.flags!==undefined){check(Array.isArray(body.flags)&&body.flags.length<=3&&new Set(body.flags).size===body.flags.length&&body.flags.every(f=>clubFlags.has(f)));out.flags=body.flags.join(',')}
  for(const [key,max] of [['icon',2097152],['banner',2097152]])if(body[key]!==undefined){
    const pic=body[key]===null?null:key==='banner'?pictureOf(user,body[key],max):imageData(body[key],max);out[key]=pic?.bytes||null;out[key+'mime']=pic?.mime||null;
  }
  return out;
}
function clubRead(user,params){
  if(params.has('invite')){
    const found=findInvite(params.get('invite'));check(found,404);
    const owner=sql('SELECT name FROM users WHERE id=?').get(found.club.owner);
    return {...clubCard(found.club,user),brief:!!found.club.brief,owner:owner?.name||'',code:readCode(params.get('invite'))};
  }
  const managed=params.get('manage')==='1';
  if(managed)check(user?.role==='admin',403);
  const club=clubOf(Number(params.get('id'))||0);check(club&&(managed||clubRole(user,club.id)),404);
  const out={id:club.id,members:sql("SELECT m.uid AS id,u.name,m.role FROM club_members m JOIN users u ON u.id=m.uid WHERE m.club=? AND u.role!='banned' ORDER BY u.name COLLATE NOCASE").all(club.id)};
  if(managed)out.settings=clubView(user,club)[0];
  if(managed||clubCan(user,club.id,'invite'))out.list=sql('SELECT i.code,i.expires,i.most,i.used,u.name FROM club_invites i JOIN users u ON u.id=i.uid WHERE i.club=? AND (i.expires IS NULL OR i.expires>?) ORDER BY i.ts DESC').all(club.id,Date.now());
  if(managed||clubCan(user,club.id,'moderate'))out.bans=sql('SELECT b.uid AS id,u.name FROM club_bans b JOIN users u ON u.id=b.uid WHERE b.club=? ORDER BY u.name COLLATE NOCASE').all(club.id);
  return out;
}
function clubList(user,params){
  const q=(params.get('q')||'').trim().slice(0,40),kind=params.get('kind')||'',flag=params.get('flag')||'',from=Number(params.get('from')||0),all=params.get('all')==='1';
  check((!kind||clubKinds.includes(kind))&&(!flag||clubFlags.has(flag))&&Number.isSafeInteger(from)&&from>=0);
  check(!all||user?.role==='admin',403);
  const rows=sql(`SELECT c.id,(SELECT count(*) FROM club_members m WHERE m.club=c.id) AS n FROM clubs c WHERE (c.public=1 AND c.adult=0 AND c.archived=0 OR ?) AND c.brief=0 AND (?='' OR c.game=?) AND (?='' OR c.kind=?) AND (?='' OR instr(','||c.flags||',',','||?||',')>0) AND (?='' OR instr(lower(c.name||' '||c.about),lower(?))>0)
    ORDER BY ${all?'c.asked>0 DESC,':''}${params.get('sort')==='new'?'c.id DESC':'n DESC,c.id'} LIMIT 25 OFFSET ?`).all(Number(all),params.get('game')||'',params.get('game')||'',kind,kind,flag,flag,q,q,from);
  const list=rows.slice(0,24).map(r=>{
    const club=clubOf(r.id),card=clubCard(club,user);
    if(all){
      card.owner=sql('SELECT name FROM users WHERE id=?').get(club.owner)?.name;card.barred=!!club.barred;card.archived=club.archived||0;card.asked=!!club.asked;
      card.reports=sql('SELECT r.reason,u.name FROM club_reports r JOIN users u ON u.id=r.uid WHERE r.club=? ORDER BY r.ts DESC LIMIT 20').all(club.id);
    }
    return card;
  });
  // Pinned first: the official community, on the first page, unless something else is looked for.
  const own=settings().homeCard,pinned=!from&&(!params.get("game")||params.get("game")===(own?.game||"global"))&&(!kind||kind===own?.kind)&&(!flag||!!own?.flags.includes(flag))&&(!q||'vicelink'.includes(q.toLowerCase()));
  // The flags that communities of this page really have, for its filter.
  const flags=from?undefined:[...new Set(sql("SELECT DISTINCT flags FROM clubs WHERE flags<>'' AND public=1 AND adult=0 AND archived=0 AND brief=0").all().flatMap(r=>r.flags.split(',')).concat(own?.flags||[]))];
  return {list,flags,more:rows.length>24,...pinned?{home:{...homeCard(),joined:!!user&&inHome(user)}}:{}};
}
// A reaction with a community's emoji: one that exists, and that is taken back even after it was deleted.
const ownSmile=({emoji,add})=>{const m=/^\[e:([a-f0-9]{16}):(\w{2,24})\]$/.exec(emoji);return !!m&&(add===false||!!sql('SELECT 1 FROM club_emojis WHERE key=? AND name=? AND sticker=0').get(m[1],m[2]))};
const firstRoom=(user,id)=>{const open=clubOf(id).rooms.filter(r=>clubOpen(user,r));return (open.find(r=>!r.cap&&!r.forum)||open.find(r=>!r.cap)||open[0])?.id};
function clubWrite(user,body){
  const {op}=body,now=Date.now();
  check(user.role!=='banned'&&typeof op==='string',403);
  if(op==='home')return homeWrite(user,body.on);
  if(op==='create'){
    check(body.brief===undefined||typeof body.brief==='boolean'&&!(body.brief&&body.public));
    check(user.role==='admin'||sql('SELECT count(*) AS n FROM clubs WHERE owner=? AND brief=?').get(user.id,Number(!!body.brief)).n<(body.brief?2:5),409);
    check(myClubs(user).length<100,409);
    const f=clubFields(user,body,null),names=Array.isArray(body.rooms)?body.rooms:[];
    limit('clubs'+user.id,6,3600000);
    check(names.length===(body.brief?2:3)&&[...names,body.group,body.mod].every(n=>plain(n,32,1)&&!n.includes('\n')));
    const id=Number(sql('INSERT INTO clubs(owner,name,about,kind,public,invites,color,code,ts,icon,iconmime,banner,bannermime,lobby,brief,last,adult,flags,game) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
      .run(user.id,f.name,f.about,f.kind,f.public,f.invites,f.color,clubCode(),now,f.icon||null,f.iconmime||null,f.banner||null,f.bannermime||null,f.public?0:f.lobby||0,Number(!!body.brief),now,f.adult||0,f.flags||'',f.game||'global').lastInsertRowid);
    sql("INSERT INTO club_members VALUES(?,?,'owner',?)").run(id,user.id,now);
    const group=Number(sql('INSERT INTO club_groups(club,name,pos) VALUES(?,?,0)').run(id,body.group.trim()).lastInsertRowid);
    sql('INSERT INTO club_roles(club,name,color,rights,pos) VALUES(?,?,?,?,0)').run(id,body.mod.trim(),'#2de2ff','["moderate","invite","announce"]');
    names.forEach((name,i)=>sql('INSERT INTO club_rooms(id,club,name,cap,lock,pos,grp) VALUES(?,?,?,?,?,?,?)').run('c'+id+'-'+roomToken(),id,name.trim(),i===names.length-1?body.brief?99:8:0,Number(!body.brief&&i===1),i,i===names.length-1?0:group));
    tellClub(clubOf(id));return {id,room:firstRoom(user,id)};
  }
  if(op==='join'){
    limit('clubjoin'+user.id,20);
    const found=body.code!==undefined?findInvite(body.code):{club:clubOf(Number(body.id)||0)},club=found?.club;
    check(!club?.archived,423);
    check(club&&(body.code!==undefined||club.members.has(user.id)||mayEnter(user,club)&&(club.public||!barredFrom(user,club))),404);
    check(!club.adult||adultOk(user),451);
    if(club.members.has(user.id))return {id:club.id,room:firstRoom(user,club.id)};
    check(!sql('SELECT 1 FROM club_bans WHERE club=? AND uid=?').get(club.id,user.id),403);
    check(club.members.size<5000&&myClubs(user).length<100,409);
    if(found.code)check(sql('UPDATE club_invites SET used=used+1 WHERE code=? AND (most IS NULL OR used<most)').run(found.code).changes,404);
    sql("INSERT INTO club_members VALUES(?,?,'member',?)").run(club.id,user.id,now);
    welcomeIn(user.id,clubWelcome(club),club.rooms,club.members.size+1);
    // What was written before is not "unread".
    for(const r of club.rooms)if(!r.cap)sql(`INSERT OR REPLACE INTO seen SELECT ?,?,${r.forum?'coalesce(topic,id)':0},coalesce(max(id),0) FROM posts WHERE room=? ${r.forum?'GROUP BY coalesce(topic,id)':''}`).run(user.id,r.id,r.id);
    tellMember(club,user.id);return {id:club.id,room:firstRoom(user,club.id)};
  }
  const club=clubOf(Number(body.id)||0);check(club,404);
  const site=user.role==='admin',managed=body.manage===true;
  if(managed)check(site,403);
  const role=clubRole(user,club.id),lead=role==='owner'||managed,right=name=>check(managed||clubCan(user,club.id,name),403);
  check(role||site||op==='report'&&mayEnter(user,club),404);
  const set=(q,...a)=>sql(q).run(...a);
  if(op==='report'){
    check(plain(body.reason,300,5));limit('clubreport'+user.id,5,3600000);
    set('INSERT OR REPLACE INTO club_reports VALUES(?,?,?,?)',club.id,user.id,body.reason.trim(),now);
    note(user,'Communauté signalée',club.name+' · '+body.reason.trim());return {};
  }
  if(op==='bar'){
    // The owner of the site takes a community off the Explore page. Its owner cannot put it back.
    check(site&&typeof body.on==='boolean',403);
    set('UPDATE clubs SET barred=?,public=CASE WHEN ? THEN 0 ELSE public END,lobby=CASE WHEN ? THEN 0 ELSE lobby END WHERE id=?',Number(body.on),Number(body.on),Number(body.on),club.id);
    if(!body.on)set('DELETE FROM club_reports WHERE club=?',club.id);
    note(user,body.on?'Communauté retirée de la page Explorer':'Communauté de nouveau autorisée',club.name);tellClub(club);return {};
  }
  if(op==='wake'){
    // The founder asks once; the owner of the site opens it again.
    check(club.archived,409);
    if(site){set('UPDATE clubs SET archived=0,asked=0,last=? WHERE id=?',now,club.id);note(user,'Communauté réactivée',club.name)}
    else{check(lead,403);limit('clubwake'+user.id,5,3600000);if(!club.asked){set('UPDATE clubs SET asked=? WHERE id=?',now,club.id);note(user,'Réactivation demandée',club.name)}}
    tellClub(club);for(const s of streams)if(s.user.role==='admin')emit(s,'settings',{});return {};
  }
  if(op==='delete'){
    check((lead||site)&&body.name===club.name,403);
    for(const p of [...peers.values()])if(club.rooms.some(r=>r.id===p.room))peers.delete(p.id);
    removeClub(db(),club.id);if(!lead)note(user,'Communauté supprimée',club.name);
    tellClub(club);presence();return {};
  }
  if(op==='dropEmoji'){
    check(site||clubCan(user,club.id,'look'),403);
    check(sql('DELETE FROM club_emojis WHERE club=? AND key=?').run(club.id,String(body.key)).changes,404);
    if(!role)note(user,'Emoji de communauté supprimé',club.name);tellClub(club);return {};
  }
  check(role||managed,404);
  if(op==='leave'){
    check(role,403);
    if(club.brief){for(const p of [...peers.values()])if(p.user.id===user.id&&clubIdOf(p.room)===club.id)peers.delete(p.id);lobbyOut(user.id,club.id);presence();return {}}
    check(!lead,409);outOfClub(club,user.id);tellMember(club,user.id);presence();return {};
  }
  check(!club.archived,423);
  if(club.brief)check(['edit','invite','dropInvite','newCode','kick','ban','unban','remove'].includes(op)&&(op!=='edit'||Object.keys(body).every(k=>['op','id','icon','banner','lobby'].includes(k))),403);
  if(op==='invite'){
    check(managed||mayInvite(user,club),403);limit('clubinvite'+user.id,20);
    const {hours=null,most=null}=body;
    check((hours===null||[1,24,168,720].includes(hours))&&(most===null||[1,5,10,25,100].includes(most)));
    set('DELETE FROM club_invites WHERE club=? AND (expires<=? OR used>=most)',club.id,now);
    check(sql('SELECT count(*) AS n FROM club_invites WHERE club=?').get(club.id).n<100,409);
    const code=clubCode();
    set('INSERT INTO club_invites(code,club,uid,expires,most,used,ts) VALUES(?,?,?,?,?,0,?)',code,club.id,user.id,hours===null?null:now+hours*3600000,most,now);
    return {code};
  }
  limit('clubedit'+user.id,90);
  const line=(value,max)=>{check(plain(value,max,1)&&!value.includes('\n'));return value.trim()};
  const same=(list,ids)=>Array.isArray(ids)&&ids.length===list.length&&new Set(ids).size===ids.length&&ids.every(id=>list.some(x=>x.id===id));
  const layout=(order,voice)=>{
    let n=0;
    order.forEach((g,i)=>{set('UPDATE club_groups SET pos=? WHERE id=?',i,g.id);for(const id of g.rooms)set('UPDATE club_rooms SET pos=?,grp=? WHERE id=?',n++,g.id,id)});
    for(const id of voice)set('UPDATE club_rooms SET pos=? WHERE id=?',n++,id);
  };
  if(op==='edit'){
    right('look');
    const f=clubFields(user,body,club),keys=Object.keys(f);
    check(keys.length&&(lead||!keys.some(k=>['public','invites','lobby','adult'].includes(k))),403);
    set(`UPDATE clubs SET ${keys.map(k=>k+'=?').join(',')},version=version+1 WHERE id=?`,...keys.map(k=>f[k]),club.id);
    // It becomes one for adults: who has not shown their age leaves it, and comes back with the invitation once they have.
    if(f.adult&&!club.adult)for(const uid of [...club.members.keys()])if(uid!==club.owner&&!adultOk(sql('SELECT id,role FROM users WHERE id=?').get(uid))){outOfClub(club,uid);for(const s of streams)if(s.user.id===uid)emit(s,'settings',{})}
  }else if(op==='goEvent'){
    check(typeof body.on==='boolean'&&sql('SELECT 1 FROM club_events WHERE id=? AND club=?').get(Number(body.event)||0,club.id),404);
    if(body.on)set('INSERT OR IGNORE INTO club_goers VALUES(?,?)',body.event,user.id);else set('DELETE FROM club_goers WHERE event=? AND uid=?',body.event,user.id);
  }else if(op==='addEvent'){
    right('announce');
    const {at,room=null}=body,name=line(body.name,60),old=body.event?sql('SELECT id FROM club_events WHERE id=? AND club=?').get(Number(body.event)||0,club.id):null;
    check((!body.event||old)&&Number.isSafeInteger(at)&&at>now-600000&&at<now+31536000000&&plain(body.about??'',600,0)&&plain(body.place??'',80,0)&&!(body.place??'').includes('\n')&&(room===null||club.rooms.some(r=>r.id===room)));
    const about=(body.about??'').trim(),place=(body.place??'').trim();
    if(old)set('UPDATE club_events SET name=?,about=?,place=?,room=?,at=?,told=0 WHERE id=?',name,about,place,room,at,old.id);
    else{
      check(sql('SELECT count(*) AS n FROM club_events WHERE club=? AND at>?').get(club.id,now).n<25,409);limit('event'+user.id,10,3600000);
      const id=Number(set('INSERT INTO club_events(club,name,about,place,room,at,uid) VALUES(?,?,?,?,?,?,?)',club.id,name,about,place,room,at,user.id).lastInsertRowid);
      set('INSERT INTO club_goers VALUES(?,?)',id,user.id);
      tellEvent(club,{id,name,at},'new',new Set([...club.members.keys()].filter(uid=>uid!==user.id)));
    }
  }else if(op==='dropEvent'){
    right('announce');check(sql('SELECT 1 FROM club_events WHERE id=? AND club=?').get(Number(body.event)||0,club.id),404);
    set('DELETE FROM club_goers WHERE event=?',body.event);set('DELETE FROM club_events WHERE id=?',body.event);
  }else if(op==='addEmoji'){
    // The community's own emojis and stickers, sent by itself: usable everywhere on VIceLink by its members.
    right('look');check(typeof body.sticker==='boolean'&&/^\w{2,24}$/.test(body.name));
    const kin=club.emojis.filter(e=>e.sticker===body.sticker),pic=imageData(body.pic,body.sticker?524288:262144);
    check(kin.length<(body.sticker?30:60)&&!kin.some(e=>e.name.toLowerCase()===body.name.toLowerCase()),409);
    set('INSERT INTO club_emojis VALUES(?,?,?,?,?,?,?,?)',randomBytes(8).toString('hex'),club.id,body.name,Number(body.sticker),pic.mime,pic.bytes,user.id,now);
  }else if(op==='theme'){
    // Colours and a picture for all its channels. `ground`: when the picture was put, 0 without one.
    right('look');limit('clubtheme'+user.id,60,600000);
    const v=body.theme,old=club.theme?JSON.parse(club.theme):{};
    check(v===null||themeOk(v));
    const pic=body.ground==null?null:imageData(body.ground,2097152),fresh=body.ground!==undefined||v===null;
    set('UPDATE clubs SET theme=? WHERE id=?',v?JSON.stringify({base:v.base,accent:v.accent,light:v.light,dim:v.dim,force:v.force,ground:fresh?pic?now:0:old.ground||0}):'',club.id);
    if(fresh)set('UPDATE clubs SET ground=?,groundmime=? WHERE id=?',pic?.bytes||null,pic?.mime||null,club.id);
  }else if(op==='welcome'){
    right('rooms');set('UPDATE clubs SET welcome=? WHERE id=?',JSON.stringify(welcomeSet(body,club.rooms)),club.id);
  }else if(op==='room'){
    right('rooms');
    const {room,cap,lock,group,only}=body,old=club.rooms.find(r=>r.id===room),name=line(body.name,32);
    // Its own look (1.4.52): a line under its name, an emoji, a colour, a wait between two messages; a forum shows its topics as tiles.
    // A page from before does not send them: they stay as they were.
    const mine={forum:!!old?.forum,about:old?.about||'',emoji:old?.emoji||'',color:old?.color||'',slow:old?.slow||0,...Object.fromEntries(['forum','about','emoji','color','slow'].filter(k=>body[k]!==undefined).map(k=>[k,body[k]]))};
    check(typeof mine.forum==='boolean'&&(!mine.forum||!cap)&&(!old||mine.forum===!!old.forum)&&(mine.about===''||plain(mine.about,160,1)&&!mine.about.includes('\n'))&&(mine.emoji===''||emojiSet.has(mine.emoji))
      &&(mine.color===''||/^#[0-9a-f]{6}$/i.test(mine.color))&&[0,5,15,60,300,3600].includes(mine.slow));
    const perms=old?{...old.perms}:{},known=['owner','member',...club.roles.map(r=>r.id)];
    if(body.perms!==undefined){
      check(body.perms&&typeof body.perms==='object'&&Object.entries(body.perms).every(([k,v])=>roomRights[roomKind({cap,forum:mine.forum})].includes(k)&&(v===null||Array.isArray(v)&&v.length<=30&&v.every(id=>known.includes(id)))));
      for(const [k,v] of Object.entries(body.perms))if(v===null)delete perms[k];else perms[k]=[...new Set(v)];
    }
    check(seatsOk(cap)&&typeof lock==='boolean'&&(!room||old&&!!old.cap===!!cap));
    check(cap?group===0:club.groups.some(g=>g.id===group));
    check(Array.isArray(only)&&only.length<=26&&only.every(id=>id==='owner'||club.roles.some(r=>r.id===id)));
    check(!club.rooms.some(r=>r.id!==room&&r.grp===group&&!!r.cap===!!cap&&r.name.toLowerCase()===name.toLowerCase()),409);
    const extra=[Number(mine.forum),mine.about.trim(),mine.emoji,mine.color,mine.slow,JSON.stringify(perms)];
    if(old)set('UPDATE club_rooms SET name=?,cap=?,lock=?,grp=?,only_for=?,forum=?,about=?,emoji=?,color=?,slow=?,perms=? WHERE id=?',name,cap,Number(lock),group,JSON.stringify(only),...extra,room);
    else{check(club.rooms.length<60,409);set('INSERT INTO club_rooms(id,club,name,cap,lock,pos,grp,only_for,forum,about,emoji,color,slow,perms) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)','c'+club.id+'-'+roomToken(),club.id,name,cap,Number(lock),club.rooms.length,group,JSON.stringify(only),...extra)}
  }else if(op==='dropRoom'){
    right('rooms');
    const old=club.rooms.find(r=>r.id===body.room);check(old,404);
    check(old.cap||club.rooms.filter(r=>!r.cap).length>1,409);   // one channel to write in always stays, text or forum
    for(const p of [...peers.values()])if(p.room===old.id)peers.delete(p.id);
    set('DELETE FROM posts WHERE room=?',old.id);set('DELETE FROM seen WHERE room=?',old.id);set('DELETE FROM banners WHERE key=?',old.id);set('DELETE FROM club_rooms WHERE id=?',old.id);
  }else if(op==='group'){
    right('rooms');
    const name=line(body.name,32),old=club.groups.find(g=>g.id===body.group);
    check(!body.group||old);check(!club.groups.some(g=>g!==old&&g.name.toLowerCase()===name.toLowerCase()),409);
    if(old)set('UPDATE club_groups SET name=? WHERE id=?',name,old.id);
    else{check(club.groups.length<20,409);set('INSERT INTO club_groups(club,name,pos) VALUES(?,?,?)',club.id,name,club.groups.length)}
  }else if(op==='dropGroup'){
    // Only an empty category goes away: no channel is lost by accident.
    right('rooms');check(club.groups.some(g=>g.id===body.group),404);
    check(club.groups.length>1&&!club.rooms.some(r=>r.grp===body.group),409);
    set('DELETE FROM club_groups WHERE id=?',body.group);set('DELETE FROM banners WHERE key=?','c'+club.id+':'+body.group);
  }else if(op==='layout'){
    // The order of the categories, and of the channels inside them.
    right('rooms');
    const {groups:order,voice}=body;
    check(Array.isArray(order)&&order.every(g=>g&&Array.isArray(g.rooms))&&same(club.groups,order.map(g=>g.id))&&same(club.rooms.filter(r=>!r.cap),order.flatMap(g=>g.rooms))&&same(club.rooms.filter(r=>r.cap),voice));
    layout(order,voice);
  }else if(op==='move'){
    // One channel, voice room or category. A moderator may do this, and nothing else about the channels.
    check(managed||clubCan(user,club.id,'moderate')||clubCan(user,club.id,'rooms'),403);
    const {kind,item,group,before}=body,key=g=>'c'+club.id+':'+g.id,zones=club.groups.map(g=>({id:key(g),group:g.id})),list=[...club.rooms];
    if(kind==='zone'){
      const zone=zones.find(z=>z.id===item);check(zone,404);zones.splice(zones.indexOf(zone),1);placeIn(zones,zone,before,()=>true);
    }else{
      const old=list.find(r=>r.id===item);check(old&&['room','voice'].includes(kind)&&!!old.cap===(kind==='voice')&&clubOpen(user,old),404);
      const zone=zones.find(z=>z.id===group),now={...old,grp:kind==='voice'?old.grp:zone?.group};check(kind==='voice'||zone,404);
      list.splice(list.indexOf(old),1);placeIn(list,now,before,r=>!!r.cap===!!now.cap&&(!!now.cap||r.grp===now.grp));
    }
    layout(zones.map(z=>({id:z.group,rooms:list.filter(r=>!r.cap&&r.grp===z.group).map(r=>r.id)})),list.filter(r=>r.cap).map(r=>r.id));
  }else if(op==='setRole'){
    check(lead,403);
    const name=line(body.name,28),old=club.roles.find(r=>r.id===body.role),{color,rights}=body;
    check((!body.role||old)&&/^#[0-9a-f]{6}$/.test(color)&&Array.isArray(rights)&&rights.length<=clubRights.length&&rights.every(x=>clubRights.includes(x)));
    check(!club.roles.some(r=>r!==old&&r.name.toLowerCase()===name.toLowerCase()),409);
    const kept=JSON.stringify(clubRights.filter(x=>rights.includes(x)));
    if(old)set('UPDATE club_roles SET name=?,color=?,rights=? WHERE id=?',name,color,kept,Number(old.id.slice(1)));
    else{check(club.roles.length<25,409);set('INSERT INTO club_roles(club,name,color,rights,pos) VALUES(?,?,?,?,?)',club.id,name,color,kept,club.roles.length)}
  }else if(op==='dropRole'){
    check(lead,403);check(club.roles.some(r=>r.id===body.role),404);
    set("UPDATE club_members SET role='member' WHERE club=? AND role=?",club.id,body.role);
    // A channel that was only for this role stays closed: it does not open to everybody.
    for(const r of club.rooms)if(r.only.includes(body.role)){const left=r.only.filter(x=>x!==body.role);set('UPDATE club_rooms SET only_for=? WHERE id=?',JSON.stringify(left.length?left:['owner']),r.id)}
    set('DELETE FROM club_roles WHERE id=?',Number(body.role.slice(1)));
  }else if(op==='orderRoles'){
    check(lead,403);check(same(club.roles,body.roles));
    body.roles.forEach((id,i)=>set('UPDATE club_roles SET pos=? WHERE id=?',i,Number(id.slice(1))));
  }else if(op==='newCode'){
    right('invite');set('UPDATE clubs SET code=? WHERE id=?',clubCode(),club.id);
  }else if(op==='dropInvite'){
    right('invite');check(sql('DELETE FROM club_invites WHERE club=? AND code=?').run(club.id,String(body.code)).changes,404);return {};
  }else if(op==='unban'){
    right('moderate');set('DELETE FROM club_bans WHERE club=? AND uid=?',club.id,Number(body.uid)||0);return {};
  }else{
    const uid=Number(body.uid)||0,target=club.members.get(uid);
    check(target&&uid!==user.id&&target!=='owner',403);
    if(op==='role'){
      check(lead,403);check(body.role==='member'||club.roles.some(r=>r.id===body.role));
      set('UPDATE club_members SET role=? WHERE club=? AND uid=?',body.role,club.id,uid);
    }else if(op==='transfer'){
      check(role==='owner',403);
      set('UPDATE clubs SET owner=? WHERE id=?',uid,club.id);
      set("UPDATE club_members SET role='owner' WHERE club=? AND uid=?",club.id,uid);
      set('UPDATE club_members SET role=? WHERE club=? AND uid=?',club.roles.find(r=>r.rights.includes('moderate'))?.id||'member',club.id,user.id);
    }else{
      check(['kick','ban'].includes(op));right('moderate');check(clubAbove(user,club,uid),403);
      if(op==='ban')set('INSERT OR IGNORE INTO club_bans VALUES(?,?)',club.id,uid);
      outOfClub(club,uid);
      for(const s of streams)if(s.user.id===uid)emit(s,'settings',{});
    }
  }
  tellClub(club);presence();return {};
}
// --- Friends ---
// One line for two people, the smaller number first. "asked" is who sent the request, "ok" whether it was accepted.
const pair=(x,y)=>x<y?[x,y]:[y,x];
const isFriend=(x,y)=>!!sql('SELECT 1 FROM friends WHERE a=? AND b=? AND ok=1').get(...pair(x,y));
const friendList=uid=>sql("SELECT u.id,u.name,f.ok,f.asked=? AS mine FROM friends f JOIN users u ON u.id=CASE WHEN f.a=? THEN f.b ELSE f.a END WHERE (f.a=? OR f.b=?) AND u.role!='banned' ORDER BY u.name COLLATE NOCASE").all(uid,uid,uid,uid);
function friendWrite(user,body){
  const {op}=body,me=user.id;check(user.role!=='banned',403);
  const other=op==='add'&&body.name!==undefined?sql("SELECT id,role FROM users WHERE name=? AND role!='banned'").get(String(body.name).trim()):sql("SELECT id,role FROM users WHERE id=? AND role!='banned'").get(Number(body.peer)||0);
  check(other,404);check(other.id!==me);
  const key=pair(me,other.id),line=sql('SELECT asked,ok FROM friends WHERE a=? AND b=?').get(...key);
  if(op==='add'){
    limit('friend'+me,20,3600000);
    // Somebody who blocked this person looks like nobody.
    check(!sql('SELECT 1 FROM dm_blocks WHERE (uid=? AND peer=?) OR (uid=? AND peer=?)').get(other.id,me,me,other.id),404);
    if(line)check(!line.ok&&line.asked!==me,409);
    if(line)sql('UPDATE friends SET ok=1,ts=? WHERE a=? AND b=?').run(Date.now(),...key);
    else{
      check(sql('SELECT count(*) AS n FROM friends WHERE a=? OR b=?').get(me,me).n<500,409);
      sql('INSERT INTO friends VALUES(?,?,?,0,?)').run(...key,me,Date.now());
    }
  }else if(op==='accept'){
    check(line&&!line.ok&&line.asked!==me,404);sql('UPDATE friends SET ok=1,ts=? WHERE a=? AND b=?').run(Date.now(),...key);
  }else{check(op==='remove'&&line,404);sql('DELETE FROM friends WHERE a=? AND b=?').run(...key);endCall(...key)}
  for(const s of streams)if(s.user.id===me||s.user.id===other.id)emit(s,'friends',{list:friendList(s.user.id),asked:op==='add'&&!line&&s.user.id===other.id?user.name:undefined});
  return {};
}
// --- Private messages --------------------------------------------------------------------------------
// The page encrypts them, and only the two people can read them. Each account has a pair of keys: the public one is
// here, the private one comes only locked by the password ("box"). A message is "e1.": the two keys it was made for,
// a public key used once, its own key locked for the sender then for the receiver, and the text. visocial.js reads
// and writes the same form: change both together.
const subtle=globalThis.crypto.subtle,ecdh={name:'ECDH',namedCurve:'P-256'};
const sealed=/^e1\.(\d{1,12})\.(\d{1,12})\.[\w-]{87}\.[\w-]{64}\.[\w-]{64}\.[\w-]{40,11000}$/;
const dmKeyOf=uid=>sql('SELECT id,pub FROM dm_keys WHERE uid=? ORDER BY id DESC LIMIT 1').get(uid);
const keyFields=k=>k&&typeof k==='object'&&/^[\w-]{200,400}$/.test(k.box)&&/^[\w-]{22}$/.test(k.salt);
// For what was written before: the text is locked here, once, and the readable one is gone.
async function sealText(text,sender,receiver,from,to){
  const b64=b=>Buffer.from(b).toString('base64url'),once=await subtle.generateKey(ecdh,true,['deriveBits']),pub=new Uint8Array(await subtle.exportKey('raw',once.publicKey));
  const key=randomBytes(32),iv=randomBytes(12),locks=[];
  for(const k of [from,to]){
    const other=await subtle.importKey('raw',Buffer.from(k.pub,'base64url'),ecdh,false,[]),shared=await subtle.deriveBits({name:'ECDH',public:other},once.privateKey,256);
    const lock=await subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:pub,info:Buffer.from('vicelink-dm-1')},await subtle.importKey('raw',shared,'HKDF',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt']);
    locks.push(b64(await subtle.encrypt({name:'AES-GCM',iv:new Uint8Array(12)},lock,key)));
  }
  const body=await subtle.encrypt({name:'AES-GCM',iv,additionalData:Buffer.from(sender+':'+receiver)},await subtle.importKey('raw',key,'AES-GCM',false,['encrypt']),Buffer.from(text));
  return ['e1',from.id,to.id,b64(pub),...locks,Buffer.concat([iv,Buffer.from(body)]).toString('base64url')].join('.');
}
async function sealOld(uid){
  for(const m of sql("SELECT id,sender,recipient,body FROM direct_messages WHERE (sender=? OR recipient=?) AND body NOT GLOB 'e1.*'").all(uid,uid)){
    const from=dmKeyOf(m.sender),to=dmKeyOf(m.recipient);if(!from||!to)continue;
    sql('UPDATE direct_messages SET body=? WHERE id=? AND body=?').run(await sealText(m.body,m.sender,m.recipient,from,to),m.id,m.body);
  }
}
// --- Pictures of the categories and of the channels ---------------------------------------------------
// Keys: "z:Community" for a category of VIceLink, "c12:3" for a category of a community, or the id of a channel.
const zoneOf=r=>['VISocial','VI-Social'].includes(r.category)?'VIceLink':r.category;
function artPlace(key){
  if(typeof key!=='string'||key.length>60)return null;
  const group=/^c(\d{1,12}):(\d{1,12})$/.exec(key);
  if(group){const club=clubOf(Number(group[1]));return club?.groups.some(g=>g.id===Number(group[2]))?{club:club.id}:null}
  if(key==='home'||key==='home-icon')return {home:true};   // the banner and the icon of the official community
  if(key.startsWith('z:'))return settings().rooms.some(r=>zoneOf(r)===key.slice(2))?{zone:key.slice(2)}:null;
  const room=roomFor(key);return room?{club:room.club,room:key}:null;
}
const mayPaint=(user,place)=>place.club?clubCan(user,place.club,'rooms'):panelRights(user).includes('rooms');
const seesArt=(user,place)=>place.home?true:place.room?sees(user,place.room):place.club?!!clubRole(user,place.club):settings().rooms.some(r=>zoneOf(r)===place.zone&&sees(user,r.id));
function artFor(sections,access,mine){
  const out={},open=new Set(access),groups=new Set(mine.flatMap(c=>c.groups.map(g=>'c'+c.id+':'+g.id)));
  for(const {key,version} of sql("SELECT key,CASE WHEN mime GLOB 'video/*' THEN 'v'||version ELSE version END AS version FROM banners").all())
    if(key.startsWith('home')&&artPlace(key)?.home?true:key.startsWith('z:')?sections[key.slice(2)]?.some(id=>open.has(id)):open.has(key)||groups.has(key))out[key]=version;
  return out;
}
function paintArt(user,body){
  const place=artPlace(body.key);check(place,404);check(mayPaint(user,place),403);limit('art'+user.id,30);
  const pic=body.picture===null?null:body.key==='home-icon'?imageData(body.picture,2097152):pictureOf(user,body.picture,2097152);
  if(pic)sql('INSERT INTO banners VALUES(?,?,?,?) ON CONFLICT(key) DO UPDATE SET mime=excluded.mime,pic=excluded.pic,version=excluded.version').run(body.key,pic.mime,pic.bytes,Date.now());
  else sql('DELETE FROM banners WHERE key=?').run(body.key);
  if(place.club)tellClub(clubOf(place.club));
  else{note(user,body.key==='home-icon'?'Icône changée':'Bannière changée',body.key);for(const s of streams)emit(s,'settings',{})}
}
// --- Mods and tools (modshelf.mjs) ---
let shelfKept;
let filmsKept;
const films=()=>filmsKept??=(db(),bigShelf({sql,folder:process.env.VIMP_VISOCIAL_DATA||'data',check,limit,
  keys(id){const r=messageKeys();return {id:id||keyMark(r.now),now:id?r.all.get(id):r.now}}}));
// A picture inside the request, or a film or heavy GIF that has already been sent.
const pictureOf=(user,value,max,clip=false)=>{if(!value||typeof value!=='object')return imageData(value,max);check(clip||user.role==='admin',403);return films().take(user,value.big)};
// Short of room, old clips make way (28/12/2026, the owner): those nobody reacted to or commented first, then the oldest. Never one of today.
const CLIPROOM=1100*1048576;
function clipRoom(size){
  if(films().room(size,CLIPROOM)>0)return;
  const list=sql(`SELECT p.id,m.bytes FROM posts p JOIN media m ON m.post=p.id WHERE p.room='clips' AND p.topic IS NULL AND p.ts<?
    ORDER BY (EXISTS(SELECT 1 FROM reactions WHERE post=p.id) OR EXISTS(SELECT 1 FROM posts r WHERE r.topic=p.id AND r.room='clips')),p.id`).all(Date.now()-86400000);
  // Not enough even without them all: nothing is lost for nothing.
  const sizes=list.map(x=>({id:x.id,film:bigRef(x.bytes)})).filter(x=>x.film).map(x=>({...x,size:sql('SELECT size FROM bigs WHERE id=?').get(x.film)?.size||0}));
  if(films().room(size,CLIPROOM)+sizes.reduce((n,x)=>n+x.size,0)<=0)return;
  for(const x of sizes){
    if(films().room(size,CLIPROOM)>0)break;
    sql("DELETE FROM posts WHERE room='clips' AND (id=? OR topic=?)").run(x.id,x.id);films().forget(x.film);
    publish('clips',{action:'remove',id:x.id});
  }
}
const CLIP=62914560;   // a film of a member, for the clips only: 60 MB, 6 a day, 400 MB in all
const isFilm=mime=>!!mime?.startsWith('video/');
let dmFilesKept;const dmFiles=()=>dmFilesKept??=(db(),dmShelf({sql,folder:process.env.VIMP_VISOCIAL_DATA||'data',check,limit}));
const shelf=()=>shelfKept??=(db(),modShelf({sql,directoryGames,folder:process.env.VIMP_VISOCIAL_DATA||'data',check,limit,plain,imageData,staff,note,
  tell(uid){for(const s of streams)if(s.user.id===uid||staff(s.user))emit(s,'mods',modNews(s.user))}}));
let botsKept;const bots=()=>botsKept??=(db(),botShelf({sql,digest,token,check,limit,plain,imageData,clubOf,clubCan,clubRole,clubOpen,writable,joinsHome,
  homeRooms:user=>settings().rooms.filter(r=>sees(user,r.id)),leavesHome(uid){sql('DELETE FROM home_members WHERE uid=?').run(uid);homeKept=undefined;presence()},
  joins(club,uid){sql("INSERT INTO club_members VALUES(?,?,'member',?)").run(club.id,uid,Date.now());for(const r of club.rooms)if(!r.cap)sql(`INSERT OR REPLACE INTO seen SELECT ?,?,${r.forum?'coalesce(topic,id)':0},coalesce(max(id),0) FROM posts WHERE room=? ${r.forum?'GROUP BY coalesce(topic,id)':''}`).run(uid,r.id,r.id);tellMember(club,uid)},
  outs(club,uid){outOfClub(club,uid);tellMember(club,uid)},drops(uid){for(const s of [...streams])if(s.user.id===uid)drop(s)},
  erase(uid){db().exec('BEGIN IMMEDIATE');try{eraseAccount(db(),uid);db().exec('COMMIT')}catch(e){db().exec('ROLLBACK');throw e}clubs.clear();dmFiles().forget(uid)},changed(){looksKept=undefined}}));
const modNews=user=>({waiting:staff(user)?shelf().waiting():0,news:shelf().news(user.id)});
const roomToken=()=>randomBytes(4).toString('hex');
const token=()=>randomBytes(32).toString('base64url');
const digest=s=>createHash('sha256').update(s).digest('hex');
// The owner's name: the only account that can be made with an activation link.
const ownerName=process.env.VICELINK_OWNER||'Admin',ownerLow=ownerName.toLowerCase();
const derive=promisify(scrypt);
const passwordHash=(p,s)=>derive(p,s,64,{N:131072,r:8,p:1,maxmem:160*1024*1024});
const check=(condition,status=400)=>{if(!condition)throw Object.assign(Error(),{status})};
const streams=new Set(), peers=new Map(), buckets=new Map();
let busy=0, database;
function db(){
  if(!database){
    const dir=process.env.VIMP_VISOCIAL_DATA||'data';
    mkdirSync(dir,{recursive:true,mode:0o700});
    const conn=new DatabaseSync(join(dir,'visocial.sqlite'));
    const first=!conn.prepare("SELECT 1 FROM sqlite_master WHERE name='home_members'").get();
    conn.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=3000; PRAGMA secure_delete=ON;
      CREATE TABLE IF NOT EXISTS config(id TEXT PRIMARY KEY,data TEXT);
      CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT UNIQUE COLLATE NOCASE,email TEXT UNIQUE NOT NULL,salt TEXT,pw BLOB,role TEXT DEFAULT 'member');
      CREATE TABLE IF NOT EXISTS home_members(uid INTEGER PRIMARY KEY,ts INTEGER);
      CREATE TABLE IF NOT EXISTS sessions(hash TEXT PRIMARY KEY,uid INTEGER,expires INTEGER);
      CREATE TABLE IF NOT EXISTS direct_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,sender INTEGER NOT NULL,recipient INTEGER NOT NULL,body TEXT NOT NULL,ts INTEGER NOT NULL,seen INTEGER DEFAULT 0);
      CREATE INDEX IF NOT EXISTS dm_sent ON direct_messages(sender,recipient,id);
      CREATE INDEX IF NOT EXISTS dm_received ON direct_messages(recipient,sender,id);
      CREATE TABLE IF NOT EXISTS friends(a INTEGER,b INTEGER,asked INTEGER NOT NULL,ok INTEGER DEFAULT 0,ts INTEGER,PRIMARY KEY(a,b)) WITHOUT ROWID;
      CREATE INDEX IF NOT EXISTS friends_other ON friends(b);
      CREATE TABLE IF NOT EXISTS dm_keys(id INTEGER PRIMARY KEY AUTOINCREMENT,uid INTEGER NOT NULL,pub TEXT NOT NULL,box TEXT NOT NULL,salt TEXT NOT NULL,ts INTEGER);
      CREATE INDEX IF NOT EXISTS dm_key_of ON dm_keys(uid,id);
      CREATE TABLE IF NOT EXISTS dm_blocks(uid INTEGER,peer INTEGER,PRIMARY KEY(uid,peer));
      -- The reactions of one person to a private message, encrypted like the message: the site knows there are some, not which.
      CREATE TABLE IF NOT EXISTS dm_reactions(message INTEGER,uid INTEGER,body TEXT NOT NULL,PRIMARY KEY(message,uid)) WITHOUT ROWID;
      CREATE TRIGGER IF NOT EXISTS clean_dm_reactions AFTER DELETE ON direct_messages BEGIN DELETE FROM dm_reactions WHERE message=OLD.id; END;
      CREATE TABLE IF NOT EXISTS bots(uid INTEGER PRIMARY KEY,owner INTEGER NOT NULL,hash TEXT UNIQUE NOT NULL,about TEXT NOT NULL DEFAULT '',public INTEGER NOT NULL DEFAULT 0,commands TEXT NOT NULL DEFAULT '[]',used INTEGER,ts INTEGER);
      CREATE TABLE IF NOT EXISTS posts(id INTEGER PRIMARY KEY AUTOINCREMENT,room TEXT,uid INTEGER,body TEXT,ts INTEGER);
      CREATE INDEX IF NOT EXISTS timeline ON posts(room,id);
      CREATE TABLE IF NOT EXISTS covers(uid INTEGER PRIMARY KEY,theme INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS seen(uid INTEGER,room TEXT,topic INTEGER,last INTEGER,PRIMARY KEY(uid,room,topic)) WITHOUT ROWID;
      CREATE TABLE IF NOT EXISTS profiles(uid INTEGER PRIMARY KEY,bio TEXT,mime TEXT,picture BLOB);
      CREATE TABLE IF NOT EXISTS restrictions(uid INTEGER PRIMARY KEY,chat INTEGER DEFAULT 0,voice INTEGER DEFAULT 0);
      CREATE TABLE IF NOT EXISTS reactions(post INTEGER,emoji TEXT,uid INTEGER,PRIMARY KEY(post,emoji,uid)) WITHOUT ROWID;
      CREATE TRIGGER IF NOT EXISTS clean_reactions AFTER DELETE ON posts BEGIN DELETE FROM reactions WHERE post=OLD.id; END;
      CREATE TABLE IF NOT EXISTS media(post INTEGER PRIMARY KEY,mime TEXT,bytes BLOB);
      CREATE TRIGGER IF NOT EXISTS clean_attachment AFTER DELETE ON posts BEGIN DELETE FROM media WHERE post=OLD.id; END;
      CREATE TABLE IF NOT EXISTS devblog(id INTEGER PRIMARY KEY AUTOINCREMENT,origin TEXT UNIQUE,date TEXT NOT NULL,state TEXT NOT NULL,title TEXT NOT NULL,body TEXT NOT NULL,i18n TEXT,hidden INTEGER DEFAULT 0,author INTEGER,ts INTEGER);
      CREATE TABLE IF NOT EXISTS suggestions(id INTEGER PRIMARY KEY AUTOINCREMENT,uid INTEGER NOT NULL,title TEXT NOT NULL,body TEXT NOT NULL,ts INTEGER);
      CREATE TABLE IF NOT EXISTS panel_team(uid INTEGER PRIMARY KEY,areas TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS panel_log(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,action TEXT,detail TEXT,ts INTEGER);
      CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY AUTOINCREMENT,uid INTEGER,name TEXT,kind TEXT,action TEXT,detail TEXT,ts INTEGER);
      CREATE TABLE IF NOT EXISTS linked(uid INTEGER,service TEXT,ext TEXT,name TEXT,ts INTEGER,PRIMARY KEY(uid,service),UNIQUE(service,ext));
      CREATE TABLE IF NOT EXISTS game_icons(name TEXT NOT NULL,uid INTEGER NOT NULL,hash TEXT NOT NULL,pic BLOB NOT NULL,ok INTEGER DEFAULT 0,ts INTEGER,PRIMARY KEY(name,uid));
      CREATE TABLE IF NOT EXISTS game_time(uid INTEGER NOT NULL,game TEXT NOT NULL,ms INTEGER DEFAULT 0,ts INTEGER,PRIMARY KEY(uid,game));
      CREATE TABLE IF NOT EXISTS play_stats(uid INTEGER PRIMARY KEY,servers INTEGER DEFAULT 0,joins INTEGER DEFAULT 0,minutes INTEGER DEFAULT 0,friends INTEGER DEFAULT 0,bench INTEGER DEFAULT -1);
      CREATE TABLE IF NOT EXISTS badges_told(uid INTEGER PRIMARY KEY,ids TEXT);
      CREATE TABLE IF NOT EXISTS chat_stats(uid INTEGER PRIMARY KEY,messages INTEGER,gifs INTEGER,pictures INTEGER,night INTEGER,six INTEGER,days INTEGER,day TEXT);
      CREATE TABLE IF NOT EXISTS story_done(uid INTEGER,id INTEGER,ts INTEGER,PRIMARY KEY(uid,id)) WITHOUT ROWID;
      CREATE TABLE IF NOT EXISTS benches(uid INTEGER PRIMARY KEY,score INTEGER NOT NULL,data TEXT NOT NULL,ts INTEGER);
      CREATE TABLE IF NOT EXISTS hand_servers(id INTEGER PRIMARY KEY AUTOINCREMENT,uid INTEGER NOT NULL,name TEXT NOT NULL,address TEXT UNIQUE NOT NULL,app TEXT NOT NULL,about TEXT NOT NULL,link TEXT NOT NULL,ok INTEGER NOT NULL,ts INTEGER);
      CREATE TABLE IF NOT EXISTS ages(uid INTEGER PRIMARY KEY,level INTEGER NOT NULL,france INTEGER NOT NULL,ts INTEGER);
      CREATE TABLE IF NOT EXISTS bench_kept(uid INTEGER,weather TEXT,build TEXT,score INTEGER NOT NULL,data TEXT NOT NULL,ts INTEGER,PRIMARY KEY(uid,weather,build));
      CREATE TABLE IF NOT EXISTS benches_day(uid INTEGER PRIMARY KEY,score INTEGER NOT NULL,data TEXT NOT NULL,ts INTEGER);
      CREATE TABLE IF NOT EXISTS play_keys(hash TEXT PRIMARY KEY,uid INTEGER NOT NULL,ts INTEGER) WITHOUT ROWID;
      CREATE TABLE IF NOT EXISTS visited(uid INTEGER,host INTEGER,joins INTEGER DEFAULT 1,PRIMARY KEY(uid,host)) WITHOUT ROWID;
      CREATE TABLE IF NOT EXISTS looks(uid INTEGER PRIMARY KEY,data TEXT,mime TEXT,banner BLOB);
      CREATE TABLE IF NOT EXISTS clubs(id INTEGER PRIMARY KEY AUTOINCREMENT,owner INTEGER NOT NULL,name TEXT NOT NULL,about TEXT NOT NULL,kind TEXT NOT NULL,public INTEGER NOT NULL,barred INTEGER DEFAULT 0,invites INTEGER DEFAULT 1,
        color TEXT NOT NULL,code TEXT UNIQUE NOT NULL,ts INTEGER,iconmime TEXT,icon BLOB,bannermime TEXT,banner BLOB,version INTEGER DEFAULT 1);
      CREATE TABLE IF NOT EXISTS club_rooms(id TEXT PRIMARY KEY,club INTEGER NOT NULL,name TEXT NOT NULL,cap INTEGER DEFAULT 0,lock INTEGER DEFAULT 0,pos INTEGER DEFAULT 0,grp INTEGER DEFAULT 0,only_for TEXT);
      CREATE TABLE IF NOT EXISTS club_groups(id INTEGER PRIMARY KEY AUTOINCREMENT,club INTEGER NOT NULL,name TEXT NOT NULL,pos INTEGER DEFAULT 0);
      CREATE INDEX IF NOT EXISTS club_zones ON club_groups(club);
      CREATE TABLE IF NOT EXISTS club_roles(id INTEGER PRIMARY KEY AUTOINCREMENT,club INTEGER NOT NULL,name TEXT NOT NULL,color TEXT NOT NULL,rights TEXT NOT NULL,pos INTEGER DEFAULT 0);
      CREATE INDEX IF NOT EXISTS club_ranks ON club_roles(club);
      CREATE TABLE IF NOT EXISTS banners(key TEXT PRIMARY KEY,mime TEXT,pic BLOB,version INTEGER);
      CREATE INDEX IF NOT EXISTS club_channels ON club_rooms(club);
      CREATE TABLE IF NOT EXISTS club_members(club INTEGER,uid INTEGER,role TEXT NOT NULL,ts INTEGER,PRIMARY KEY(club,uid)) WITHOUT ROWID;
      CREATE INDEX IF NOT EXISTS club_of ON club_members(uid);
      CREATE TABLE IF NOT EXISTS club_invites(code TEXT PRIMARY KEY,club INTEGER NOT NULL,uid INTEGER,expires INTEGER,most INTEGER,used INTEGER DEFAULT 0,ts INTEGER);
      CREATE TABLE IF NOT EXISTS club_bans(club INTEGER,uid INTEGER,PRIMARY KEY(club,uid)) WITHOUT ROWID;
      CREATE TABLE IF NOT EXISTS club_reports(club INTEGER,uid INTEGER,reason TEXT,ts INTEGER,PRIMARY KEY(club,uid)) WITHOUT ROWID;
      CREATE TABLE IF NOT EXISTS club_events(id INTEGER PRIMARY KEY AUTOINCREMENT,club INTEGER NOT NULL,name TEXT NOT NULL,about TEXT NOT NULL,place TEXT NOT NULL,room TEXT,at INTEGER NOT NULL,uid INTEGER,told INTEGER DEFAULT 0);
      CREATE INDEX IF NOT EXISTS club_dates ON club_events(club,at);
      CREATE TABLE IF NOT EXISTS club_goers(event INTEGER,uid INTEGER,PRIMARY KEY(event,uid)) WITHOUT ROWID;
      CREATE TABLE IF NOT EXISTS club_emojis(key TEXT PRIMARY KEY,club INTEGER NOT NULL,name TEXT NOT NULL,sticker INTEGER DEFAULT 0,mime TEXT NOT NULL,pic BLOB NOT NULL,uid INTEGER,ts INTEGER);
      CREATE INDEX IF NOT EXISTS club_smiles ON club_emojis(club);
      CREATE TABLE IF NOT EXISTS blocked_hosts(id INTEGER PRIMARY KEY);
      CREATE TABLE IF NOT EXISTS host_identity(id INTEGER PRIMARY KEY,identity TEXT);
      CREATE TABLE IF NOT EXISTS join_tickets(ticket TEXT PRIMARY KEY,session_hash TEXT,host INTEGER,nonce TEXT,expires INTEGER);
      CREATE TABLE IF NOT EXISTS server_plans(uid INTEGER PRIMARY KEY, tier TEXT NOT NULL, extra INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS hosts(id INTEGER PRIMARY KEY AUTOINCREMENT,uid INTEGER,name TEXT,mode TEXT,description TEXT,slots INTEGER,keyhash TEXT UNIQUE,seen INTEGER);
      CREATE VIEW IF NOT EXISTS enabled_hosts AS SELECT h.* FROM hosts h WHERE h.keyhash IS NOT NULL AND h.id NOT IN (SELECT id FROM blocked_hosts) AND (SELECT count(*) FROM hosts earlier WHERE earlier.uid=h.uid AND earlier.keyhash IS NOT NULL AND earlier.id<h.id)<=coalesce((SELECT extra FROM server_plans WHERE uid=h.uid),0);`);
    const columns=conn.prepare('PRAGMA table_info(posts)').all();
    if(!conn.prepare('PRAGMA table_info(play_stats)').all().some(c=>c.name==='bench'))conn.exec('ALTER TABLE play_stats ADD COLUMN bench INTEGER DEFAULT -1');
    for(const name of ['solo','modded','trainer'])if(!conn.prepare('PRAGMA table_info(play_stats)').all().some(c=>c.name===name))conn.exec('ALTER TABLE play_stats ADD COLUMN '+name+' INTEGER NOT NULL DEFAULT 0');
    // The benchmarks' scores follow the rule of today (benchScore), whatever it was when they came.
    for(const table of ['benches','benches_day'])for(const {uid,score,data} of conn.prepare('SELECT uid,score,data FROM '+table).all()){let now=score;try{const d=JSON.parse(data);now=benchScore(d.avg,d.low1)}catch{}if(Number.isSafeInteger(now)&&now!==score)conn.prepare('UPDATE '+table+' SET score=? WHERE uid=?').run(now,uid)}
    if(!conn.prepare('PRAGMA table_info(direct_messages)').all().some(c=>c.name==='edited'))conn.exec('ALTER TABLE direct_messages ADD COLUMN edited INTEGER DEFAULT 0');
    const roomColumns=conn.prepare('PRAGMA table_info(club_rooms)').all();
    for(const [name,type] of [['forum','INTEGER DEFAULT 0'],['about',"TEXT DEFAULT ''"],['emoji',"TEXT DEFAULT ''"],['color',"TEXT DEFAULT ''"],['slow','INTEGER DEFAULT 0'],['perms',"TEXT DEFAULT '{}'"]])if(!roomColumns.some(c=>c.name===name))conn.exec(`ALTER TABLE club_rooms ADD COLUMN ${name} ${type}`);
    // Who sees a lobby in the list: 0 only who is in it, 1 its owner's friends, 2 everyone.
    if(!conn.prepare('PRAGMA table_info(clubs)').all().some(c=>c.name==='game'))conn.exec("ALTER TABLE clubs ADD COLUMN game TEXT NOT NULL DEFAULT 'global'");
    if(!conn.prepare('PRAGMA table_info(hand_servers)').all().some(c=>c.name==='game'))conn.exec("ALTER TABLE hand_servers ADD COLUMN game TEXT NOT NULL DEFAULT 'gta6'");
    if(!conn.prepare('PRAGMA table_info(clubs)').all().some(c=>c.name==='flags'))conn.exec("ALTER TABLE clubs ADD COLUMN flags TEXT NOT NULL DEFAULT ''");
    if(!conn.prepare('PRAGMA table_info(clubs)').all().some(c=>c.name==='adult'))conn.exec('ALTER TABLE clubs ADD COLUMN adult INTEGER NOT NULL DEFAULT 0');
    if(!conn.prepare('PRAGMA table_info(clubs)').all().some(c=>c.name==='lobby'))conn.exec('ALTER TABLE clubs ADD COLUMN lobby INTEGER DEFAULT 0');
    if(!conn.prepare('PRAGMA table_info(looks)').all().some(c=>c.name==='ground'))conn.exec('ALTER TABLE looks ADD COLUMN groundmime TEXT;ALTER TABLE looks ADD COLUMN ground BLOB');
    conn.exec('CREATE TABLE IF NOT EXISTS map_pins(id INTEGER PRIMARY KEY AUTOINCREMENT,uid INTEGER NOT NULL,x INTEGER,y INTEGER,kind TEXT,title TEXT,note TEXT,ok INTEGER DEFAULT 1,ts INTEGER);CREATE TABLE IF NOT EXISTS map_reports(pin INTEGER,uid INTEGER,PRIMARY KEY(pin,uid)) WITHOUT ROWID');
    conn.exec('CREATE TABLE IF NOT EXISTS ban_marks(mark TEXT PRIMARY KEY,uid INTEGER,until INTEGER)');
    if(!conn.prepare('PRAGMA table_info(sessions)').all().some(c=>c.name==='device'))conn.exec('ALTER TABLE sessions ADD COLUMN device TEXT');
    // 1: goes away when everybody left it (lobbiesEnd).
    if(!conn.prepare('PRAGMA table_info(clubs)').all().some(c=>c.name==='brief'))conn.exec('ALTER TABLE clubs ADD COLUMN brief INTEGER DEFAULT 0');
    // Once (29/12/2026, the user): the lobbies made before that follow the same rule. Only what the form made and nobody changed since.
    if(!conn.prepare("SELECT 1 FROM config WHERE id='lobbies'").get()){
      conn.exec("UPDATE clubs SET brief=1 WHERE public=0 AND name LIKE 'Lobby %' AND kind='play' AND coalesce(about,'')='' AND icon IS NULL AND banner IS NULL AND color='#ff3d9a' AND (SELECT count(*) FROM club_rooms r WHERE r.club=clubs.id)=3");
      conn.prepare("INSERT INTO config VALUES('lobbies','1')").run();
    }
    if(!conn.prepare('PRAGMA table_info(clubs)').all().some(c=>c.name==='archived')){conn.exec('ALTER TABLE clubs ADD COLUMN last INTEGER DEFAULT 0;ALTER TABLE clubs ADD COLUMN archived INTEGER DEFAULT 0;ALTER TABLE clubs ADD COLUMN asked INTEGER DEFAULT 0');conn.prepare('UPDATE clubs SET last=?').run(Date.now())}
    if(!conn.prepare('PRAGMA table_info(clubs)').all().some(c=>c.name==='welcome'))conn.exec("ALTER TABLE clubs ADD COLUMN welcome TEXT DEFAULT ''");
    if(!conn.prepare('PRAGMA table_info(clubs)').all().some(c=>c.name==='theme'))conn.exec("ALTER TABLE clubs ADD COLUMN theme TEXT DEFAULT '';ALTER TABLE clubs ADD COLUMN ground BLOB;ALTER TABLE clubs ADD COLUMN groundmime TEXT");
    if(!columns.some(c=>c.name==='reply'))conn.exec('ALTER TABLE posts ADD COLUMN reply INTEGER');
    if(!columns.some(c=>c.name==='welcome'))conn.exec('ALTER TABLE posts ADD COLUMN welcome INTEGER DEFAULT 0');
    if(!columns.some(c=>c.name==='topic'))conn.exec('ALTER TABLE posts ADD COLUMN topic INTEGER');
    if(!columns.some(c=>c.name==='title'))conn.exec('ALTER TABLE posts ADD COLUMN title TEXT');
    if(!columns.some(c=>c.name==='everyone'))conn.exec('ALTER TABLE posts ADD COLUMN everyone INTEGER DEFAULT 0');
    // The accounts made before the official community could be left are in it. New ones choose.
    if(first)conn.exec("INSERT OR IGNORE INTO home_members SELECT id,0 FROM users WHERE role!='banned'");
    conn.exec('CREATE INDEX IF NOT EXISTS threads ON posts(room,topic,id)');
    // The suggestion of Diphool, done with VIceLink 1.4.31 (30/12/2026, the user).
    conn.prepare("UPDATE devblog SET state='done',title=?,body=?,i18n=?,ts=? WHERE state='idea' AND title=?").run('GIF et emojis favoris','Garde tes GIF et tes emojis en favoris avec l’étoile. Ils suivent ton compte sur tous tes appareils.',"{\"en\": [\"Favourite GIFs and emojis\", \"Keep your GIFs and emojis as favourites with the star. They follow your account on all your devices.\"], \"de\": [\"GIFs und Emojis als Favoriten\", \"Behalte GIFs und Emojis mit dem Stern als Favoriten. Sie folgen deinem Konto auf allen Geräten.\"], \"es\": [\"GIF y emojis favoritos\", \"Guarda tus GIF y emojis en favoritos con la estrella. Siguen a tu cuenta en todos tus dispositivos.\"], \"it\": [\"GIF ed emoji preferite\", \"Salva GIF ed emoji tra i preferiti con la stella. Seguono il tuo account su tutti i dispositivi.\"], \"ru\": [\"Избранные GIF и эмодзи\", \"Добавляй GIF и эмодзи в избранное звездой. Они доступны в твоём аккаунте на всех устройствах.\"]}",Date.now(),'Gif\\emoji favori');
    // The first version of the order kept the channels of each person: that order belongs to the place now.
    conn.exec("UPDATE looks SET data=json_remove(data,'$.order.at') WHERE json_type(data,'$.order.at') IS NOT NULL");
    cleanPictures(conn);
    lockOld(conn);
    database=conn;
  }
  return database;
}
// --- Channel messages, locked in the database ---------------------------------------------------------
// The text, the title and the picture of a channel's message are kept locked (AES-256-GCM): the database or a copy of
// it says nothing without messages.key, a file of its own beside it (one key a line, the last one is used). The server
// opens them for those who may see the channel. This is not end to end: private messages are (above).
// Text: "s1.<key's mark>.<iv, seal, text>". Picture: the same in bytes after "VLS1".
let keyRing;
const keyMark=k=>createHash('sha256').update(k).digest('base64url').slice(0,8);
function messageKeys(){
  if(!keyRing){
    const file=join(process.env.VIMP_VISOCIAL_DATA||'data','messages.key');
    if(!existsSync(file))writeFileSync(file,randomBytes(32).toString('base64url')+'\n',{mode:0o600,flag:'wx'});
    const keys=readFileSync(file,'utf8').split(/\s+/).filter(Boolean).map(k=>Buffer.from(k,'base64url'));
    if(!keys.length||keys.some(k=>k.length!==32))throw Error('messages.key cannot be read');
    keyRing={now:keys.at(-1),all:new Map(keys.map(k=>[keyMark(k),k]))};
  }
  return keyRing;
}
function lockBytes(bytes,about){
  const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',messageKeys().now,iv);c.setAAD(Buffer.from(about));
  const body=Buffer.concat([c.update(bytes),c.final()]);return Buffer.concat([iv,c.getAuthTag(),body]);
}
function openBytes(all,mark,about){
  const key=messageKeys().all.get(mark);if(!key)throw Error('no key');
  const d=createDecipheriv('aes-256-gcm',key,all.subarray(0,12));d.setAAD(Buffer.from(about));d.setAuthTag(all.subarray(12,28));
  return Buffer.concat([d.update(all.subarray(28)),d.final()]);
}
const lockText=(text,room,uid)=>text?'s1.'+keyMark(messageKeys().now)+'.'+lockBytes(Buffer.from(text),room+':'+uid).toString('base64url'):text;
function openText(text,room,uid){
  const m=/^s1\.([\w-]{8})\.([\w-]{38,})$/.exec(text||'');if(!m)return text;
  try{return openBytes(Buffer.from(m[2],'base64url'),m[1],room+':'+uid).toString()}catch{return '🔒'}
}
// The message a reply answers: its author and its beginning, as it is now. Deleted: only its number.
function quoteOf(id,room){
  const row=sql("SELECT p.id,p.uid,p.body,p.title,p.welcome,u.name,EXISTS(SELECT 1 FROM media WHERE post=p.id) AS pic FROM posts p JOIN users u ON u.id=p.uid WHERE p.id=? AND p.room=?").get(id,room);
  if(!row)return {id};
  openPost(row,room);return {id,uid:row.uid,name:row.name,text:(row.body||row.title||'').slice(0,240),pic:!!row.pic};
}
const openPost=(row,room)=>{row.title=openText(row.title,room,row.uid);row.body=openText(row.body,room,row.uid);return row};
const lockPicture=bytes=>Buffer.concat([Buffer.from('VLS1'+keyMark(messageKeys().now)),lockBytes(bytes,'picture')]);
function openPicture(bytes){const b=Buffer.from(bytes);return b.toString('latin1',0,4)==='VLS1'?openBytes(b.subarray(12),b.toString('latin1',4,12),'picture'):b}
// Once: what was written before. All or nothing, then the readable remains leave the file.
function lockOld(conn){
  if(conn.prepare("SELECT 1 FROM config WHERE id='locked'").get()){
    const old=join(process.env.VIMP_VISOCIAL_DATA||'data','before-lock.sqlite');
    try{if(statSync(old).mtimeMs<Date.now()-7*86400e3)rmSync(old)}catch{}
    return;
  }
  // A readable copy first, for a week: an older site cannot read a locked database.
  const copy=join(process.env.VIMP_VISOCIAL_DATA||'data','before-lock.sqlite');
  if(!existsSync(copy))conn.prepare('VACUUM INTO ?').run(copy);
  conn.exec('BEGIN IMMEDIATE');
  try{
    const put=conn.prepare('UPDATE posts SET body=?,title=? WHERE id=?'),pic=conn.prepare('UPDATE media SET bytes=? WHERE post=?');
    for(const p of conn.prepare('SELECT id,room,uid,body,title FROM posts').all())put.run(lockText(p.body,p.room,p.uid),lockText(p.title,p.room,p.uid),p.id);
    for(const {post} of conn.prepare('SELECT post FROM media').all())pic.run(lockPicture(Buffer.from(conn.prepare('SELECT bytes FROM media WHERE post=?').get(post).bytes)),post);
    conn.prepare("INSERT INTO config VALUES('locked','1')").run();
    conn.exec('COMMIT');
  }catch(e){conn.exec('ROLLBACK');throw e}
  try{conn.exec('VACUUM; PRAGMA wal_checkpoint(TRUNCATE)')}catch{}
}
// Once: the pictures sent before their traces were taken out. One that cannot be read stays as it is.
function cleanPictures(conn){
  if(conn.prepare("SELECT 1 FROM config WHERE id='pictures'").get())return;
  const tables=[['media','post','mime','bytes'],['profiles','uid','mime','picture'],['looks','uid','mime','banner'],['clubs','id','iconmime','icon'],['clubs','id','bannermime','banner'],['banners','key','mime','pic']];
  for(const [table,key,mime,pic] of tables)for(const {k} of conn.prepare(`SELECT ${key} AS k FROM ${table} WHERE ${pic} IS NOT NULL`).all()){
    const row=conn.prepare(`SELECT ${mime} AS mime,${pic} AS pic FROM ${table} WHERE ${key}=?`).get(k);
    try{const old=Buffer.from(row.pic),clean=withoutTraces(old,row.mime);if(clean.length!==old.length)conn.prepare(`UPDATE ${table} SET ${pic}=? WHERE ${key}=?`).run(clean,k)}catch{}
  }
  conn.prepare("INSERT OR REPLACE INTO config VALUES('pictures','1')").run();
}
const sql=q=>db().prepare(q);
// A photo from a phone says where and when it was taken, and with what. All of that is taken out; only the way up of a
// JPEG stays. The picture itself is not touched. A file that is not built as expected is refused.
function withoutTraces(b,mime){
  if(mime==='image/jpeg'){
    const keep=[b.subarray(0,2)];let at=2,turn=1;
    while(at+4<=b.length){
      check(b[at]===0xff,415);
      const kind=b[at+1];if(kind===0xff){at++;continue}
      if(kind===0xda)break;                       // the picture starts here
      const size=b.readUInt16BE(at+2),end=at+2+size;check(size>=2&&end<=b.length,415);
      if(kind===0xe1&&b.toString('latin1',at+4,at+10)==='Exif\0\0')turn=wayUp(b.subarray(at+10,end))||turn;
      // Kept: the tables of the picture, JFIF, colours (ICC) and Adobe's own mark.
      if(!(kind>=0xe1&&kind<=0xef&&kind!==0xe2&&kind!==0xee||kind===0xfe))keep.push(b.subarray(at,end));
      at=end;
    }
    check(at+4<=b.length,415);
    // To the real end of the picture: phones hide a short film or a second photo behind it.
    let end=at;
    while(end+4<=b.length&&b[end+1]!==0xd9){
      end+=2+b.readUInt16BE(end+2);
      while(end+2<=b.length&&!(b[end]===0xff&&b[end+1]!==0&&b[end+1]!==0xff&&!(b[end+1]>=0xd0&&b[end+1]<=0xd7)))end++;
    }
    if(turn>1)keep.splice(1,0,Buffer.from('ffe10022457869660000'+'49492a0008000000'+'010012010300010000000100000000000000','hex').fill(turn,28,29));
    return Buffer.concat([...keep,b.subarray(at,Math.min(end,b.length-2)+2)]);
  }
  if(mime==='image/png'){
    const keep=[b.subarray(0,8)];let at=8;
    while(at+12<=b.length){
      const end=at+12+b.readUInt32BE(at),kind=b.toString('latin1',at+4,at+8);check(end<=b.length,415);
      if(!['eXIf','tEXt','zTXt','iTXt','tIME'].includes(kind))keep.push(b.subarray(at,end));
      at=end;if(kind==='IEND')break;
    }
    return Buffer.concat(keep);
  }
  if(mime==='image/webp'){
    const keep=[];let at=12;
    while(at+8<=b.length){
      const kind=b.toString('latin1',at,at+4),size=b.readUInt32LE(at+4),end=at+8+size+(size&1);check(at+8+size<=b.length,415);
      const part=Buffer.from(b.subarray(at,Math.min(end,b.length)));
      if(kind==='VP8X')part[8]&=~0x0c;            // no longer says that there is EXIF or XMP
      if(kind!=='EXIF'&&kind!=='XMP ')keep.push(part);
      at=end;
    }
    check(keep.length,415);
    const body=Buffer.concat(keep),head=Buffer.from('RIFF\0\0\0\0WEBP','latin1');head.writeUInt32LE(body.length+4,4);
    return Buffer.concat([head,body]);
  }
  return b;
}
// The "orientation" of a photo, 1 to 8, from its EXIF part.
function wayUp(x){
  if(x.length<14)return 0;
  const little=x.toString('latin1',0,2)==='II',u16=p=>little?x.readUInt16LE(p):x.readUInt16BE(p),u32=p=>little?x.readUInt32LE(p):x.readUInt32BE(p),first=u32(4);
  if(first+2>x.length)return 0;
  for(let n=u16(first),p=first+2;n>0&&p+12<=x.length;n--,p+=12)if(u16(p)===0x112){const v=u16(p+8);return v>=1&&v<=8?v:0}
  return 0;
}
const filmHead=age=>({'Cache-Control':'private, max-age='+age,'X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin','Content-Security-Policy':"default-src 'none'; media-src 'self'; sandbox"});
function imageData(value,max){
  check(typeof value==='string'&&value.length<=Math.ceil(max/3)*4,413);
  const bytes=Buffer.from(value,'base64');
  check(bytes.length>=14&&bytes.length<=max);
  const sig=bytes.subarray(0,12).toString('hex');
  const mime=sig.startsWith('89504e470d0a1a0a')?'image/png':
    sig.startsWith('ffd8ff')?'image/jpeg':
    /^47494638(37|39)61/.test(sig)?'image/gif':
    sig.startsWith('52494646')&&sig.endsWith('57454250')?'image/webp':null;
  check(mime,415);
  return {mime,bytes:withoutTraces(bytes,mime)};
}
function limit(k,n,ms=60000){
  let b=buckets.get(k);
  if(!b||b.until<=Date.now())buckets.set(k,b={until:Date.now()+ms,n:0});
  check(++b.n<=n,429);
}
function write(s,type,text){
  if(s.res.writableLength>262144)return s.res.destroy();
  s.res.write('event: '+type+'\ndata: '+text+'\n\n');
}
const emit=(s,type,data)=>write(s,type,JSON.stringify(data));
// Only the owner and the roles that moderate the channel can call everyone. For the others, @everyone is plain text.
const callsAll=(user,text,room)=>moderates(user,room)&&/(?<![\w@])@everyone(?![\w-])/i.test(text.replace(/```[\s\S]*?```|`[^`]*`/g,''));
// The newest message of each channel, kept in memory: a channel without anything new costs no request.
let tops;
function topOf(room){tops??=new Map(sql('SELECT room,max(id) AS id FROM posts GROUP BY room').all().map(r=>[r.room,r.id]));return tops.get(room)||0}
function unread(user){
  const first=sql("SELECT last FROM seen WHERE uid=? AND room='' AND topic=0").get(user.id);
  const start=first?.last??sql('SELECT coalesce(max(id),0) AS id FROM posts').get().id;
  if(!first)sql("INSERT OR IGNORE INTO seen VALUES(?,'',0,?)").run(user.id,start);
  const read=new Map(sql("SELECT room,topic,last FROM seen WHERE uid=? AND room<>''").all(user.id).map(r=>[r.room+'/'+r.topic,r.last])),out=[];
  const list=[...settings().rooms,...myClubs(user).flatMap(c=>c.rooms)];
  for(const {id:room,cap} of list){
    if(cap||room==='rules'||topOf(room)<=start||!sees(user,room))continue;
    if(forum(room)){
      out.push(...sql(`SELECT p.room,coalesce(p.topic,p.id) AS thread,count(*) AS n,sum(coalesce(p.everyone,0)) AS ping FROM posts p LEFT JOIN seen s ON s.uid=? AND s.room=p.room AND s.topic=coalesce(p.topic,p.id)
        WHERE p.room=? AND p.id>? AND p.uid!=? AND p.id>coalesce(s.last,0) GROUP BY thread`).all(user.id,room,start,user.id));
      continue
    }
    // The page never shows more than 99.
    const last=Math.max(start,read.get(room+'/0')||0);
    if(topOf(room)<=last)continue;
    const {n,ping}=sql('SELECT count(*) AS n,coalesce(sum(everyone),0) AS ping FROM (SELECT everyone FROM posts WHERE room=? AND id>? AND uid!=? ORDER BY id DESC LIMIT 100)').get(room,last,user.id);
    if(n)out.push({room,thread:0,n,ping});
  }
  return out
}
function publish(room,data){const text=JSON.stringify({room,...data});for(const s of streams)if(sees(s.user,room))write(s,'change',text)}
// Who plays: the launcher says it every two minutes with a key ("playkey") that can do nothing else but publish a benchmark,
// which its player agrees to before each one. Who plays is kept in memory only.
// "solo": Story Mode, "vimp": multiplayer. Hidden for who appears offline, or chose not to show it.
const playing=new Map(),playModes=['solo','vimp'];
const playOf=uid=>{const p=playing.get(uid);return p&&p.until>Date.now()&&!lookOf(uid).invisible&&lookOf(uid).play!==false?p.mode:''};
// Any other known game (games.mjs): the application says which one runs, every two minutes. Its time counts for the profile only, never
// for the achievements.
// The game goes by its name, taken from the site's own list (vl-games.js); the applications before 1.4.21 send an id of games.mjs.
const gameNames=(()=>{   // beside this file on a PC, in www on the site; without it, the short list alone
  for(const at of ['./vl-games.js','./www/vl-games.js','../site/vl-games.js'])try{return new Set(Object.keys(JSON.parse(readFileSync(new URL(at,import.meta.url),'utf8').replace(/^[^]*?export default /,'').replace(/;\s*$/,''))))}catch{}
  return new Set(gameList.map(g=>g[1]));
})(),gameIds=new Map(gameList.map(g=>[g[0],g[1]]));
function countTime(uid,game,was){const now=Date.now(),gone=was&&was.mode===game&&was.seen?Math.min(now-was.seen,180000):0;if(gone>0)sql('INSERT INTO game_time(uid,game,ms,ts) VALUES(?,?,?,?) ON CONFLICT(uid,game) DO UPDATE SET ms=ms+excluded.ms,ts=excluded.ts').run(uid,game,gone,now);return now}
function gaming(user,body){
  limit('gaming'+user.id,30);const game=gameIds.get(body.game)||body.game;check(game===''||gameNames.has(game));
  const was=playing.get(user.id),ours=was&&playModes.includes(was.mode)&&was.until>Date.now();if(ours)return {};
  if(!game){if(was)countTime(user.id,was.mode,was);stopsPlaying(user.id);return {}}
  if(lookOf(user.id).play===false)return {};
  playing.set(user.id,{mode:game,until:Date.now()+300000,seen:countTime(user.id,game,was),user});
  if(was?.mode!==game||was.until<=Date.now())presence();
  if(body.icon!==undefined)takeIcon(user,game,body.icon);
  return {icon:!sql('SELECT 1 FROM game_icons WHERE name=? AND (ok=1 OR uid=?)').get(game,user.id)}
}
// The icon of a game: read by the application in the game installed on the PC, never fetched elsewhere. Everybody sees it once the staff
// has the same game, or three accounts sent the very same picture.
function takeIcon(user,game,text){
  const pic=imageData(text,65536);check(pic.mime==='image/png');limit('gameicon'+user.id,20,3600000);
  const hash=createHash('sha256').update(pic.bytes).digest('hex');
  sql('INSERT INTO game_icons(name,uid,hash,pic,ok,ts) VALUES(?,?,?,?,0,?) ON CONFLICT(name,uid) DO UPDATE SET hash=excluded.hash,pic=excluded.pic,ts=excluded.ts').run(game,user.id,hash,pic.bytes,Date.now());
  if(!sql('SELECT 1 FROM game_icons WHERE name=? AND ok=1').get(game)&&(staff(user)||sql('SELECT count(*) AS n FROM game_icons WHERE name=? AND hash=?').get(game,hash).n>=3))sql('UPDATE game_icons SET ok=1 WHERE name=? AND uid=?').run(game,user.id);
}
const gamesOf=uid=>sql('SELECT game,ms FROM game_time WHERE uid=? AND ms>=60000 ORDER BY ms DESC').all(uid).map(r=>[r.game,Math.floor(r.ms/60000)]);
function stopsPlaying(uid){if(playing.delete(uid))presence()}
function playKey(user){
  limit('playkey'+user.id,10,3600000);
  const key=token();sql('INSERT INTO play_keys VALUES(?,?,?)').run(digest(key),user.id,Date.now());
  sql('DELETE FROM play_keys WHERE uid=? AND hash NOT IN (SELECT hash FROM play_keys WHERE uid=? ORDER BY ts DESC LIMIT 5)').run(user.id,user.id);
  return {key};
}
function says(body){
  check(typeof body.key==='string'&&/^[\w-]{43}$/.test(body.key),401);
  const user=sql("SELECT u.id,u.name,u.role FROM play_keys k JOIN users u ON u.id=k.uid WHERE k.hash=? AND u.role!='banned'").get(digest(body.key));
  check(user,401);limit('plays'+user.id,20);
  if(body.bench!==undefined){saveBench(user,{file:body.bench});return {}}
  // The numbers of the achievements, from a launcher whose VIceLink page is closed (1.4.5).
  if(body.stats!==undefined){check(body.stats&&typeof body.stats==='object');saveStats(user.id,body.stats);return {}}
  // The player's card in the launcher: the same numbers as on the profile.
  if(body.card===true){const all=[...achievements(user.id,false)],story=storyDone(user.id);return {name:user.name,score:scoreOf(user.id),done:all.filter(a=>a.done).length+story.length,total:all.length+storyList.length,bench:benchOf(user.id)?.score??-1}}
  check(body.mode===''||playModes.includes(body.mode));
  if(!body.mode){stopsPlaying(user.id);return {}}
  const was=playing.get(user.id);playing.set(user.id,{mode:body.mode,until:Date.now()+300000,user,seen:body.mode==='solo'?countTime(user.id,'solo',was):0});
  if(was?.mode!==body.mode||was.until<=Date.now()){presence();trace(user,'game',body.mode==='solo'?'Jeu lancé : mode Histoire':'Jeu lancé : multijoueur')}
  return {};
}
// The people here: a page open, or a game that runs.
function peopleHere(){
  const here=new Map();
  for(const s of streams)if(!lookOf(s.user.id).invisible)here.set(s.user.id,s.user);
  for(const [id,p] of playing)if(!here.has(id)&&playOf(id))here.set(id,p.user);
  return here;
}
// Busy: chosen by the person, who wants no notification. Away: none of their pages was in front for 15 minutes (visocial.js says it),
// and they neither play nor talk.
// Cut or put out of a voice room by those who look after it (01/01/2027, the user). In memory only: a restart forgets. By room and
// account, until when: who comes back in is still cut, and cannot come back at once after being put out.
const hushed=new Map(),putOut=new Map();
const stillIn=(map,room,uid)=>{const key=room+':'+uid,until=map.get(key);if(until===undefined)return false;if(until>Date.now())return true;map.delete(key);return false};
const maySpeak=(user,room)=>roomMay(user,room,'speak')&&!stillIn(hushed,room,user.id);
const overVoice=(user,p)=>{
  const r=roomFor(p.room);if(!r||r.call||p.user.id===user.id)return false;
  return r.club?clubCan(user,r.club,'moderate')&&clubAbove(user,clubOf(r.club),p.user.id):staff(user)&&(user.role==='admin'||!staff(p.user))
};
function moodOf(uid){
  if(lookOf(uid).busy)return 'busy';
  if(playOf(uid)||[...peers.values()].some(p=>p.user.id===uid))return '';
  let any=false;for(const s of streams)if(s.user.id===uid){any=true;if(!s.away)return ''}
  return any?'away':'';
}
function roster(user){
  const list=new Map(),plays={},moods={};
  for(const [id,u] of peopleHere()){list.set(id,u.name);const mode=playOf(id),mood=moodOf(id);if(mode)plays[u.name]=mode;if(mood)moods[u.name]=mood}
  return {playing:plays,moods,online:[...list.values()],voice:[...peers.values()].filter(p=>sees(user,p.room)).map(({room,id,user,muted,sharing,music,idle})=>({room,id,name:user.name,muted,sharing,...(music?{music:true}:{}),...(idle?{idle:true}:{}),...(maySpeak(user,room)?{}:{quiet:true,...(stillIn(hushed,room,user.id)?{held:true}:{})})}))};
}
// Who is here goes out as differences ("now"), at most once per second when there are many people. The whole list for
// everybody at each arrival would be 60 MB with 2000 people.
let shown=new Map(),shownPlay=new Map(),shownMood=new Map(),told=0,telling;
function presence(){telling??=setTimeout(tellPresence,streams.size>300?Math.max(50,told+1000-Date.now()):25)}
function tellPresence(){
  telling=undefined;told=Date.now();
  const here=peopleHere(),on=[],off=[],voices=new Map(),rooms=[...new Set([...peers.values()].map(p=>p.room))];
  for(const [id,u] of here)if(shown.get(id)!==u.name)on.push({name:u.name,role:u.role,home:Number(inHome(u))});
  for(const [id,name] of shown)if(here.get(id)?.name!==name)off.push(name);
  shown=new Map([...here].map(([id,u])=>[id,u.name]));
  // Who began or ended a game, by name: an empty word for an end.
  const plays={},now=new Map();
  for(const [id,u] of here){const mode=playOf(id);if(mode)now.set(u.name,mode)}
  for(const [name,mode] of now)if(shownPlay.get(name)!==mode)plays[name]=mode;
  for(const name of shownPlay.keys())if(!now.has(name))plays[name]='';
  shownPlay=now;
  // Away or busy, the same way.
  const moods={},felt=new Map();
  for(const [id,u] of here){const mood=moodOf(id);if(mood)felt.set(u.name,mood)}
  for(const [name,mood] of felt)if(shownMood.get(name)!==mood)moods[name]=mood;
  for(const name of shownMood.keys())if(!felt.has(name))moods[name]='';
  shownMood=felt;
  const people=[on.length||off.length?JSON.stringify({on,off}).slice(1,-1):'',Object.keys(plays).length?'"plays":'+JSON.stringify(plays):'',Object.keys(moods).length?'"moods":'+JSON.stringify(moods):''].filter(Boolean).join();
  for(const s of streams){
    // The people in the voice rooms this person may see. The same text serves everybody who sees the same rooms.
    const seen=rooms.filter(r=>sees(s.user,r)),key=seen.join();
    let voice=voices.get(key);
    if(voice===undefined)voices.set(key,voice='"voice":'+JSON.stringify(roster(s.user).voice));
    const parts=[people,voice!==(s.voice??'"voice":[]')&&voice].filter(Boolean);s.voice=voice;
    if(parts.length)write(s,'now','{'+parts.join()+'}')
  }
}
function drop(s){
  if(!streams.delete(s))return;
  peers.delete(s.id);
  s.res.end();
  presence();
}
function serverPlan(uid){
  // Nothing is sold: every account has the same 1024 slots. "premium" is only the word that dedicated servers
  // already released know for 1024. Extra keys are given by the owner, free of charge.
  const row=sql('SELECT p.extra FROM users u LEFT JOIN server_plans p ON p.uid=u.id WHERE u.id=?').get(uid);
  check(row,404);
  return {tier:'premium',override:'auto',slots:1024,keys:1+(row.extra||0)};
}
function session(hash){
  if(hash.startsWith('bot:'))return bots().user(hash);
  return sql('SELECT u.id,u.name,u.role FROM sessions s JOIN users u ON u.id=s.uid WHERE s.hash=? AND expires>?').get(hash,Date.now());
}
setInterval(()=>{if(database)try{eventsDue();lobbiesEnd();clubsSleep()}catch(e){console.error('events',e.message)}},20000).unref?.();
setInterval(()=>{
  for(const [k,v] of buckets)if(v.until<Date.now())buckets.delete(k);
  if(!database)return;
  sql('DELETE FROM join_tickets WHERE expires<=?').run(Date.now());
  sql('DELETE FROM sessions WHERE expires<=?').run(Date.now());
  for(const [id,p] of playing)if(p.until<=Date.now())stopsPlaying(id);
  for(const s of streams){
    if(session(s.hash)?.role!==s.user.role)drop(s);
    else s.res.write(': ping\n\n');
  }
},15000).unref();
import {isIP,isIPv4} from 'node:net';
let lastTurnStatus;
function turnStatus(message,settings=null){
  if(message!==lastTurnStatus)console.info('[VIceLink TURN] '+message);
  lastTurnStatus=message;
  return settings;
}
function relaySettings(){
  const {VISOCIAL_TURN:urls,VISOCIAL_TURN_SECRET:secret,VISOCIAL_TURN_FILE:file}=process.env;
  if(urls&&secret)return turnStatus('Configured via environment',{urls,secret});
  const base=new URL('.',import.meta.url);
  const insideSite=!existsSync(new URL('www/index.html',base))&&(/\/(www|site|public)\/$/i.test(base.pathname)||existsSync(new URL('index.html',base)));
  const options=file?[file]:[...(insideSite?[]:[new URL('visocial-turn.json',base)]),new URL('../visocial-turn.json',base)];
  for(const path of options){
    let cfg;
    try{cfg=JSON.parse(readFileSync(path,'utf8').replace(/^\uFEFF/,''))}
    catch(err){
      if(err.code==='ENOENT')continue;
      return turnStatus('Unreadable or malformed visocial-turn.json ('+(err.code||'JSON')+')');
    }
    if(!isIPv4(cfg?.ip)||typeof cfg.secret!=='string'||!/^[a-f0-9]{64}$/.test(cfg.secret))
      return turnStatus('Invalid IPv4 or secret in visocial-turn.json');
    return turnStatus('Loaded visocial-turn.json (UDP + TCP)',{urls:['udp','tcp'].map(p=>'turn:'+cfg.ip+':3478?transport='+p).join(','),secret:cfg.secret});
  }
  return turnStatus(file?'Missing VISOCIAL_TURN_FILE target':'Missing visocial-turn.json. Start VIceLink-TURN.exe outside www beside the Node server.');
}
relaySettings();
function iceServers(){
  const relay=relaySettings();
  const urls=value=>value.split(',').map(s=>s.trim()).filter(Boolean);
  const ice=[{urls:urls(process.env.VISOCIAL_STUN||'stun:stun.l.google.com:19302,stun:stun.cloudflare.com:3478')}];
  if(relay){
    // A whole day: the relay asks for this key again all along a call, and after an hour it cut the people it carries (30/12).
    const username=Math.floor(Date.now()/1000+86400)+':'+token().slice(0,8);
    ice.push({urls:urls(relay.urls),username,credential:createHmac('sha1',relay.secret).update(username).digest('base64')});
  }
  return ice;
}
// Bans that follow the person: the device (a number the app or the browser gives) and the address. Neither is kept as it is: only
// a mark made with a secret of this site. The marks of the people here stay in memory, a session keeps its device's; a ban writes them.
let markSalt;
const markOf=(kind,value)=>{
  markSalt??=sql("SELECT data FROM config WHERE id='marks'").get()?.data||(sql("INSERT INTO config VALUES('marks',?)").run(token()),sql("SELECT data FROM config WHERE id='marks'").get().data);
  return kind+digest(markSalt+kind+value);
};
const seenMarks=new Map();
const deviceOf=req=>/^[0-9a-f]{64}$/.test(req.headers['x-vl-device']||'')?req.headers['x-vl-device']:'';
const marksOf=(req,ip)=>[markOf('i',ip),...deviceOf(req)?[markOf('d',deviceOf(req))]:[]];
const barred=marks=>marks.some(m=>sql('SELECT 1 FROM ban_marks WHERE mark=? AND (until IS NULL OR until>?)').get(m,Date.now()));
function keepMarks(uid,hash,marks){
  let mine=seenMarks.get(uid);if(!mine){if(seenMarks.size>20000)seenMarks.clear();seenMarks.set(uid,mine=new Set())}
  for(const m of marks)if(!mine.has(m)){if(mine.size>40)mine.clear();mine.add(m);if(m[0]==='d')sql('UPDATE sessions SET device=? WHERE hash=?').run(m,hash)}
}
function barAll(uid){
  const marks=new Set([...seenMarks.get(uid)||[],...sql('SELECT device FROM sessions WHERE uid=? AND device IS NOT NULL').all(uid).map(r=>r.device)]);
  // Never what the team uses too: a shared connection would close the door on them.
  for(const {id} of sql("SELECT id FROM users WHERE role IN ('admin','moderator') UNION SELECT uid FROM panel_team").all())for(const m of [...seenMarks.get(id)||[],...sql('SELECT device FROM sessions WHERE uid=? AND device IS NOT NULL').all(id).map(r=>r.device)])marks.delete(m);
  for(const m of marks)sql('INSERT OR REPLACE INTO ban_marks VALUES(?,?,?)').run(m,uid,m[0]==='i'?Date.now()+90*86400e3:null);
  // Other accounts on the same device leave too.
  for(const m of marks)if(m[0]==='d')for(const {uid:other,hash} of sql('SELECT uid,hash FROM sessions WHERE device=?').all(m)){sql('DELETE FROM sessions WHERE hash=?').run(hash);for(const s of [...streams])if(s.hash===hash)drop(s)}
  return marks.size;
}
// The notes on the map of the game. The first five of a member show at once; the next wait for the owner (29/12/2026, the user).
const mapKinds=['place','view','house','night','plane','boat','gun','car','cash','police','gym','race','secret','meet'];
const mapWaiting=()=>sql('SELECT count(*) AS n FROM map_pins WHERE ok=0').get().n;
const mapList=user=>sql("SELECT p.id,p.uid,u.name,p.x,p.y,p.kind,p.title,p.note,p.ok,p.ts FROM map_pins p JOIN users u ON u.id=p.uid WHERE u.role!='banned' AND (p.ok=1 OR p.uid=? OR ?) ORDER BY p.id DESC LIMIT 3000").all(user.id,Number(user.role==='admin'));
function mapTell(){const waiting=mapWaiting();for(const s of streams)emit(s,'map',s.user.role==='admin'?{waiting}:{})}
function mapWrite(user,body){
  check(user.role!=='banned'&&!viewer(user),403);const {op}=body;
  if(op==='add'){
    check(!sql('SELECT chat FROM restrictions WHERE uid=?').get(user.id)?.chat,403);
    const {x,y,kind}=body,title=typeof body.title==='string'?body.title.trim():'',note_=typeof body.note==='string'?body.note.trim():'';
    check(Number.isInteger(x)&&Number.isInteger(y)&&x>=-10400&&x<=4600&&y>=-9100&&y<=10700&&mapKinds.includes(kind));
    check(plain(title,40,2)&&!title.includes('\n')&&plain(note_,300,0)&&!/https?:|www\.|discord\.gg|vi_[\w-]{43}/i.test(title+' '+note_));
    if(user.role!=='admin'){check(!sql('SELECT 1 FROM map_pins WHERE uid=? AND ts>?').get(user.id,Date.now()-20000),429);limit('mappin'+user.id,20,86400000)}
    check(!sql('SELECT 1 FROM map_pins WHERE uid=? AND title=? AND abs(x-?)<60 AND abs(y-?)<60').get(user.id,title,x,y),409);
    const n=sql('SELECT count(*) AS n FROM map_pins WHERE uid=?').get(user.id).n;check(n<100,409);
    const ok=Number(user.role==='admin'||n<5);
    const id=Number(sql('INSERT INTO map_pins(uid,x,y,kind,title,note,ok,ts) VALUES(?,?,?,?,?,?,?,?)').run(user.id,x,y,kind,title,note_,ok,Date.now()).lastInsertRowid);
    mapTell();return {id,ok:!!ok};
  }
  const pin=sql('SELECT * FROM map_pins WHERE id=?').get(Number(body.id)||0);check(pin,404);
  if(op==='ok'){check(user.role==='admin',403);sql('UPDATE map_pins SET ok=1 WHERE id=?').run(pin.id)}
  else if(op==='drop'){check(pin.uid===user.id||staff(user),403);sql('DELETE FROM map_pins WHERE id=?').run(pin.id);if(pin.uid!==user.id)note(user,'Note de la carte supprimée',pin.title)}
  // Three members who report a note hide it until the owner looks.
  else if(op==='report'){limit('mapreport'+user.id,10,3600000);check(pin.uid!==user.id);sql('INSERT OR IGNORE INTO map_reports VALUES(?,?)').run(pin.id,user.id);if(staff(user)||sql('SELECT count(*) AS n FROM map_reports WHERE pin=?').get(pin.id).n>=3){sql('UPDATE map_pins SET ok=0 WHERE id=?').run(pin.id);sql('DELETE FROM map_reports WHERE pin=?').run(pin.id)}}
  else check(false);
  mapTell();return {};
}
// Who is asking, for the limits only. The site is reached through the proxy of the same machine, which adds the real
// address at the end of X-Forwarded-For: what a visitor wrote before it, or in X-Real-IP, is never believed.
function clientOf(req){
  const near=req.socket.remoteAddress||'';
  if(!/^(::1|(::ffff:)?127\.)/.test(near))return near;
  const last=String(req.headers['x-forwarded-for']||'').split(',').at(-1).trim();
  if(isIP(last))return last;
  return process.env.VISOCIAL_PROXY==='1'&&isIP(req.headers['x-real-ip']||'')?req.headers['x-real-ip']:near;
}
export async function visocial(req,res,path){
  let after=null;
  const send=(data,status=200)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(data));if(after&&status===200){const done=after;after=null;try{done()}catch(e){console.error('journal',e.message)}}};
  try{
    const action=path.slice('/api/visocial/'.length);
    const get=req.method==='GET';
    check(get||req.method==='POST',405);
    const ip=clientOf(req);
    limit('all'+ip,1200);
    if(action==='link-back'){limit('linkback'+ip,20);return await links().come(req,res)}
    if(get&&action==='voice-check'){
      res.setHeader('Cache-Control','no-store');
      const configured=!!relaySettings();
      const status=configured?'configured':lastTurnStatus.startsWith('Missing')?'missing':lastTurnStatus.startsWith('Invalid')?'invalid':'unreadable';
      return send({version:1,status});
    }
    if(['bootstrap','verify','registry'].includes(action)){
      check(!get,405);
      const key=/^Bearer (vi_[\w-]{43})$/.exec(req.headers.authorization||'')?.[1];
      check(key,401);
      const host=sql('SELECT id,uid,name,mode,description,slots FROM enabled_hosts WHERE keyhash=? AND id NOT IN (SELECT id FROM blocked_hosts)').get(digest(key));
      check(host,403);
      if(action==='registry'){
        const rows=sql('SELECT DISTINCT identity FROM host_identity JOIN enabled_hosts USING(id) WHERE keyhash IS NOT NULL AND id NOT IN (SELECT id FROM blocked_hosts)').all();
        res.writeHead(200,{'Content-Type':'text/plain','Cache-Control':'no-store'});
        return res.end(['VIKEYS1',...rows.map(r=>digest(r.identity)),'OK'].join('\n'));
      }
      if(action==='verify'){
        const ticket=req.headers['x-vi-ticket'],nonce=req.headers['x-vi-challenge'];
        check(/^[\w-]{43}$/.test(ticket)&&/^[a-f0-9]{32}$/.test(nonce),400);
        const row=sql('DELETE FROM join_tickets WHERE ticket=? AND host=? AND nonce=? AND expires>? RETURNING session_hash')
          .get(digest(ticket),host.id,nonce,Date.now());
        const account=row&&session(row.session_hash);
        check(account&&account.role!=='banned',403);
        sql('INSERT INTO visited(uid,host) VALUES(?,?) ON CONFLICT(uid,host) DO UPDATE SET joins=joins+1').run(account.id,host.id);
        res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'});
        return res.end(['VIUSER1',account.id,account.name,'OK'].join('\n'));
      }
      if(req.headers['x-vi-release']==='1'){
        const identity=req.headers['x-vi-identity'];
        check(/^[a-f0-9]{128}$/i.test(identity),400);
        const proof=req.headers['x-vi-proof'];
        check(/^[a-f0-9]{128}$/i.test(proof),403);
        const point=Buffer.from(identity,'hex');
        let verified=false;
        try{
          const publicKey=createPublicKey({format:'jwk',key:{kty:'EC',crv:'P-256',
            x:point.subarray(0,32).toString('base64url'),y:point.subarray(32).toString('base64url')}});
          verified=verify('sha256',Buffer.from('VIceLink register v1:'+key),
            {key:publicKey,dsaEncoding:'ieee-p1363'},Buffer.from(proof,'hex'));
        }catch{}
        check(verified,403);
        const pub=identity.toLowerCase();
        check(!sql('SELECT id FROM host_identity WHERE (identity=? AND id<>?) OR (id=? AND identity<>?)').get(pub,host.id,host.id,pub),403);
        sql('INSERT OR IGNORE INTO host_identity VALUES(?,?)').run(host.id,pub);
        sql('DELETE FROM join_tickets WHERE host=?').run(host.id);
      }
      sql('UPDATE hosts SET seen=? WHERE id=?').run(Date.now(),host.id);
      res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8'});
      // Release servers must distinguish a configured capacity from the account entitlement.
      if(req.headers['x-vi-release']==='1'&&req.headers['x-vi-limits']==='1'){
        const plan=serverPlan(host.uid);
        // Earlier VIMP2 binaries reject any free limit other than 64.
        return res.end(['VIMP2',host.name,host.mode,host.description,host.slots,host.id,plan.tier,plan.slots,'OK'].join('\n'));
      }
      return res.end(['VIMP1',host.name,host.mode,host.description,Math.min(host.slots,serverPlan(host.uid).slots),...(req.headers['x-vi-release']==='1'?[host.id]:[]),'OK'].join('\n'));
    }
    const local=/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host||'');
    const cookie=local?'visocial':'__Host-vimpVISocial';
    // A bot comes with its key, never with a cookie, and only for its own few actions.
    const badge=req.headers.authorization,robot=badge!==undefined;
    const hash=robot?'bot:'+digest(/^Bot (vb_[\w-]{43})$/.exec(badge)?.[1]||''):digest(req.headers.cookie?.split(/;\s*/).find(x=>x.startsWith(cookie+'='))?.slice(cookie.length+1)||'');
    if(robot){limit('robot'+ip,600);const bot=session(hash);check(bot,401);limit('robots'+bot.id,300);check(botActions[get?'get':'post'].includes(action),403);bots().used(bot.id)}
    let body={};
    if(!get&&(action==='mod-piece'||action==='big-piece'||action==='dm-piece')){
      check(req.headers['content-type']==='application/octet-stream'&&req.headers['x-vimp']==='visocial'&&(!req.headers['sec-fetch-site']||req.headers['sec-fetch-site']==='same-origin'),403);
      if(req.headers.origin)check(process.env.VISOCIAL_ORIGIN?req.headers.origin===process.env.VISOCIAL_ORIGIN:req.headers.origin===(local?'http://':'https://')+req.headers.host,403);
      const sender=session(hash);check(sender,401);check(!viewer(sender)&&sender.role!=='banned',403);limit('modpiece'+sender.id,200);
      if(action==='dm-piece')return send(await dmFiles().piece(sender.id,new URL(req.url,'http://localhost').searchParams,req));
      return send(await (action==='big-piece'?films():shelf()).piece(sender,new URL(req.url,'http://localhost').searchParams,req));
    }
    if(!get){
      check(/^application\/json\b/.test(req.headers['content-type']||'') && (robot||req.headers['x-vimp']==='visocial')
        && (!req.headers['sec-fetch-site']||req.headers['sec-fetch-site']==='same-origin'),403);
      if(req.headers.origin)check(process.env.VISOCIAL_ORIGIN?req.headers.origin===process.env.VISOCIAL_ORIGIN:req.headers.origin===(local?'http://':'https://')+req.headers.host,403);
      const large=['post','profile','look','club','art','mod','admin','bots'].includes(action);
      if(large&&Number(req.headers['content-length']||0)>24000){
        const sender=session(hash);check(sender,401);limit('upload'+sender.id,10);
      }
      const maxBody=large&&session(hash)?7020000:action==='panel'&&session(hash)?160000:24000;
      const chunks=[];let size=0;
      for await(const chunk of req){size+=chunk.length;check(size<=maxBody,413);chunks.push(chunk)}
      try{body=JSON.parse(Buffer.concat(chunks).toString())}catch{check(false)}
      check(body&&typeof body==='object');
    }
    if(!get&&action==='playing'){limit('playing'+ip,120);return send(says(body))}
    // Several accounts in one browser (5): the one in use has its cookie, the others wait in a second one, as out of reach of the page as the first.
    const others=(req.headers.cookie?.split(/;\s*/).find(x=>x.startsWith(cookie+'s='))?.slice(cookie.length+2)||'').split('~').filter(x=>/^[\w-]{43}$/.test(x)).slice(0,4).map(secret=>({secret,user:session(digest(secret))})).filter(x=>x.user&&x.user.role!=='banned');
    const oneCookie=(name,value)=>name+'='+value+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+(value?604800:0)+(local?'':'; Secure');
    const setCookie=(value,rest=others)=>{
      // Signed out of one: the next one takes its place.
      if(!value&&rest.length){value=rest[0].secret;rest=rest.slice(1)}
      res.setHeader('Set-Cookie',[oneCookie(cookie,value),oneCookie(cookie+'s',rest.map(x=>x.secret).join('~'))])
    };
    const secretNow=()=>req.headers.cookie.split(/;\s*/).find(x=>x.startsWith(cookie+'=')).slice(cookie.length+1);
    if(get&&action==='accounts'){
      limit('accounts'+ip,120);const now=session(hash);
      return send(others.filter(x=>x.user.id!==now?.id).map(({user:u})=>({id:u.id,name:u.name,unread:sql('SELECT count(*) AS n FROM direct_messages WHERE recipient=? AND seen=0').get(u.id).n})))
    }
    if(!get&&['switch','signoff'].includes(action)){
      limit('switch'+ip,60);const now=session(hash),to=others.find(x=>x.user.id===body.id),rest=others.filter(x=>x.user.id!==body.id&&x.user.id!==now?.id);check(to,404);
      if(action==='signoff'){sql('DELETE FROM sessions WHERE hash=?').run(digest(to.secret));for(const s of [...streams])if(s.hash===digest(to.secret))drop(s);
        res.setHeader('Set-Cookie',oneCookie(cookie+'s',rest.map(x=>x.secret).join('~')));return send({})}
      check(to.user.role==='admin'||!barred(marksOf(req,ip)),403);
      setCookie(to.secret,now?[{secret:secretNow()},...rest]:rest);return send({})
    }
    if(!get&&action==='password'){
      const current=session(hash);check(current,401);limit('password'+current.id,5);
      const {old,next}=body,box=dmKeyOf(current.id);
      check(!box||keyFields(body.keys)&&body.keys.id===box.id,409);   // the private key is locked again with the new password
      check(typeof old==='string'&&old.length<=128&&typeof next==='string'&&next.length>=12&&next.length<=128&&old!==next);
      const row=sql('SELECT salt,pw FROM users WHERE id=?').get(current.id);
      const salt=token();
      check(busy<2,429);busy++;
      try{
        check(timingSafeEqual(row.pw,await passwordHash(old,row.salt)),401);
        const pw=await passwordHash(next,salt);
        check(session(hash)&&sql('UPDATE users SET salt=?,pw=? WHERE id=? AND salt=?').run(salt,pw,current.id,row.salt).changes,409);
        if(box)sql('UPDATE dm_keys SET box=?,salt=? WHERE id=? AND uid=?').run(body.keys.box,body.keys.salt,box.id,current.id);
        sql('DELETE FROM sessions WHERE uid=?').run(current.id);sql('DELETE FROM play_keys WHERE uid=?').run(current.id);stopsPlaying(current.id);
        for(const s of streams)if(s.user.id===current.id)drop(s);
        setCookie('');trace(current,'accounts','Mot de passe changé');return send({});
      }finally{busy--}
    }
    if(!get&&['signup','login'].includes(action)){
      limit('auth'+ip,15);
      const name=typeof body.name==='string'?body.name.trim():'',password=body.password;
      const signup=action==='signup';
      const address=String(signup?body.email:name).trim().toLowerCase();
      const email=signup||name.includes('@');
      if(signup)check(typeof body.email==='string');
      const owner=signup&&name.toLowerCase()===ownerLow;
      if(owner)check(name===ownerName&&typeof body.activation==='string',403);
      if(email)check(address.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address));
      if(signup||!email)check(/^[a-zA-Z0-9_.-]{3,24}$/.test(name));
      if(signup)check(name.toLowerCase()!=='everyone',409);
      check(typeof password==='string'&&password.length>=12&&password.length<=128);
      // Ten tries for one person on one account. Many addresses together get more, so that nobody can lock somebody out.
      limit('name'+digest(name.toLowerCase())+ip,10);limit('names'+digest(name.toLowerCase()),60);
      check(!signup||!barred(marksOf(req,ip)),403);
      const account=signup?null:email?sql('SELECT * FROM users WHERE email=?').get(digest(address)):sql('SELECT * FROM users WHERE name=?').get(name);
      const salt=account?.salt||token();
      check(busy<2,429);
      let pw;busy++;
      try{pw=await passwordHash(password,salt)}finally{busy--}
      let uid;
      if(action==='signup'){
        limit('new'+ip,5,3600000);
        if(owner){
          const activation=JSON.parse(sql("SELECT data FROM config WHERE id='owner'").get()?.data||'null');
          check(activation&&activation.expires>Date.now()&&activation.hash===digest(body.activation),403);
        }
        const row=sql('INSERT OR IGNORE INTO users(name,email,salt,pw,role) VALUES(?,?,?,?,?)').run(name,digest(address),salt,pw,owner?'admin':'member');
        if(owner&&row.changes)sql("DELETE FROM config WHERE id='owner'").run();
        check(row.changes,409);uid=row.lastInsertRowid;
        // A page from before 1.4.1 has no card to join with: its new accounts are in, as they were.
        if(owner||body.home!==false)joinsHome(uid);
      }else{
        if(account&&!timingSafeEqual(account.pw,pw))trace(account,'accounts','Connexion refusée','mauvais mot de passe');
        check(account&&timingSafeEqual(account.pw,pw)&&sql("SELECT id FROM users WHERE id=? AND salt=? AND role!='banned'").get(account.id,salt),401);uid=account.id;
        check(account.role==='admin'||!barred(marksOf(req,ip)),403);
      }
      const secret=token(),now=session(hash),rest=others.filter(x=>x.user.id!==Number(uid)&&x.user.id!==now?.id);
      if(body.add===true&&now&&now.id!==Number(uid)){check(rest.length<4,409);rest.unshift({secret:secretNow()})}
      sql('INSERT INTO sessions(hash,uid,expires) VALUES(?,?,?)').run(digest(secret),uid,Date.now()+604800000);
      keepMarks(Number(uid),digest(secret),marksOf(req,ip));
      setCookie(secret,rest);
      trace(sql('SELECT id,name FROM users WHERE id=?').get(uid),'accounts',action==='signup'?'Compte créé':'Connexion');
      return send({ok:true});
    }
    const user=session(hash);
    // Somebody barred sees nothing; an account opened on a barred device closes.
    if(user&&!robot){
      if(!get)keepMarks(user.id,hash,marksOf(req,ip));else keepMarks(user.id,hash,[markOf('i',ip)]);
      if(!get&&user.role!=='admin'&&deviceOf(req)&&barred([markOf('d',deviceOf(req))])){sql('DELETE FROM sessions WHERE hash=?').run(hash);for(const s of [...streams])if(s.hash===hash)drop(s);check(false,403)}
    }else check(!['state','messages','events','clubs'].includes(action)||!barred([markOf('i',ip)]),403);
    if(user&&!get)after=()=>traceOf(user,action,body);
    // A visitor only looks. What stays possible: their own session and password, read marks, joining a game server.
    check(get||!viewer(user)||['logout','password','devices','erase','seen','leave','away','ticket','stats','playkey','gaming','order','favs'].includes(action),403);
    if(get&&action==='scores'){
      const names=new URL(req.url,'http://localhost').searchParams.getAll('name').slice(0,60),scores={};
      for(const name of new Set(names)){const row=sql('SELECT id,name FROM users WHERE name=?').get(name);if(row&&lookOf(row.id).points!==false)scores[row.name]=scoreOf(row.id)}
      return send(scores);
    }
    if(get&&action==='handservers'){limit('handservers'+ip,60);res.setHeader('Cache-Control','private, no-store');return send(await handList(user))}
    if(get&&action==='benchcards'){limit('benchcards'+ip,60);res.setHeader('Cache-Control','public, max-age=60');return send(benchCards())}
    if(get&&['profile','avatar','banner','image'].includes(action)){
      const params=new URL(req.url,'http://localhost').searchParams;
      let file;
      if(action==='image'){
        const id=Number(params.get('id'));
        const post=sql('SELECT room FROM posts WHERE id=?').get(id);
        check(post&&sees(user,post.room),404);
        file=sql('SELECT mime,bytes FROM media WHERE post=?').get(id);if(file)try{file.bytes=openPicture(file.bytes)}catch{check(false,404)}
      }else{
        const profile=sql('SELECT u.id,u.name,u.role,p.bio,p.mime,(SELECT theme FROM covers WHERE uid=u.id) AS theme FROM users u LEFT JOIN profiles p ON p.uid=u.id WHERE u.name=?').get(params.get('name'));
        check(profile,404);
        if(action==='profile'){
          const {dm,invisible,busy,ui,order,play,receipts,ground,...look}=lookOf(profile.id);
          profile.look=look;
          profile.achievements=achievements(profile.id,user?.id===profile.id);
          profile.story=storyDone(profile.id);
          if(look.stats!==false||user?.id===profile.id)profile.stats=statsOf(profile.id);
          profile.bench=benchOf(profile.id);profile.benchDay=benchOf(profile.id,'day');
          // The points are shown or not, as their owner wants; they always see their own.
          if(look.points!==false||user?.id===profile.id)profile.score=scoreOf(profile.id);
          profile.linked=links().rows(profile.id);
          profile.playing=playOf(profile.id);profile.online=!invisible&&(!!profile.playing||[...streams].some(s=>s.user.id===profile.id));profile.here=profile.online?moodOf(profile.id)||'on':'';
          if(user?.role==='admin'||user?.role==='moderator'&&!staff(profile))profile.restrictions=sql('SELECT chat,voice FROM restrictions WHERE uid=?').get(profile.id)||{};
          return send(profile);
        }
        if(action==='banner')file=sql('SELECT mime,banner AS bytes FROM looks WHERE uid=?').get(profile.id);
        else if(!profile.mime)return res.writeHead(204,{'Cache-Control':'private, max-age=60'}).end();
        else file=sql('SELECT mime,picture AS bytes FROM profiles WHERE uid=?').get(profile.id);
      }
      check(file?.bytes,404);
      const film=bigRef(file.bytes);if(film)return films().serve(film,req,res,filmHead(action==='banner'?60:86400));
      res.writeHead(200,{'Content-Type':file.mime,'Cache-Control':action==='avatar'||action==='banner'?'private, max-age=60':'private, no-store','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin','Content-Security-Policy':"default-src 'none'; sandbox"});
      return res.end(file.bytes);
    }
    if(get&&action==='ground'){
      check(user,401);const file=sql('SELECT groundmime AS mime,ground AS bytes FROM looks WHERE uid=?').get(user.id);check(file?.bytes,404);
      res.writeHead(200,{'Content-Type':file.mime,'Cache-Control':'private, max-age=86400','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin','Content-Security-Policy':"default-src 'none'; sandbox"});
      return res.end(file.bytes);
    }
    if(get&&action==='home-ground'){
      const kept=JSON.parse(sql("SELECT data FROM config WHERE id='home-ground'").get()?.data||'null');check(kept,404);
      res.writeHead(200,{'Content-Type':kept.mime,'Cache-Control':'public, max-age=86400','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin','Content-Security-Policy':"default-src 'none'; sandbox"});
      return res.end(Buffer.from(kept.data,'base64'));
    }
    if(get&&['club-icon','club-banner','club-ground'].includes(action)){
      const params=new URL(req.url,'http://localhost').searchParams,club=clubOf(Number(params.get('id'))||0),key=action.slice(5);
      check(club&&(club.public||clubRole(user,club.id)||user?.role==='admin'||findInvite(params.get('code'))?.club===club),404);
      const file=sql(`SELECT ${key}mime AS mime,${key} AS bytes FROM clubs WHERE id=?`).get(club.id);
      check(file?.bytes,404);
      const film=bigRef(file.bytes);if(film)return films().serve(film,req,res,filmHead(86400));
      res.writeHead(200,{'Content-Type':file.mime,'Cache-Control':'private, max-age=600','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin','Content-Security-Policy':"default-src 'none'; sandbox"});
      return res.end(file.bytes);
    }
    // The key is long and random, and only stands in messages: who reads one sees its picture, wherever it was made.
    if(get&&action==='smile'){
      const file=sql('SELECT mime,pic FROM club_emojis WHERE key=?').get(new URL(req.url,'http://localhost').searchParams.get('key')||'');check(file,404);
      res.writeHead(200,{'Content-Type':file.mime,'Cache-Control':'private, max-age=604800, immutable','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin','Content-Security-Policy':"default-src 'none'; sandbox"});
      return res.end(file.pic);
    }
    if(get&&action==='game-icon'){
      const name=(new URL(req.url,'http://localhost').searchParams.get('name')||'').slice(0,80),me=user,r=sql('SELECT pic FROM game_icons WHERE name=? AND ok=1').get(name)||me&&sql('SELECT pic FROM game_icons WHERE name=? AND uid=?').get(name,me.id);
      check(r,404);res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'private, max-age=3600','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"});return res.end(r.pic)
    }
    if(get&&action==='games')return send(gameList);   // for visitors too: a public profile shows the game
    if(get&&['mods','mod-picture','mod-file','mod-shot'].includes(action)){
      const params=new URL(req.url,'http://localhost').searchParams;
      if(action==='mods'){res.setHeader('Cache-Control','private, no-store');return send(shelf().list(user,params))}
      if(action==='mod-file'){limit('modfile'+ip,60);return shelf().download(user,params.get('id'),req,res)}
      const file=action==='mod-shot'?shelf().shot(user,params.get('id')):shelf().picture(user,params.get('id'));
      res.writeHead(200,{'Content-Type':file.mime,'Cache-Control':'private, max-age=600','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin','Content-Security-Policy':"default-src 'none'; sandbox"});
      return res.end(file.pic);
    }
    if(get&&action==='art'){
      const key=new URL(req.url,'http://localhost').searchParams.get('key'),place=artPlace(key);
      check(place&&seesArt(user,place),404);
      const file=sql('SELECT mime,pic FROM banners WHERE key=?').get(key);check(file,404);
      const film=bigRef(file.pic);if(film)return films().serve(film,req,res,filmHead(86400));
      res.writeHead(200,{'Content-Type':file.mime,'Cache-Control':'private, max-age=86400','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin','Content-Security-Policy':"default-src 'none'; sandbox"});
      return res.end(file.pic);
    }
    if(get&&(action==='clubs'||action==='club')){
      const params=new URL(req.url,'http://localhost').searchParams;
      res.setHeader('Cache-Control','private, no-store');
      if(params.has('invite'))limit('invite'+ip,40);
      return send(action==='clubs'?clubList(user,params):clubRead(user,params));
    }
    if(get&&action==='widget'){
      const {online,voice}=roster(null);
      const rooms=settings().rooms.filter(r=>r.cap&&allowed(null,r.id)).map(({id,name,cap})=>({
        id,name,cap,count:voice.filter(p=>p.room===id).length
      }));
      return send({online:online.length,playing:[...playing.keys()].filter(id=>playOf(id)==='vimp').length,rooms});
    }
    if(get&&action==='site')return send(publicSite(user));
    if(get&&action==='state')return send({...user?{worth:Object.fromEntries(achievements(user.id,false).map(a=>[a.id,a.points]))}:{},...user?.role==='admin'?{welcome:settings().welcome||null,mapWaiting:mapWaiting(),clubsAsked:clubsAsked()}:{},snow:siteData().snow,theme:false,mods:user?modNews(user):null,friends:user?friendList(user.id):[],looks:allLooks(),bots:bots().names(),panel:opensPanel(user)?panelRights(user):[],unread:user?unread(user):[],members:user?sql("SELECT name,role,EXISTS(SELECT 1 FROM home_members WHERE uid=id) AS home FROM users WHERE role!='banned' ORDER BY name COLLATE NOCASE").all():[],giphy:giphyKey,reactions,user:user?{...user,dm:lookOf(user.id).dm,invisible:lookOf(user.id).invisible,play:lookOf(user.id).play!==false,receipts:lookOf(user.id).receipts!==false,points:lookOf(user.id).points!==false,busy:!!lookOf(user.id).busy,stats:lookOf(user.id).stats!==false,ground:lookOf(user.id).ground||0,ui:lookOf(user.id).ui,order:lookOf(user.id).order||null,favs:lookOf(user.id).favs||null}:null,...view(user),...roster(user)});
    if(get&&action==='reactionNames'){
      const params=new URL(req.url,'http://localhost').searchParams,room=params.get('room'),id=Number(params.get('id'));
      check(user&&sees(user,room)&&!roomFor(room).cap,403);
      check(Number.isSafeInteger(id)&&id>0);
      return send(sql('SELECT u.name FROM reactions r JOIN posts p ON p.id=r.post JOIN users u ON u.id=r.uid WHERE p.room=? AND r.post=? AND r.emoji=? ORDER BY u.name COLLATE NOCASE LIMIT 50').all(room,id,params.get('emoji')).map(x=>x.name))
    }
    if(get&&action==='messages'){
      const params=new URL(req.url,'http://localhost').searchParams,room=params.get('room');
      check(sees(user,room)&&!roomFor(room).cap,403);
      const topic=Number(params.get('topic')||0);
      check(Number.isSafeInteger(topic)&&topic>=0&&(!topic||forum(room)));
      if(topic&&!sql('SELECT id FROM posts WHERE room=? AND id=? AND topic IS NULL').get(room,topic))return send([]);
      if(forum(room)&&!topic){
        const limit=Number(params.get('limit')||60);
        check(Number.isSafeInteger(limit)&&limit>=1&&limit<=3000);
        const heads=sql(`SELECT p.id,p.title,p.body,p.everyone,p.uid,u.name,u.role,p.ts,
          coalesce((SELECT CASE WHEN mime GLOB 'video/*' THEN 'video' ELSE 1 END FROM media WHERE post=p.id),0) AS image,
          count(r.id) AS replies,coalesce(max(r.ts),p.ts) AS activity
          FROM posts p JOIN users u ON p.uid=u.id LEFT JOIN posts r ON r.topic=p.id AND r.room=p.room
          WHERE p.room=? AND p.topic IS NULL GROUP BY p.id ORDER BY activity DESC,p.id DESC LIMIT ?`).all(room,limit);
        const marks=sql('SELECT emoji,count(*) AS n,max(uid=?) AS mine FROM reactions WHERE post=? GROUP BY emoji');
        const club=clubOf(roomFor(room).club||0);
        for(const row of heads){openPost(row,room).reactions=marks.all(user?.id||0,row.id);if(club)row.role=club.members.get(row.uid)||'member'}
        return send(heads)
      }
      const before=Number(params.get('before')||Number.MAX_SAFE_INTEGER);
      check(Number.isSafeInteger(before));
      const rows=sql(`SELECT p.id,p.title,p.everyone,p.welcome,p.reply,p.uid,u.name,u.role,p.body,p.ts,coalesce((SELECT CASE WHEN mime GLOB 'video/*' THEN 'video' ELSE 1 END FROM media WHERE post=p.id),0) AS image FROM posts p JOIN users u ON p.uid=u.id WHERE room=? AND p.id<? AND (p.topic IS ? OR p.id=?) ORDER BY p.id DESC LIMIT 60`).all(room,before,topic||null,topic).reverse();
      const counts=sql('SELECT emoji,count(*) AS n,max(uid=?) AS mine FROM reactions WHERE post=? GROUP BY emoji');
      const club=clubOf(roomFor(room).club||0);
      for(const row of rows){openPost(row,room).reactions=counts.all(user?.id||0,row.id);if(row.welcome)row.card={theme:sql('SELECT theme FROM covers WHERE uid=?').get(row.uid)?.theme||0,banner:lookOf(row.uid).banner};if(row.reply)row.quote=quoteOf(row.reply,room);delete row.reply;if(club)row.role=club.members.get(row.uid)||'member'}
      return send(rows);
    }
    check(user,401);
    if(robot){
      res.setHeader('Cache-Control','private, no-store');
      if(action==='me')return send(bots().me(user));
      if(action==='members')return send(bots().members(user,new URL(req.url,'http://localhost').searchParams.get('club')));
      if(action==='commands')return send(bots().commands(user,body));
    }
    if(action==='bots'){
      res.setHeader('Cache-Control','private, no-store');check(user.role!=='banned'&&!viewer(user),403);
      return send(get?bots().read(user,new URL(req.url,'http://localhost').searchParams):bots().write(user,body));
    }
    if(action==='panel'){
      res.setHeader('Cache-Control','private, no-store');
      if(get&&new URL(req.url,'http://localhost').searchParams.has('journal')){limit('journal'+user.id,120);return send(journal(user,new URL(req.url,'http://localhost').searchParams))}
      if(get)return send(panelRead(user,new URL(req.url,'http://localhost').searchParams));
      limit('panel'+user.id,90);
      db().exec('BEGIN IMMEDIATE');
      try{panelWrite(user,body);db().exec('COMMIT')}catch(e){db().exec('ROLLBACK');config=null;throw e}
      return send({});
    }
    if(action==='suggest'){
      if(get)return send(sql('SELECT id,title,body AS text,ts FROM suggestions WHERE uid=? ORDER BY id DESC').all(user.id));
      if(body.op==='withdraw'){
        check(sql('DELETE FROM suggestions WHERE id=? AND uid=?').run(Number(body.id)||0,user.id).changes,404);return send({});
      }
      check(!sql('SELECT chat FROM restrictions WHERE uid=?').get(user.id)?.chat,403);
      check(plain(body.title,90,3)&&!body.title.includes('\n')&&plain(body.text,1200,10));
      check(sql('SELECT count(*) AS n FROM suggestions WHERE uid=?').get(user.id).n<5,409);
      limit('suggest'+user.id,10,3600000);
      sql('INSERT INTO suggestions(uid,title,body,ts) VALUES(?,?,?,?)').run(user.id,body.title.trim(),body.text.trim(),Date.now());
      return send({});
    }
    if(!get&&action==='art'){paintArt(user,body);return send({})}
    if(get&&action==='lobbies'){res.setHeader('Cache-Control','private, no-store');limit('lobbies'+user.id,60);return send(lobbyList(user))}
    if(!get&&action==='mod')return send(shelf().write(user,body));
    if(!get&&action==='friend')return send(friendWrite(user,body));
    if(!get&&action==='arrange'&&body.place===0){homeMove(user,body);return send({})}
    if(!get&&(action==='club'||action==='arrange')){
      const wish=action==='arrange'?{...body,op:'move',id:body.place}:body;
      db().exec('BEGIN IMMEDIATE');
      try{const done=clubWrite(user,wish);db().exec('COMMIT');return send(done)}catch(e){db().exec('ROLLBACK');clubs.clear();homeKept=undefined;throw e}
    }
    if(!get&&action==='handserver')return send(handWrite(user,body));
    if(action==='link'){res.setHeader('Cache-Control','private, no-store');return send(get?links().read(user):await links().write(user,body))}
    // A call refused: the one who rings is told.
    if(!get&&action==='refuse'){const two=callRoom(String(body.room))?.call;check(two&&mayCall(user,two));limit('refuse'+user.id,20);const other=two.find(n=>n!==user.id);for(const s of streams)if(s.user.id===other||s.user.id===user.id)emit(s,'refused',{room:body.room,by:user.id});return send({})}
    if(!get&&action==='age')return send(sayAge(user,body));
    if(!get&&action==='ownserver'){
      check(user.role==='admin',403);check(/^\d{1,3}(?:\.\d{1,3}){3}:\d{1,5}$/.test(body.address)&&typeof body.on==='boolean');
      const d=siteData();d.ownServers=(d.ownServers||[]).filter(a=>a!==body.address);if(body.on)d.ownServers.push(body.address);check(d.ownServers.length<=50);saveSite(d);return send({});
    }
    if(action==='map'){
      if(get){res.setHeader('Cache-Control','private, no-store');limit('map'+user.id,60);return send(mapList(user))}
      return send(mapWrite(user,body));
    }
    if(!get&&action==='favs'){
      limit('favs'+user.id,120);saveLook(user,{favs:body.favs});
      const favs=lookOf(user.id).favs;for(const s of streams)if(s.user.id===user.id)emit(s,'favs',{favs});
      return send({});
    }
    if(!get&&action==='order'){
      limit('order'+user.id,60);saveLook(user,{order:body.order});
      const order=lookOf(user.id).order||null;for(const s of streams)if(s.user.id===user.id)emit(s,'order',{order});
      return send({});
    }
    if(!get&&action==='look'){
      limit('look'+user.id,20);
      db().exec('BEGIN IMMEDIATE');
      try{saveLook(user,body);db().exec('COMMIT')}catch(e){db().exec('ROLLBACK');lookCache.delete(user.id);throw e}
      for(const s of streams)emit(s,'profile',{name:user.name,previous:user.name,uid:user.id,look:seenLook(user.id)});
      if(body.invisible!==undefined||body.busy!==undefined||body.play!==undefined)presence();
      return send({});
    }
    if(!get&&action==='bench')return send(saveBench(user,body));
    if(get&&action==='benches')return send(topBenches(new URL(req.url,'http://localhost').searchParams.get('weather')));
    if(!get&&action==='gaming')return send(gaming(user,body));
    if(!get&&action==='playkey')return send(playKey(user));
    if(!get&&action==='stats'){
      limit('stats'+user.id,20);saveStats(user.id,body);return send({});
    }
    if(!get&&action==='won'){limit('won'+user.id,20);return send({won:newsOfBadges(user.id)})}
    if(!get&&action==='erase'){
      check(user,401);check(user.role!=='admin',409);limit('erase'+user.id,5);
      check(typeof body.password==='string'&&body.password.length<=128,401);
      const row=sql('SELECT salt,pw FROM users WHERE id=?').get(user.id);
      check(busy<2,429);busy++;
      try{check(timingSafeEqual(row.pw,await passwordHash(body.password,row.salt)),401)}finally{busy--}
      db().exec('BEGIN IMMEDIATE');
      try{eraseAccount(db(),user.id);db().exec('COMMIT')}catch(e){db().exec('ROLLBACK');throw e}finally{clubs.clear()}
      shelf().forget(user.id);dmFiles().forget(user.id);
      for(const s of [...streams])if(s.user.id===user.id)drop(s);else emit(s,'settings',{});
      note({name:'VIceLink'},'Compte supprimé par son propriétaire','#'+user.id);
      setCookie('');return send({});
    }
    if(!get&&action==='devices'){
      sql('DELETE FROM sessions WHERE uid=? AND hash<>?').run(user.id,hash);sql('DELETE FROM play_keys WHERE uid=?').run(user.id);stopsPlaying(user.id);
      for(const s of streams)if(s.user.id===user.id&&s.hash!==hash)drop(s);
      return send({});
    }
    if(action==='keys'){
      res.setHeader('Cache-Control','private, no-store');check(user.role!=='banned',403);
      const own=()=>sql('SELECT id,pub,box,salt FROM dm_keys WHERE uid=? ORDER BY id DESC LIMIT 1').get(user.id)||null;
      if(get)return send({key:own()});
      limit('keys'+user.id,8);
      check(typeof body.password==='string'&&body.password.length<=128&&/^[\w-]{87}$/.test(body.pub)&&keyFields(body));
      check(!own()||body.reset===true,409);
      // The box must open with the password of the account, or it would be lost: so the password is checked.
      const row=sql('SELECT salt,pw FROM users WHERE id=?').get(user.id);
      check(busy<2,429);busy++;
      try{check(timingSafeEqual(row.pw,await passwordHash(body.password,row.salt)),401)}finally{busy--}
      await subtle.importKey('raw',Buffer.from(body.pub,'base64url'),ecdh,false,[]).catch(()=>check(false));
      sql('INSERT INTO dm_keys(uid,pub,box,salt,ts) VALUES(?,?,?,?,?)').run(user.id,body.pub,body.box,body.salt,Date.now());
      await sealOld(user.id);
      return send({key:own()});
    }
    if(get&&action==='dm-file')return dmFiles().serve(user.id,new URL(req.url,'http://localhost').searchParams.get('id'),res);
    if(action==='dm'){
      res.setHeader('Cache-Control','private, no-store');
      check(user.role!=='banned',403);
      const params=new URL(req.url,'http://localhost').searchParams;
      const me=user.id;
      if(get&&!params.has('peer')){
        return send(sql(`WITH conversations AS (
          SELECT CASE WHEN sender=? THEN recipient ELSE sender END AS other,MAX(id) AS last,
          SUM(CASE WHEN recipient=? AND seen=0 THEN 1 ELSE 0 END) AS unread
          FROM direct_messages WHERE recipient=? OR sender=? GROUP BY other)
          SELECT u.id,u.name,c.unread,m.ts,m.body,m.id AS message,m.sender FROM conversations c JOIN users u ON u.id=c.other
          JOIN direct_messages m ON m.id=c.last ORDER BY c.last DESC`).all(me,me,me,me));
      }
      const other=get?Number(params.get('peer')):body.peer;
      check(Number.isSafeInteger(other)&&other>0&&other!==me);
      const target=sql('SELECT id,name,role FROM users WHERE id=?').get(other);
      check(target,404);
      // The receiver chooses who may write first. Staff can always write, and a message can always be answered.
      const dmOpen=()=>lookOf(other).dm==='all'||staff(user)||isFriend(me,other)||!!sql('SELECT 1 FROM direct_messages WHERE sender=? AND recipient=? LIMIT 1').get(other,me);
      const blocked=(a,b)=>!!sql('SELECT 1 FROM dm_blocks WHERE uid=? AND peer=?').get(a,b);
      // "Read" is shown between two people who both let it be seen, and never by somebody who appears offline.
      const receipts=()=>[me,other].every(uid=>lookOf(uid).receipts!==false&&!lookOf(uid).invisible);
      if(get){
        const before=Number(params.get('before')||Number.MAX_SAFE_INTEGER);
        check(Number.isSafeInteger(before)&&before>0);
        const marks=sql('SELECT uid,body FROM dm_reactions WHERE message=? ORDER BY uid'),rows=sql('SELECT id,sender,body,ts,edited FROM direct_messages WHERE id<? AND ((sender=? AND recipient=?) OR (recipient=? AND sender=?)) ORDER BY id DESC LIMIT 50').all(before,me,other,me,other);
        for(const row of rows)row.marks=marks.all(row.id);
        return send({name:target.name,closed:!dmOpen(),blocked:blocked(me,other),key:dmKeyOf(other)||null,seen:receipts()?sql('SELECT coalesce(max(id),0) AS id FROM direct_messages WHERE sender=? AND recipient=? AND seen=1').get(me,other).id:0,rows:rows.reverse()});
      }
      const signal=(uid,peer,newMessage=false)=>{
        for(const client of streams)if(client.user.id===uid&&session(client.hash)?.id===uid)emit(client,'dm',{peer,newMessage});
      };
      if(body.op==='read'){
        check(Number.isSafeInteger(body.id)&&body.id>0);
        const result=sql('UPDATE direct_messages SET seen=1 WHERE recipient=? AND sender=? AND id<=? AND seen=0').run(me,other,body.id);
        if(result.changes){signal(me,other);if(receipts())signal(other,me)}
      }else if(body.op==='block'){
        check(typeof body.blocked==='boolean');
        sql(body.blocked?'INSERT OR IGNORE INTO dm_blocks VALUES(?,?)':'DELETE FROM dm_blocks WHERE uid=? AND peer=?').run(me,other);if(body.blocked)endCall(me,other);
        if(body.blocked&&sql('DELETE FROM friends WHERE a=? AND b=?').run(...pair(me,other)).changes)for(const s of streams)if(s.user.id===me||s.user.id===other)emit(s,'friends',{list:friendList(s.user.id)});
        signal(me,other);
      }else if(['react','edit','remove'].includes(body.op)){
        // On a message of this conversation: a reaction on any, a change or a removal on one's own.
        check(Number.isSafeInteger(body.id)&&body.id>0);
        const row=sql('SELECT id,sender,recipient FROM direct_messages WHERE id=?').get(body.id);
        check(row&&(row.sender===me&&row.recipient===other||row.sender===other&&row.recipient===me),404);
        limit('dm-mark'+me,60);
        if(body.op==='remove'){check(row.sender===me,403);sql('DELETE FROM direct_messages WHERE id=?').run(row.id)}
        else{
          check(!blocked(me,other)&&!blocked(other,me)&&!sql('SELECT chat FROM restrictions WHERE uid=?').get(me)?.chat,403);
          if(body.op==='react'&&body.text===null)sql('DELETE FROM dm_reactions WHERE message=? AND uid=?').run(row.id,me);
          else{
            const locked=sealed.exec(typeof body.text==='string'?body.text:''),from=dmKeyOf(me),to=dmKeyOf(other);
            check(locked);check(from&&to&&Number(locked[1])===from.id&&Number(locked[2])===to.id,409);
            if(body.op==='edit'){check(row.sender===me,403);sql('UPDATE direct_messages SET body=?,edited=1 WHERE id=?').run(body.text,row.id)}
            else{check(body.text.length<=1200);sql('INSERT INTO dm_reactions VALUES(?,?,?) ON CONFLICT(message,uid) DO UPDATE SET body=excluded.body').run(row.id,me,body.text)}
          }
        }
        signal(other,me);signal(me,other);
      }else if(body.op==='file'){
        check(target.role!=='banned'&&dmOpen()&&!blocked(me,other)&&!blocked(other,me)&&!sql('SELECT chat FROM restrictions WHERE uid=?').get(me)?.chat,403);
        return send(dmFiles().send(me,other,body.size));
      }else{
        check(body.op==='send'&&typeof body.text==='string'&&body.text.trim());
        const locked=sealed.exec(body.text),from=dmKeyOf(me),to=dmKeyOf(other);
        check(locked||body.text.length<=2000&&!/vi_[\w-]{43}/.test(body.text));
        limit('dm'+me,30);
        check(target.role!=='banned'&&dmOpen()&&!blocked(me,other)&&!blocked(other,me)&&!sql('SELECT chat FROM restrictions WHERE uid=?').get(me)?.chat,403);
        // Never kept in the clear. A page from before this version sends readable text: it is locked here.
        check(from&&to&&(!locked||Number(locked[1])===from.id&&Number(locked[2])===to.id),409);
        const text=locked?body.text:await sealText(body.text.trim(),me,other,from,to);
        sql('INSERT INTO direct_messages(sender,recipient,body,ts) VALUES(?,?,?,?)').run(me,other,text,Date.now());
        signal(other,me,true);signal(me,other);
      }
      return send({});
    }
    if(get&&action==='emoji')return send(emojiList);
    if(!get&&action==='ticket'){
      limit('ticket'+user.id,30);
      const {host,nonce,identity}=body;
      check(typeof identity==='string'&&/^[a-f0-9]{128}$/i.test(identity),400);
      check(Number.isSafeInteger(host)&&typeof nonce==='string'&&/^[a-f0-9]{32}$/.test(nonce),400);
      check(user.role!=='banned'&&sql('SELECT id FROM enabled_hosts JOIN host_identity USING(id) WHERE id=? AND identity=? AND keyhash IS NOT NULL AND id NOT IN (SELECT id FROM blocked_hosts)').get(host,identity.toLowerCase()),403);
      const ticket=token();
      sql('INSERT INTO join_tickets VALUES(?,?,?,?,?)').run(digest(ticket),hash,host,nonce,Date.now()+45000);
      res.setHeader('Cache-Control','no-store');
      return send({ticket});
    }
    if(get&&action==='unread')return send(unread(user));
    if(!get&&action==='big'){   // films and heavy GIFs: the owner, for her account and the official community; a clip: every member
      if(user.role!=='admin'){
        check(body.clip===true&&writable(user,'clips')&&!sql('SELECT chat FROM restrictions WHERE uid=?').get(user.id)?.chat,403);
        check(body.size<=CLIP,413);limit('clip'+user.id,6,86400000);films();
        check(sql('SELECT coalesce(sum(size),0) AS n FROM bigs WHERE uid=?').get(user.id).n+body.size<=419430400,409);
        // The members' clips always leave the room of a new Setup (510 MB, twice while it arrives).
        clipRoom(body.size);
        return send(films().send(user,body.size,CLIPROOM));
      }
      return send(films().send(user,body.size))}
    if(!get&&action==='profile'){
      limit('profile'+user.id,8);
      check(typeof body.bio==='string'&&body.bio.length<=300&&!/vi_[\w-]{43}/.test(body.bio));
      const name=body.name===undefined?user.name:body.name;
      check(typeof name==='string'&&/^[a-zA-Z0-9_.-]{3,24}$/.test(name));
      check(name.toLowerCase()!=='everyone',409);
      check(name.toLowerCase()!==ownerLow||user.role==='admin',403);
      check(body.theme===undefined||Number.isInteger(body.theme)&&body.theme>=0&&body.theme<8);
      const pic=body.image==null?null:imageData(body.image,2097152);
      db().exec('BEGIN IMMEDIATE');
      try{
        if(name!==user.name){
          check(sql('UPDATE OR IGNORE users SET name=? WHERE id=?').run(name,user.id).changes,409);
          if(user.name.toLowerCase()===ownerLow)sql("DELETE FROM config WHERE id='owner'").run();
        }
        if(body.theme!==undefined)sql('INSERT OR REPLACE INTO covers VALUES(?,?)').run(user.id,body.theme);looksKept=undefined;
        if(body.image===undefined){
          sql('INSERT INTO profiles(uid,bio) VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET bio=excluded.bio').run(user.id,body.bio.trim());
        }else{
          sql('INSERT OR REPLACE INTO profiles VALUES(?,?,?,?)').run(user.id,body.bio.trim(),pic?.mime||null,pic?.bytes||null);
        }
        db().exec('COMMIT');
      }catch(e){db().exec('ROLLBACK');throw e}
      for(const s of streams){
        if(s.user.id===user.id)s.user.name=name;
        emit(s,'profile',{name,previous:user.name,uid:user.id,look:seenLook(user.id)});
      }
      if(name!==user.name)presence();
      return send({name});
    }
    if(!get&&action==='moderate'){
      check(!viewer(user),403);check(['moderator','admin'].includes(user.role)||panelRights(user).includes('members'),403);limit('moderate'+user.id,40);
      const {id,op}=body;
      check(Number.isSafeInteger(id)&&id!==user.id);
      const target=sql('SELECT id,role FROM users WHERE id=?').get(id);
      check(target&&!['admin','banned'].includes(target.role)&&(user.role==='admin'||!staff(target)&&!inTeam(id)),403);
      const targetName=sql('SELECT name FROM users WHERE id=?').get(id).name;
      if(op==='ban'||op==='barAll'){if(op==='barAll')barAll(id);admin({op:'assign',id,role:'banned'})}
      else if(op==='kick'){
        sql('DELETE FROM sessions WHERE uid=?').run(id);
        for(const s of streams)if(s.user.id===id)drop(s);
      }else{
        check(['voice','chat'].includes(op)&&typeof body.muted==='boolean');
        sql('INSERT INTO restrictions(uid,'+op+') VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET '+op+'=excluded.'+op).run(id,Number(body.muted));
        if(op==='voice'&&body.muted){
          for(const s of streams)if(s.user.id===id){peers.delete(s.id);emit(s,'silenced',{})}
          presence();
        }
      }
      note(user,op==='ban'?'Membre banni':op==='barAll'?'Membre banni, avec son appareil et son adresse':op==='kick'?'Membre expulsé':(body.muted?'Coupé : ':'Rétabli : ')+(op==='chat'?'écrit':'vocal'),targetName);
      return send({});
    }
    // In a voice room: cut the microphone of somebody, give it back, put them out (for a minute at least).
    if(!get&&action==='voiceStaff'){
      check(!viewer(user),403);limit('voiceStaff'+user.id,40);
      const p=typeof body.to==='string'&&peers.get(body.to),{op}=body;check(['mute','unmute','out'].includes(op));check(p,404);check(overVoice(user,p),403);
      const key=p.room+':'+p.user.id,room=p.room;
      for(const map of [hushed,putOut])for(const [k,until] of map)if(until<Date.now())map.delete(k);
      if(op==='mute'){hushed.set(key,Date.now()+43200000);p.muted=true}
      else if(op==='unmute')hushed.delete(key);
      else{putOut.set(key,Date.now()+60000);peers.delete(p.id);emit(p,'voiceOut',{});lobbyOut(p.user.id,clubIdOf(room))}
      if(!roomFor(room).club)note(user,{mute:'Micro coupé en vocal',unmute:'Micro rendu en vocal',out:'Exclu d’un vocal'}[op],p.user.name+' · '+roomFor(room).name);
      presence();return send({});
    }
    if(action==='admin'){
      check(user.role==='admin',403);
      if(!get&&body.op==='serverPlan'){
        limit('serverPlan'+user.id,30);
        const {uid,keys}=body;
        check(Number.isSafeInteger(uid)&&Number.isInteger(keys)&&keys>=1&&keys<=10,400);
        serverPlan(uid);
        sql('INSERT OR REPLACE INTO server_plans(uid,tier,extra) VALUES(?,?,?)').run(uid,'auto',keys-1);
        sql('DELETE FROM join_tickets WHERE host IN (SELECT id FROM hosts WHERE uid=?)').run(uid);
        note(user,'Clés de serveur',sql('SELECT name FROM users WHERE id=?').get(uid).name+' · '+keys);
        return send(serverPlan(uid));
      }
      if(!get&&body.op==='blockHost'){
        limit('blockHost'+user.id,30);
        blockHost(body.id,body.blocked);
        note(user,body.blocked?'Serveur bloqué':'Serveur débloqué','#'+body.id);
        return send({});
      }
      if(!get){limit('admin'+user.id,60);
        const about=body.op==='assign'?sql('SELECT name FROM users WHERE id=?').get(body.id??0)?.name+' · '+body.role:body.name||body.id;
        admin(body);
        note(user,{assign:'Rôle attribué',role:'Rôle enregistré',dropRole:'Rôle supprimé',room:'Salon enregistré',dropRoom:'Salon supprimé',zone:'Catégorie renommée',homeName:'Communauté renommée',homeCard:'Carte de VIceLink réglée',welcome:'Accueil réglé',homeTheme:'Thème réglé'}[body.op]||'Réglage enregistré',body.op==='zone'?body.from+' → '+body.to:about??'');
        return send({})}
      const search=new URL(req.url,'http://localhost').searchParams.get('q')||'';
      const hosts=hostRows();
      return send({...settings(),hosts,users:sql('SELECT id,name,role FROM users WHERE instr(lower(name),lower(?))>0 ORDER BY id DESC LIMIT 100').all(search.slice(0,24))});
    }
    if(get&&action==='live'){
      check(streams.size<5000,429);let own=0;for(const s of streams)if(s.user.id===user.id)own++;check(own<5,429);
      res.writeHead(200,{'Content-Type':'text/event-stream','X-Accel-Buffering':'no','Cache-Control':'no-store, no-transform'});
      res.flushHeaders();req.socket.setNoDelay(true);
      const s={res,user,hash,id:token()};
      streams.add(s);res.on('close',()=>drop(s));emit(s,'hello',{id:s.id,...roster(user)});presence();return;
    }
    if(get&&action==='plan')return send(serverPlan(user.id));
    if(get&&action==='hosts'){
      const hosts=sql('SELECT id,name,mode,slots,description,seen,id IN (SELECT id FROM enabled_hosts) AS active,keyhash IS NOT NULL AS issued FROM hosts WHERE uid=?').all(user.id);
      const includePlan=new URL(req.url,'http://localhost').searchParams.get('plan')==='1';
      return send(includePlan?{hosts,plan:serverPlan(user.id)}:hosts);
    }
    check(!get,404);
    if(action==='logout'){
      sql('DELETE FROM sessions WHERE hash=?').run(hash);
      for(const s of streams)if(s.hash===hash)drop(s);
      setCookie('');return send({});
    }
    if(action==='host'){
      limit('host'+user.id,30);
      const {id,op,name,mode,description,slots}=body;
      if(id)check(Number.isSafeInteger(id)&&sql('SELECT id FROM hosts WHERE id=? AND uid=? AND id NOT IN (SELECT id FROM blocked_hosts)').get(id,user.id),403);
      if(op==='save'){
        for(const [s,max] of [[name,48],[mode,28],[description,180]])check(typeof s==='string'&&s.length<=max&&!/[\x00-\x1f\x7f|]/.test(s));
        check(!/vi_[\w-]{43}/.test([name,mode,description].join(' ')));
        check(name.trim()&&mode.trim()&&Number.isInteger(slots)&&slots>=1&&slots<=serverPlan(user.id).slots);
        if(id)sql('UPDATE hosts SET name=?,mode=?,description=?,slots=? WHERE id=? AND uid=?').run(name,mode,description,slots,id,user.id);
        else{
          check(sql('SELECT count(*) n FROM hosts WHERE uid=?').get(user.id).n<10,409);
          sql('INSERT INTO hosts(uid,name,mode,description,slots) VALUES(?,?,?,?,?)').run(user.id,name,mode,description,slots);
        }
        return send({});
      }
      check(id&&['rotate','revoke','delete'].includes(op));
      if(op==='delete'){sql('DELETE FROM host_identity WHERE id=?').run(id);sql('DELETE FROM hosts WHERE id=? AND uid=?').run(id,user.id);return send({})}
      if(op==='rotate'&&!sql('SELECT id FROM enabled_hosts WHERE id=?').get(id)){
        check(sql('SELECT count(*) n FROM hosts WHERE uid=? AND keyhash IS NOT NULL AND id<>?').get(user.id,id).n<serverPlan(user.id).keys,409);
      }
      sql('DELETE FROM join_tickets WHERE host=?').run(id);
      sql('DELETE FROM host_identity WHERE id=?').run(id);
      const key=op==='rotate'?'vi_'+token():null;
      sql('UPDATE hosts SET keyhash=?,seen=NULL WHERE id=? AND uid=?').run(key?digest(key):null,id,user.id);
      return send({key});
    }
    const {room,id}=body;
    if(action==='seen'){
      check(sees(user,room)&&Number.isSafeInteger(id),403);
      const post=sql('SELECT topic FROM posts WHERE room=? AND id=?').get(room,id);
      if(post){
        const thread=forum(room)?post.topic||id:0;
        sql('INSERT INTO seen VALUES(?,?,?,?) ON CONFLICT(uid,room,topic) DO UPDATE SET last=max(last,excluded.last)').run(user.id,room,thread,id);
        for(const s of streams)if(s.user.id===user.id)emit(s,'read',{room,thread,id})
      }
      return send({})
    }
    if(action==='react'){
      check(roomMay(user,room,'react')||body.add===false,403);
      check(allowed(user,room)&&!roomFor(room).cap&&!sql('SELECT chat FROM restrictions WHERE uid=?').get(user.id)?.chat,403);
      limit('react'+user.id,30,10000);
      check(Number.isSafeInteger(id)&&(emojiSet.has(body.emoji)||ownSmile(body))&&typeof body.add==='boolean');
      check(sql('SELECT 1 FROM posts WHERE room=? AND id=?').get(room,id),404);
      const args=[id,body.emoji,user.id];
      const result=body.add?sql('INSERT OR IGNORE INTO reactions VALUES(?,?,?)').run(...args):sql('DELETE FROM reactions WHERE post=? AND emoji=? AND uid=?').run(...args);
      const counts=sql('SELECT emoji,count(*) AS n,max(uid=?) AS mine FROM reactions WHERE post=? GROUP BY emoji');
      if(result.changes){
        const mine=new Set(sql('SELECT DISTINCT uid FROM reactions WHERE post=?').all(id).map(r=>r.uid)),text=JSON.stringify({room,id,items:counts.all(0,id)});
        for(const s of streams)if(sees(s.user,room))mine.has(s.user.id)?emit(s,'reactions',{room,id,items:counts.all(s.user.id,id)}):write(s,'reactions',text)
      }
      return send({items:counts.all(user.id,id)});
    }
    if(action==='post'||action==='remove'||action==='edit'){
      check(allowed(user,room)&&!roomFor(room).cap,403);
      limit('chat'+user.id,12,10000);
      if(action!=='post'){
        check(Number.isSafeInteger(id));
        const post=sql('SELECT p.uid,u.role FROM posts p JOIN users u ON u.id=p.uid WHERE p.id=? AND p.room=?').get(id,room);
        const club=roomFor(room).club;
        const above=club?!!post&&clubCan(user,club,'moderate')&&clubAbove(user,clubOf(club),post.uid):staff(user)&&(user.role==='admin'||!staff(post||{}));
        check(post&&(post.uid===user.id||action==='remove'&&above),403);
        check(action!=='edit'||!sql('SELECT welcome FROM posts WHERE id=?').get(id).welcome,403);
      }
      if(action==='remove'){
        if(forum(room)&&room!=='clips'&&sql('SELECT id FROM posts WHERE topic=? LIMIT 1').get(id))check(moderates(user,room),403);
        sql('DELETE FROM posts WHERE room=? AND (id=? OR topic=?)').run(room,id,id);
      }
      else{
        check(writable(user,room),403);
        check(!sql('SELECT chat FROM restrictions WHERE uid=?').get(user.id)?.chat,403);
        const pic=action==='post'&&body.image?pictureOf(user,body.image,5242880,room==='clips'&&!body.topic):null;
        if(room==='clips'&&action==='post'&&!body.topic)check(isFilm(pic?.mime),415);
        const msg=body.text;
        check(typeof msg==='string'&&(msg.trim()||pic||action==='edit'&&sql('SELECT 1 FROM media WHERE post=?').get(id))&&msg.length<=1800&&!/v[ib]_[\w-]{43}/.test(msg));
        check((!pic&&!/\[(?:gif:|s:)/.test(msg)||roomMay(user,room,'media'))&&(!/https?:\/\//i.test(msg)||roomMay(user,room,'links')),403);
        if(action==='edit')sql('UPDATE posts SET body=?,everyone=min(coalesce(everyone,0),?) WHERE id=?')
          .run(lockText(msg.trim(),room,sql('SELECT uid FROM posts WHERE id=?').get(id).uid),Number(callsAll(user,msg,room)),id);
        else{
          const topic=body.topic??null,title=body.title?.trim?.()||null,reply=body.reply??null;
          check(reply===null||Number.isSafeInteger(reply)&&!!sql('SELECT 1 FROM posts WHERE id=? AND room=? AND (topic IS ? OR id=?)').get(reply,room,topic,topic),404);
          if(forum(room)){
            if(topic!==null){
              check(Number.isSafeInteger(topic)&&sql('SELECT id FROM posts WHERE id=? AND room=? AND topic IS NULL').get(topic,room),404);
              check(!title);
            }else check(roomMay(user,room,'topic'),403),check(title&&title.length<=90&&!/[\r\n]|vi_[\w-]{43}/.test(title));
          }else check(topic===null&&!title);
          if(pic){
            limit('pictures'+user.id,8);
            check(sql('SELECT coalesce(sum(length(bytes)),0) AS n FROM media').get().n+pic.bytes.length<=2147483648,507);
          }
          const slow=roomFor(room).slow;
          if(slow&&!moderates(user,room))check(!sql('SELECT 1 FROM posts WHERE room=? AND uid=? AND ts>? LIMIT 1').get(room,user.id,Date.now()-slow*1000),429);
          // What was said before is counted first, without this message.
          try{chatStats(user.id)}catch(e){console.error('chat_stats',e.message)}
          db().exec('BEGIN');
          try{
            const all=callsAll(user,msg,room),ts=Date.now();
            const row=sql('INSERT INTO posts(room,uid,body,ts,topic,title,everyone,reply) VALUES(?,?,?,?,?,?,?,?)').run(room,user.id,lockText(msg.trim(),room,user.id),ts,topic,lockText(title,room,user.id),Number(all),reply);
            if(pic)sql('INSERT INTO media VALUES(?,?,?)').run(row.lastInsertRowid,pic.mime,bigRef(pic.bytes)?pic.bytes:lockPicture(pic.bytes));
            db().exec('COMMIT');
            const id=Number(row.lastInsertRowid);topOf(room);tops.set(room,id);
            // The message travels with the news: the pages do not ask for it again, one by one.
            const post={id,title,everyone:Number(all),uid:user.id,name:user.name,role:roomFor(room).club?clubRole(user,roomFor(room).club):user.role,body:msg.trim(),...reply?{quote:quoteOf(reply,room)}:{},ts,image:isFilm(pic?.mime)?'video':Number(!!pic),reactions:[]};
            publish(room,{action,post,author:user.id,topic:topic||id,...all?{everyone:{name:user.name,text:msg.trim().slice(0,160)}}:{}});
            // Counting must never lose a message that is already sent.
            let won=[];try{won=said(user.id,msg.trim(),!!pic,ts)}catch(e){console.error('chat_stats',e.message)}
            return send({id,won});
          }catch(e){db().exec('ROLLBACK');throw e}
        }
      }
      publish(room,{action});return send({});
    }
    const self=[...streams].find(s=>s.hash===hash&&s.id===body.peer);
    check(self,403);
    if(action==='away'){limit('away'+user.id,30);const on=body.on===true;if(!!self.away!==on){self.away=on;presence()}return send({})}
    if(action==='join'){
      check(!sql('SELECT voice FROM restrictions WHERE uid=?').get(user.id)?.voice,403);
      limit('join'+user.id,20);
      check(writable(user,room)&&roomFor(room).cap,403);check(!stillIn(putOut,room,user.id),423);
      check(![...peers.values()].some(p=>p.user.id===user.id&&p!==self),409);
      check([...peers.values()].filter(p=>p.room===room&&p!==self).length<roomFor(room).cap,409);
      self.room=room;self.muted=!maySpeak(user,room);self.sharing=false;self.idle=false;peers.set(self.id,self);presence();
      // The first of the two rings the other one, on every page they have open.
      const two=roomFor(room).call,other=two?.find(n=>n!==user.id);
      if(two&&![...peers.values()].some(p=>p.room===room&&p!==self)){limit('ring'+user.id,8);for(const s of streams)if(s.user.id===other)emit(s,'ring',{from:user.id,name:user.name,room})}
      return send({ice:iceServers(),voice:roster(user).voice});
    }
    if(action==='leave'){const from=peers.get(self.id)?.room;peers.delete(self.id);if(from)lobbyOut(user.id,clubIdOf(from));presence();return send({})}
    check(peers.has(self.id),403);
    if(action==='share'){limit('share'+user.id,30);check(!body.sharing||roomMay(user,self.room,'share'),403);self.sharing=body.sharing===true;self.music=self.sharing&&body.music===true;presence();return send({})}
    if(action==='mute'){limit('mute'+user.id,30);self.muted=!!body.muted||!maySpeak(user,self.room);presence();return send({})}
    // Nothing said for half an hour, by their own page: the others see it.
    if(action==='idle'){limit('idle'+user.id,30);const on=body.on===true;if(!!self.idle!==on){self.idle=on;presence()}return send({})}
    check(action==='signal'&&typeof body.to==='string');
    const remote=peers.get(body.to);
    check(remote&&remote!==self&&self.room===remote.room,403);
    limit('signal'+user.id,300,10000);
    emit(remote,'signal',{from:self.id,signal:body.signal});return send({});
  }catch(e){if(!res.headersSent)send({error:e.status||500},e.status||500);else res.end()}
}

// Local operator only. Never assign roles by sign-up order or a reserved username.
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const [cmd,id,name,role]=process.argv.slice(2);
  if(cmd==='owner'){
    if(sql("SELECT id FROM users WHERE name=? OR role='admin'").get(ownerName))throw Error('Owner already registered');
    const code=token();
    sql("INSERT OR REPLACE INTO config VALUES('owner',?)").run(JSON.stringify({hash:digest(code),expires:Date.now()+900000}));
    console.log('Private activation link, valid for 15 minutes. Do not share.\n'+(process.env.VISOCIAL_ORIGIN||'http://localhost:8080')+'/visocial#activate='+code);
    db().close();
    process.exit(0);
  }
  if(cmd!=='role'||!['member','supporter','moderator','admin','developer','banned'].includes(role)||!/^\d+$/.test(id))
    throw Error('Usage: node visocial.mjs role ID USERNAME member|supporter|moderator|admin|developer|banned');
  const account=sql('SELECT id FROM users WHERE id=? AND name=?').get(+id,name);
  if(!account)throw Error('Account ID and username do not match');
  db().exec('BEGIN IMMEDIATE');
  sql('UPDATE users SET role=? WHERE id=?').run(role,+id);
  sql('DELETE FROM sessions WHERE uid=?').run(+id);
  if(role==='banned'){
    sql('UPDATE hosts SET keyhash=NULL WHERE uid=?').run(+id);
    sql('DELETE FROM panel_team WHERE uid=?').run(+id);
  }
  db().exec('COMMIT');
  console.log('Role updated. Sign in again.');
}
