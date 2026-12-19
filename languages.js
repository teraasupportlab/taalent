// Additional support languages. Dutch remains the learning language.
// Rows use the order: Polish, Turkish, Somali, Tigrinya, Dari, Persian, Spanish, Darija, Danish.
const extraCodes=['pl','tr','so','ti','prs','fa','es','ary','da'];
const languages=[
['ar','العربية','Arabisch'],['da','Dansk','Deens'],['prs','دری','Dari'],['en','English','Engels'],['ary','الدارجة المغربية','Marokkaans-Arabisch'],['nl','Nederlands','Nederlands'],['uk','Українська','Oekraïens'],['fa','فارسی','Perzisch'],['pl','Polski','Pools'],['so','Soomaali','Somalisch'],['es','Español','Spaans'],['ti','ትግርኛ','Tigrinya'],['tr','Türkçe','Turks']
];
const rtl=code=>['ar','ary','fa','prs'].includes(code);
function extend(obj,row){const parts=row.split('|');if(parts.length!==extraCodes.length)throw Error('Invalid translation row: '+row);extraCodes.forEach((c,i)=>obj[c]=parts[i]);}
function rows(list,table){const lines=table.trim().split('\n');if(lines.length!==list.length)throw Error('Translation count: '+lines.length+' != '+list.length);list.forEach((x,i)=>extend(x,lines[i]));}
rows(modules.map(x=>x[1]),`
Alfabet i dźwięki|Alfabe ve sesler|Alifbeetada iyo dhawaaqyada|ፊደላትን ድምጽታትን|الفبا و صداها|الفبا و صداها|Alfabeto y sonidos|الحروف والأصوات|Alfabet og lyde
Poznawanie i powitania|Tanışma ve selamlaşma|Isbarasho iyo salaam|ምልላይን ሰላምታን|آشنایی و سلام|آشنایی و احوالپرسی|Presentarse y saludar|التعارف والسلام|At mødes og hilse
Liczby, kolory i kształty|Sayılar, renkler ve şekiller|Tirooyinka, midabbada iyo qaababka|ቁጽርታት፣ ሕብርታትን ቅርጽታትን|اعداد، رنگ‌ها و شکل‌ها|اعداد، رنگ‌ها و شکل‌ها|Números, colores y formas|الأرقام واللوان والأشكال|Tal, farver og former
Czas, dni i miesiące|Saat, günler ve aylar|Waqtiga, maalmaha iyo bilaha|ግዜ፣ መዓልታትን ኣዋርሕን|وقت، روزها و ماه‌ها|زمان، روزها و ماه‌ها|Tiempo, días y meses|الوقت واليام والشهور|Tid, dage og måneder
Ciało człowieka|İnsan vücudu|Jirka aadanaha|ኣካላት ሰብ|بدن انسان|بدن انسان|El cuerpo humano|جسم الإنسان|Menneskekroppen
Rodzina i przyjaciele|Aile ve arkadaşlar|Qoyska iyo saaxiibbada|ስድራቤትን ኣዕሩኽን|خانواده و دوستان|خانواده و دوستان|Familia y amigos|العائلة والصحاب|Familie og venner
Jedzenie i picie|Yiyecek ve içecek|Cunto iyo cabitaan|መግብን መስተን|غذا و نوشیدنی|غذا و نوشیدنی|Comida y bebida|الماكلة والشرب|Mad og drikke
Mieszkanie|Ev ve yaşam|Guriga|መንበሪ|مسکن|مسکن|La vivienda|السكن|Bolig
Zakupy|Alışveriş|Wax iibsiga|ዕዳጋ|خریداری|خرید|Hacer compras|التقدية|Indkøb
Podróże i transport|Seyahat ve ulaşım|Safar iyo gaadiid|ጉዕዞን መጓዓዝያን|سفر و ترانسپورت|سفر و حمل‌ونقل|Viajes y transporte|السفر والمواصلات|Rejser og transport
W szkole|Okulda|Dugsiga|ኣብ ቤት ትምህርቲ|در مکتب|در مدرسه|En la escuela|فالمدرسة|I skolen
Praca i staż|İş ve staj|Shaqo iyo tababar|ስራሕን ልምምድን|کار و کارآموزی|کار و کارآموزی|Trabajo y prácticas|الخدمة والسطاج|Arbejde og praktik
Tworzenie zdań|Cümle kurma|Samaynta jumladaha|ምስራሕ ሓረጋት|جمله‌سازی|جمله‌سازی|Formar frases|تكوين الجمل|At danne sætninger
Rozmowy|Sohbet etme|Wada sheekaysi|ዕላል|گفتگو|گفت‌وگو|Mantener conversaciones|الهضرة مع الناس|Samtaler
Czytanie i pisanie|Okuma ve yazma|Akhris iyo qoraal|ምንባብን ምጽሓፍን|خواندن و نوشتن|خواندن و نوشتن|Leer y escribir|القراية والكتابة|Læsning og skrivning
`);
rows(lessons.map(x=>x.title),`
Witaj u sAAm|sAAm'a hoş geldin|Ku soo dhowow sAAm|እንቋዕ ናብ sAAm ብደሓን መጻእካ|به sAAm خوش آمدید|به sAAm خوش آمدید|Bienvenido a sAAm|مرحبا بك مع sAAm|Velkommen til sAAm
Alfabet|Alfabe|Alifbeetada|ፊደላት|الفبا|الفبا|El alfabeto|الحروف|Alfabetet
Samogłoski|Ünlüler|Shaqallada|ኣድመጽቲ|حروف صدادار|حروف صدادار|Vocales|الحروف المتحركة|Vokaler
Spółgłoski|Ünsüzler|Shibbanayaasha|ተደመጽቲ|حروف بی‌صدا|حروف بی‌صدا|Consonantes|الحروف الساكنة|Konsonanter
Dźwięki krótkie i długie|Kısa ve uzun sesler|Dhawaaqyo gaaban iyo dheer|ሓጸርትን ነዋሕትን ድምጽታት|صداهای کوتاه و بلند|صداهای کوتاه و بلند|Sonidos cortos y largos|الأصوات القصيرة والطويلة|Korte og lange lyde
Podwójne samogłoski|Çift ünlüler|Shaqallo laba-laab ah|ድርብ ኣድመጽቲ|حروف صدادار دوگانه|حروف صدادار دوگانه|Vocales dobles|الحروف المتحركة المزدوجة|Dobbelte vokaler
ui, eu, oe i ij|ui, eu, oe ve ij|ui, eu, oe iyo ij|ui, eu, oe እና ij|ui، eu، oe و ij|ui، eu، oe و ij|ui, eu, oe e ij|ui و eu و oe و ij|ui, eu, oe og ij
g, ch i sch|g, ch ve sch|g, ch iyo sch|g, ch እና sch|g، ch و sch|g، ch و sch|g, ch y sch|g و ch و sch|g, ch og sch
Litery tworzą słowa|Harflerden kelimeler|Xarfaha iyo erayada|ፊደላት ቃላት ይኾኑ|حروف کلمات را می‌سازند|حروف کلمه می‌سازند|Letras que forman palabras|الحروف كتعطي الكلمات|Bogstaver bliver til ord
Powtórka i test końcowy|Tekrar ve son test|Dib-u-eegis iyo imtixaan|ክለሳን ፈተናን|مرور و امتحان نهایی|مرور و آزمون پایانی|Repaso y prueba final|المراجعة والاختبار النهائي|Repetition og afsluttende test
`);
rows(Object.values(Q),`
Posłuchaj. Co słyszysz?|Dinle. Ne duyuyorsun?|Dhageyso. Maxaad maqashay?|ጽን በል። እንታይ ሰሚዕካ?|گوش کن. چه می‌شنوی؟|گوش کن. چه می‌شنوی؟|Escucha. ¿Qué oyes?|سمع. شنو سمعتي؟|Lyt. Hvad hører du?
Która litera pasuje?|Hangi harf uygun?|Xarafkee ku habboon?|ኣየናይ ፊደል ይሰማማዕ?|کدام حرف مناسب است؟|کدام حرف مناسب است؟|¿Qué letra encaja?|أشنو هو الحرف المناسب؟|Hvilket bogstav passer?
Wybierz poprawną odpowiedź.|Doğru cevabı seç.|Dooro jawaabta saxda ah.|ቅኑዕ መልሲ ምረጽ።|جواب درست را انتخاب کن.|پاسخ درست را انتخاب کن.|Elige la respuesta correcta.|اختار الجواب الصحيح.|Vælg det rigtige svar.
Przepisz przykład dokładnie.|Örneği aynen yaz.|Tusaalaha si sax ah u qor.|ነቲ ኣብነት ብልክዕ ጽሓፎ።|مثال را دقیق بنویس.|مثال را عیناً بنویس.|Copia el ejemplo exactamente.|كتب المثال كيف ما هو.|Skriv eksemplet nøjagtigt.
Która litera jest samogłoską?|Hangi harf ünlüdür?|Xarafkee shaqal ah?|ኣየናይ ፊደል ኣድመጺ እዩ?|کدام حرف صدادار است؟|کدام حرف صدادار است؟|¿Qué letra es una vocal?|أشنو هو الحرف المتحرك؟|Hvilket bogstav er en vokal?
Która litera jest spółgłoską?|Hangi harf ünsüzdür?|Xarafkee shibbane ah?|ኣየናይ ፊደል ተደመጺ እዩ?|کدام حرف بی‌صدا است؟|کدام حرف بی‌صدا است؟|¿Qué letra es una consonante?|أشنو هو الحرف الساكن؟|Hvilket bogstav er en konsonant?
Uzupełnij brakujące litery.|Eksik harfleri tamamla.|Buuxi xarfaha maqan.|ዝጎደሉ ፊደላት ምላእ።|حروف گمشده را تکمیل کن.|حروف جاافتاده را کامل کن.|Completa las letras que faltan.|كمل الحروف الناقصين.|Udfyld de manglende bogstaver.
Posłuchaj i wpisz słowo.|Dinle ve kelimeyi yaz.|Dhageyso oo qor erayga.|ጽን ኢልካ ቃሉ ጽሓፍ።|گوش کن و کلمه را بنویس.|گوش کن و کلمه را بنویس.|Escucha y escribe la palabra.|سمع وكتب الكلمة.|Lyt og skriv ordet.
Wybierz tę samą literę.|Aynı harfi seç.|Dooro xarafka la midka ah.|ተመሳሳሊ ፊደል ምረጽ።|همان حرف را انتخاب کن.|همان حرف را انتخاب کن.|Elige la misma letra.|اختار نفس الحرف.|Vælg det samme bogstav.
Które słowo ma długą samogłoskę?|Hangi kelimede uzun ünlü var?|Eraygee leh shaqal dheer?|ኣየናይ ቃል ነዊሕ ድምጺ ኣለዎ?|کدام کلمه صدای بلند دارد؟|کدام کلمه واکهٔ بلند دارد؟|¿Qué palabra tiene una vocal larga?|فأشنو من كلمة كاين صوت طويل؟|Hvilket ord har en lang vokallyd?
`);
extend(lessons[0].q[5].question,'W którą stronę czytasz po niderlandzku?|Felemenkçe hangi yönde okunur?|Jiho noocee ah ayaa Dutch loo akhriyaa?|ብኣየናይ ኣንፈት ኢኻ ደች እተንብብ?|هالندی را به کدام جهت می‌خوانی؟|هلندی را به کدام جهت می‌خوانی؟|¿En qué dirección se lee neerlandés?|فأشنو من اتجاه كنقراو الهولندية؟|Hvilken retning læser du nederlandsk i?');
rows(lessons.flatMap(l=>l.pages.map(p=>p.desc)),`
Cześć! Jestem sAAm. Pomogę ci uczyć się niderlandzkiego. Słuchaj, patrz i powtarzaj.|Merhaba! Ben sAAm. Felemenkçe öğrenmene yardım edeceğim. Dinle, bak ve tekrar et.|Salaan! Waxaan ahay sAAm. Waxaan kaa caawinayaa barashada Dutch. Dhageyso, eeg oo ku celi.|ሰላም! ኣነ sAAm እየ። ደች ክትመሃር ክሕግዘካ እየ። ጽን በል፣ ርአ፣ ድገም።|سلام! من sAAm هستم. برای یادگیری زبان هالندی کمکت می‌کنم. گوش کن، ببین و تکرار کن.|سلام! من sAAm هستم. کمکت می‌کنم هلندی یاد بگیری. گوش کن، نگاه کن و تکرار کن.|¡Hola! Soy sAAm. Te ayudo a aprender neerlandés. Escucha, mira y repite.|سلام! أنا sAAm. غادي نعاونك تتعلم الهولندية. سمع وشوف وعاود.|Hej! Jeg er sAAm. Jeg hjælper dig med at lære nederlandsk. Lyt, se og gentag.
Kliknij słowo, aby je usłyszeć. Użyj wolnego tempa i powtórz słowo na głos.|Kelimeyi duymak için tıkla. Gerekirse yavaş dinle ve sesli tekrar et.|Guji erayga si aad u maqasho. Si tartiib ah u dhageyso oo kor u sheeg.|ቃል ጠዊቕካ ስማዓዮ። ቀስ ኢልካ ስማዕ፣ ዓው ኢልካ ድገሞ።|روی کلمه کلیک کن، آهسته گوش کن و با صدای بلند تکرار کن.|روی کلمه کلیک کن، آهسته گوش بده و بلند تکرار کن.|Pulsa una palabra para oírla. Escucha más despacio si hace falta y repite en voz alta.|كليكي على الكلمة باش تسمعها. إلا بغيتي سمع بشوية وعاود بصوت عالي.|Klik på et ord for at høre det. Lyt langsomt om nødvendigt, og gentag højt.
Czytamy i piszemy od lewej do prawej. Litery h-a-l-l-o tworzą słowo hallo.|Soldan sağa okur ve yazarız. h-a-l-l-o harfleri hallo kelimesini oluşturur.|Bidix ilaa midig ayaan wax u akhrinaa una qornaa. h-a-l-l-o waxay noqdaan hallo.|ካብ ጸጋም ናብ የማን ነንብብን ንጽሕፍን። h-a-l-l-o ናብ hallo ይኸውን።|از چپ به راست می‌خوانیم و می‌نویسیم. حروف h-a-l-l-o کلمهٔ hallo را می‌سازند.|از چپ به راست می‌خوانیم و می‌نویسیم. h-a-l-l-o می‌شود hallo.|Leemos y escribimos de izquierda a derecha. Las letras h-a-l-l-o forman hallo.|كنقراو ونكتبو من اليسار لليمين. h-a-l-l-o كتعطي hallo.|Vi læser og skriver fra venstre mod højre. h-a-l-l-o bliver til hallo.
Alfabet ma 26 liter. Wielka i mała litera tworzą parę.|Alfabede 26 harf vardır. Büyük ve küçük harfler eşleşir.|Alifbeetadu waxay leedahay 26 xaraf. Xaraf weyn iyo mid yar waa isku lammaane.|ኣልፋቤት 26 ፊደላት ኣለዎ። ዓቢን ንእሽቶን ፊደል ጽምዲ እዮም።|الفبا ۲۶ حرف دارد. حروف بزرگ و کوچک جفت هم هستند.|الفبا ۲۶ حرف دارد. حروف بزرگ و کوچک با هم جفت می‌شوند.|El alfabeto tiene 26 letras. Las mayúsculas y minúsculas forman parejas.|الحروف الهولندية عددها 26. كل حرف كبير عندو حرف صغير مقابل.|Alfabetet har 26 bogstaver. Store og små bogstaver hører sammen.
Słuchaj nazw liter i obserwuj ich kształt.|Harflerin adlarını dinle; büyük ve küçük şekillerine bak.|Dhageyso magacyada xarfaha, eeg qaabkooda weyn iyo yar.|ስም ፊደላት ስማዕ። ቅርጺ ዓቢን ንእሽቶን ርአ።|نام حروف را گوش کن و شکل بزرگ و کوچک آن‌ها را ببین.|نام حروف را گوش کن و به شکل بزرگ و کوچک آن‌ها دقت کن.|Escucha los nombres y observa las formas mayúsculas y minúsculas.|سمع سميات الحروف وشوف الشكل الكبير والصغير.|Lyt til bogstavernes navne, og se deres store og små former.
Nazwa litery nie zawsze brzmi tak samo jak jej dźwięk w słowie. Powtórz litery.|Harf adı, kelimedeki sesiyle her zaman aynı değildir. Tekrar et.|Magaca xarafku mar walba lama mid aha dhawaaqiisa erayga. Ku celi.|ስም ፊደል ኩሉ ግዜ ከም ድምጹ ኣብ ቃል ኣይኮነን። ድገሞ።|نام حرف همیشه با صدای آن در کلمه یکسان نیست. تکرار کن.|نام حرف همیشه با صدای آن در کلمه یکسان نیست. تکرار کن.|El nombre de una letra no siempre coincide con su sonido en una palabra. Repite.|سمية الحرف ماشي ديما بحال الصوت ديالو فالكلمة. عاود.|Et bogstavs navn er ikke altid dets lyd i et ord. Gentag.
To ostatnie osiem liter. Ćwicz pisanie na papierze.|Son sekiz harf bunlar. Kâğıda yazma alıştırması yap.|Kuwani waa siddeedda xaraf ee ugu dambeeya. Warqad ku qor.|እዚኣቶም ናይ መወዳእታ ሸሞንተ ፊደላት እዮም። ኣብ ወረቐት ጽሓፍ።|این هشت حرف آخر است. نوشتن روی کاغذ را تمرین کن.|این هشت حرف آخر هستند. نوشتن روی کاغذ را تمرین کن.|Son las últimas ocho letras. Practica escribiéndolas en papel.|هادو آخر ثمانية حروف. تدرب تكتبهم فالورقة.|Det er de sidste otte bogstaver. Øv dig i at skrive dem på papir.
Pięć głównych samogłosek to a, e, i, o, u. Czasem także y.|Beş temel ünlü a, e, i, o, u'dur. Bazen y de ünlüdür.|Shanta shaqal ee muhiimka ah waa a, e, i, o, u. Mararka qaar y sidoo kale.|ሓሙሽተ ቀንዲ ኣድመጽቲ a, e, i, o, u እዮም። ሓደ ሓደ ግዜ y እውን።|پنج حرف صدادار اصلی a, e, i, o, u است. گاهی y نیز صدادار است.|پنج حرف صدادار اصلی a, e, i, o, u هستند. گاهی y نیز صدادار است.|Las cinco vocales principales son a, e, i, o, u. A veces también y.|الحروف المتحركة الرئيسية خمسة: a, e, i, o, u. حتى y مرات.|De fem vigtigste vokaler er a, e, i, o, u. Nogle gange også y.
W kat słyszysz a, w pen słyszysz e. Posłuchaj i znajdź samogłoskę.|kat içinde a, pen içinde e duyarsın. Dinle ve ünlüyü bul.|kat waxaad ka maqashaa a, pen waxaad ka maqashaa e. Dhageyso oo hel shaqalka.|ኣብ kat a ትሰምዕ፣ ኣብ pen e። ጽን በል እሞ ኣድመጺ ርኸብ።|در kat صدای a و در pen صدای e را می‌شنوی. گوش کن و حرف صدادار را پیدا کن.|در kat صدای a و در pen صدای e را می‌شنوی. گوش کن و حرف صدادار را پیدا کن.|En kat oyes a y en pen oyes e. Escucha y busca la vocal.|ف kat كتسمع a وف pen كتسمع e. سمع وقلب على الحرف المتحرك.|I kat hører du a, i pen hører du e. Lyt og find vokalen.
Spółgłoski często stoją przed lub po samogłosce. Usta, język i zęby pomagają je wymawiać.|Ünsüzler genellikle ünlüden önce veya sonra gelir. Dudak, dil ve dişler sesi oluşturur.|Shibbanayaashu waxay ka horreeyaan ama ka dambeeyaan shaqalka. Afka, carrabka iyo ilkaha ayaa caawiya.|ተደመጽቲ ቅድሚ ወይ ድሕሪ ኣድመጺ ይመጹ። ከናፍር፣ ልሳንን ኣስናንን ይሕግዙ።|حروف بی‌صدا اغلب پیش یا پس از حرف صدادار می‌آیند. لب، زبان و دندان کمک می‌کنند.|حروف بی‌صدا معمولاً قبل یا بعد از حرف صدادار می‌آیند. لب، زبان و دندان به تلفظ کمک می‌کنند.|Las consonantes suelen ir antes o después de una vocal. Usamos labios, lengua y dientes.|الحروف الساكنة كتجي غالبا قبل ولا من بعد حرف متحرك. الشفايف واللسان والسنان كيساعدو.|Konsonanter står ofte før eller efter en vokal. Læber, tunge og tænder hjælper med lyden.
Posłuchaj pierwszego dźwięku każdego słowa i powtórz na głos.|Her kelimenin ilk sesini dinle ve sesli tekrar et.|Dhageyso dhawaaqa ugu horreeya ee eray kasta oo kor u sheeg.|ናይ ነፍሲ ወከፍ ቃል ቀዳማይ ድምጺ ስማዕ፣ ዓው ኢልካ ድገም።|به صدای نخست هر کلمه گوش کن و بلند تکرار کن.|به صدای اول هر کلمه گوش بده و بلند تکرار کن.|Escucha el primer sonido de cada palabra y repite en voz alta.|سمع أول صوت فكل كلمة وعاود بصوت عالي.|Lyt til den første lyd i hvert ord, og gentag højt.
W tych sylabach jedna litera oznacza krótki dźwięk, dwie – długi. Porównaj man i maan.|Bu kapalı hecelerde tek harf kısa, iki harf uzun sesi gösterir. man ve maan'ı karşılaştır.|Shibbanahan xiran hal xaraf waa dhawaaq gaaban, laba waa dheer. Isbarbar dhig man iyo maan.|ኣብዞም ዕጹዋት ክፍለ ቃላት ሓደ ፊደል ሓጺር፣ ክልተ ነዊሕ ድምጺ እዩ። man እና maan ኣወዳድር።|در این هجاهای بسته یک حرف صدای کوتاه و دو حرف صدای بلند را نشان می‌دهد. man و maan را مقایسه کن.|در این هجاهای بسته یک حرف صدای کوتاه و دو حرف صدای بلند دارد. man و maan را مقایسه کن.|En estas sílabas cerradas una letra indica sonido corto y dos sonido largo. Compara man y maan.|فهاد المقاطع المسدودة حرف واحد كيعطي صوت قصير وجوج صوت طويل. قارن man و maan.|I disse lukkede stavelser står ét bogstav for kort lyd og to for lang. Sammenlign man og maan.
Długie i krótkie samogłoski różnią się brzmieniem. Długie i często zapisujemy ie (vis / vies).|Kısa ve uzun ünlülerin sesleri farklıdır. Uzun i genellikle ie yazılır: vis / vies.|Shaqalka dheer iyo gaaban way kala dhawaaq duwan yihiin. i dheer badanaa waa ie: vis / vies.|ነዊሕን ሓጺርን ኣድመጽቲ ይፈላለዩ። ነዊሕ i ብዙሕ ግዜ ie ይጸሓፍ።|صداهای کوتاه و بلند فرق دارند. صدای بلند i اغلب ie نوشته می‌شود: vis / vies.|واکه‌های کوتاه و بلند کیفیت متفاوتی دارند. i بلند اغلب ie نوشته می‌شود: vis / vies.|Los sonidos largos y cortos también suenan distintos. La i larga se escribe a menudo ie: vis / vies.|الصوت الطويل والقصير مختلفين. i الطويلة غالبا كتكتب ie: vis / vies.|Korte og lange vokaler lyder også forskelligt. Lang i skrives ofte ie: vis / vies.
Czasami jedna litera oznacza długi dźwięk: ma-ken, bo-men. Ucz się całych słów.|Bazen tek harf uzun sesi gösterir: ma-ken, bo-men. Kelimeyi bütün öğren.|Mararka qaar hal xaraf wuxuu leeyahay dhawaaq dheer: ma-ken, bo-men. Baro erayga oo dhan.|ሓደ ሓደ ግዜ ሓደ ፊደል ነዊሕ ድምጺ ኣለዎ። ma-ken, bo-men። ምሉእ ቃል ተማሃር።|گاهی یک حرف صدای بلند دارد: ma-ken، bo-men. کلمه را کامل یاد بگیر.|گاهی یک حرف صدای بلند دارد: ma-ken، bo-men. کلمه را کامل یاد بگیر.|A veces una sola letra indica un sonido largo: ma-ken, bo-men. Aprende la palabra completa.|مرات حرف واحد كيعطي صوت طويل: ma-ken, bo-men. تعلم الكلمة كاملة.|Nogle gange angiver ét bogstav en lang lyd: ma-ken, bo-men. Lær hele ordet.
W kaas i been dwie jednakowe samogłoski tworzą jeden długi dźwięk.|kaas ve been'deki iki aynı ünlü tek uzun ses oluşturur.|kaas iyo been waxay leeyihiin laba shaqal oo isku mid ah, hal dhawaaq dheer.|ኣብ kaas እና been ክልተ ተመሳሰልቲ ኣድመጽቲ ሓደ ነዊሕ ድምጺ ይፈጥሩ።|در kaas و been دو حرف صدادار یکسان یک صدای بلند می‌سازند.|در kaas و been دو حرف صدادار مشابه یک صدای بلند می‌سازند.|En kaas y been dos vocales iguales forman un sonido largo.|ف kaas و been جوج حروف متحركة بحال بحال كيعطيو صوت طويل واحد.|I kaas og been danner to ens vokaler én lang lyd.
oo, uu i ie również tworzą jeden dźwięk. Zwróć uwagę na pisownię.|oo, uu ve ie de tek ses oluşturur. Yazılışlarına dikkat et.|oo, uu iyo ie sidoo kale hal dhawaaq ayay sameeyaan. Eeg higgaadda.|oo, uu, ie ሓደ ድምጺ ይፈጥሩ። ኣጸሓሕፋ ርአ።|oo، uu و ie نیز یک صدا می‌سازند. به املا توجه کن.|oo، uu و ie نیز یک صدا می‌سازند. به املا توجه کن.|oo, uu e ie también forman un sonido. Fíjate en la escritura.|حتى oo و uu و ie كيعطيو صوت واحد. ركز على الكتابة.|oo, uu og ie danner også én lyd. Bemærk stavningen.
Posłuchaj ui w huis i eu w neus. Powtórz powoli.|huis içindeki ui ve neus içindeki eu sesini dinle. Yavaşça tekrar et.|Dhageyso ui ee huis iyo eu ee neus. Si tartiib ah ugu celi.|ኣብ huis ui፣ ኣብ neus eu ስማዕ። ቀስ ኢልካ ድገም።|به ui در huis و eu در neus گوش کن. آهسته تکرار کن.|به ui در huis و eu در neus گوش بده. آهسته تکرار کن.|Escucha ui en huis y eu en neus. Repite despacio.|سمع ui ف huis و eu ف neus. عاود بشوية.|Lyt til ui i huis og eu i neus. Gentag langsomt.
oe brzmi jak w boek. ij i ei zwykle brzmią tak samo; ucz się pisowni słów.|oe, boek'taki gibi okunur. ij ve ei genellikle aynı duyulur; yazılışlarını öğren.|oe waxaa loo dhawaaqaa sida boek. ij iyo ei badanaa isku dhawaaq bay leeyihiin; baro higgaadda.|oe ከም ኣብ boek ይስማዕ። ij እና ei ብዙሕ ግዜ ሓደ ድምጺ እዮም።|oe مانند boek تلفظ می‌شود. ij و ei معمولاً یک صدا دارند؛ املای هر کلمه را یاد بگیر.|oe مانند boek تلفظ می‌شود. ij و ei معمولاً یک صدا دارند؛ املای کلمات را یاد بگیر.|oe suena como en boek. ij y ei normalmente suenan igual; aprende la ortografía de cada palabra.|oe كتسمع بحال ف boek. ij و ei غالبا بحال بحال فالصوت؛ تعلم كيفاش كتكتب كل كلمة.|oe lyder som i boek. ij og ei lyder normalt ens; lær hvert ords stavning.
g i ch w wielu akcentach brzmią podobnie. Dźwięk powstaje z tyłu ust. Nie napinaj głosu.|g ve ch birçok aksanda benzer duyulur. Ses ağzın arkasında oluşur; zorlama.|g iyo ch lahjado badan way isku dhow yihiin. Dhawaaqu gadaasha afka ayuu ka yimaadaa. Ha isku qasbin.|g እና ch ኣብ ብዙሓት ኣዘራርባ ይመሳሰሉ። ድምጹ ኣብ ድሕሪት ኣፍ ይፍጠር። ኣይትግደድ።|g و ch در بسیاری از لهجه‌ها شبیه هم‌اند. صدا از عقب دهان ساخته می‌شود؛ فشار نیاور.|g و ch در بسیاری از لهجه‌ها شبیه هم هستند. صدا در عقب دهان ایجاد می‌شود؛ فشار نیاور.|g y ch suenan parecido en muchos acentos. El sonido se forma atrás en la boca. No fuerces la voz.|g و ch فبزاف ديال اللهجات كيتشابهو. الصوت كيخرج من اللور ديال الفم. ما تضغطش على صوتك.|g og ch lyder ens i mange dialekter. Lyden dannes bagest i munden. Pres ikke stemmen.
Na początku school słyszysz s, potem ch. Wymów powoli, potem całe słowo.|school başında s, sonra ch sesi gelir. Önce yavaş, sonra tüm kelimeyi söyle.|Bilowga school waxaad maqashaa s kadib ch. Marka hore tartiib, kadib erayga oo dhan sheeg.|ኣብ መጀመርታ school s ከምኡውን ch ይስማዕ። ቀስ ኢልካ፣ ድሕሪኡ ምሉእ ቃል በል።|در آغاز school نخست s و سپس ch را می‌شنوی. آهسته و بعد کامل بگو.|در ابتدای school ابتدا s سپس ch شنیده می‌شود. آهسته و سپس کل کلمه را بگو.|Al principio de school oyes s y después ch. Dilo despacio y luego la palabra entera.|فبداية school كتسمع s ومن بعد ch. قولها بشوية ومن بعد الكلمة كاملة.|I starten af school hører du s efterfulgt af ch. Sig det langsomt og derefter hele ordet.
Czytaj dźwięki od lewej do prawej i połącz je w słowo. Powiedz powoli, potem normalnie.|Sesleri soldan sağa oku ve kelime oluştur. Önce yavaş, sonra normal söyle.|Dhawaaqyada bidix ilaa midig u akhri oo isku dar. Marka hore tartiib, kadib caadi.|ድምጽታት ካብ ጸጋም ናብ የማን ኣንብብ። ኣብ ሓደ ቃል ኣዋህዶም። ቀስ ኢልካ በል።|صداها را از چپ به راست بخوان و یک کلمه بساز. نخست آهسته، سپس عادی بگو.|صداها را از چپ به راست بخوان و به یک کلمه تبدیل کن. اول آهسته و بعد عادی بگو.|Lee los sonidos de izquierda a derecha y únelos. Di la palabra despacio y luego normal.|قرا الأصوات من اليسار لليمين وجمعهم فكلمة. قولها بشوية ومن بعد عادي.|Læs lydene fra venstre mod højre, og sæt dem sammen. Sig ordet langsomt og derefter normalt.
Niektóre grupy liter czyta się razem: oe, ui, sch. Połącz z resztą słowa.|oe, ui ve sch gibi harf gruplarını birlikte oku ve kelimenin kalanıyla birleştir.|Kooxaha oe, ui iyo sch waa la wada akhriyaa. Ku dar inta kale ee erayga.|oe፣ ui፣ sch ብሓባር ይንበቡ። ምስ ዝተረፈ ቃል ኣዋህድ።|گروه‌های oe، ui و sch را یکجا بخوان و با بقیهٔ کلمه ترکیب کن.|گروه‌های oe، ui و sch را با هم بخوان و با بقیهٔ کلمه ترکیب کن.|Lee juntos los grupos oe, ui y sch, y combínalos con el resto de la palabra.|قرا مجموعات oe و ui و sch مجموعين وربطهم مع باقي الكلمة.|Læs bogstavgrupperne oe, ui og sch samlet, og sæt dem sammen med resten af ordet.
Zdanie składa się ze słów oddzielonych spacjami. Zwykle zaczyna się wielką literą i kończy kropką.|Cümle boşluklarla ayrılmış kelimelerden oluşur. Genelde büyük harfle başlar ve noktayla biter.|Jumladu waxay ka kooban tahay erayo kala bannaan. Badanaa waxay ku bilaabataa xaraf weyn, kuna dhammaataa dhibic.|ሓረግ ካብ ቃላት ይቐውም። ኣብ መንጎ ቃላት ክፍተት ኣሎ። ብዓቢ ፊደል ይጅምር፣ ብነጥቢ ይውዳእ።|جمله از کلمات جدا با فاصله ساخته می‌شود. معمولاً با حرف بزرگ شروع و با نقطه پایان می‌یابد.|جمله از واژه‌هایی با فاصله ساخته می‌شود. معمولاً با حرف بزرگ آغاز و با نقطه تمام می‌شود.|Una frase tiene palabras separadas por espacios. Suele empezar con mayúscula y terminar con punto.|الجملة فيها كلمات بيناتهم فراغ. غالبا كتبدا بحرف كبير وكتسالي بنقطة.|En sætning består af ord adskilt af mellemrum. Den begynder normalt med stort bogstav og slutter med punktum.
Powtórz alfabet, samogłoski, spółgłoski i grupy liter. Czytaj na głos.|Alfabeyi, ünlüleri, ünsüzleri ve harf gruplarını tekrar et. Sesli oku.|Ku celi alifbeetada, shaqallada, shibbanayaasha iyo kooxaha xarfaha. Kor u akhri.|ፊደላት፣ ኣድመጽቲ፣ ተደመጽትን ጉጅለ ፊደላትን ድገም። ዓው ኢልካ ኣንብብ።|الفبا، حروف صدادار، بی‌صدا و گروه حروف را مرور کن. بلند بخوان.|الفبا، حروف صدادار، بی‌صدا و گروه حروف را مرور کن. بلند بخوان.|Repasa el alfabeto, vocales, consonantes y grupos de letras. Lee en voz alta.|راجع الحروف المتحركة والساكنة ومجموعات الحروف. قرا بصوت عالي.|Gentag alfabetet, vokalerne, konsonanterne og bogstavgrupperne. Læs højt.
Test obejmuje cały moduł. Nie ma limitu czasu. Możesz powtórzyć. Wynik co najmniej 80% kończy lekcję.|Test tüm modülü kapsar. Süre sınırı yok. Tekrar deneyebilirsin. En az %80 ile ders tamamlanır.|Imtixaanku wuxuu ka kooban yahay cutubka oo dhan. Waqti xaddidan ma jiro. Mar kale isku day. 80% ama ka badan waad dhammaysay.|ፈተና ንምሉእ ክፍሊ ይሽፍን። ግዜ ደረት የለን። እንደገና ፈትን። 80% ወይ ልዕሊኡ ትምህርቲ ትውድእ።|امتحان از تمام بخش است. محدودیت وقت نیست. دوباره کوشش کن. ۸۰٪ یا بیشتر درس را تکمیل می‌کند.|آزمون کل بخش را پوشش می‌دهد. محدودیت زمانی ندارد. دوباره تلاش کن. با دست‌کم ۸۰٪ درس کامل می‌شود.|La prueba abarca todo el módulo. No hay límite de tiempo. Puedes repetirla. Con un 80% o más completas la lección.|الاختبار فيه الوحدة كاملة. ما كاينش وقت محدود. تقدر تعاود. ب80% ولا كثر كتكمّل الدرس.|Testen dækker hele modulet. Ingen tidsgrænse. Prøv igen, hvis du vil. Mindst 80% afslutter lektionen.
`);
function extendUI(ui){rows(Object.values(ui),`
Cześć! Jestem sAAm.|Merhaba! Ben sAAm.|Salaan! Waxaan ahay sAAm.|ሰላም! ኣነ sAAm እየ።|سلام! من sAAm هستم.|سلام! من sAAm هستم.|¡Hola! Soy sAAm.|سلام! أنا sAAm.|Hej! Jeg er sAAm.
Twój partner językowy. Uczymy się niderlandzkiego od zera, krok po kroku.|Dil arkadaşın. Birlikte sıfırdan adım adım Felemenkçe öğreniyoruz.|Saaxiibkaaga luqadda. Waxaan Dutch ka baranaynaa bilow ilaa tallaabo tallaabo.|መሓዛኻ ናይ ቋንቋ። ካብ መጀመርታ ቀስ ብቐስ ደች ንመሃር።|دوست زبانی تو. زبان هالندی را از صفر، گام به گام یاد می‌گیریم.|دوست زبانی تو. هلندی را از صفر، قدم به قدم یاد می‌گیریم.|Tu compañero de idioma. Aprendemos neerlandés desde cero, paso a paso.|صاحبك فاللغة. غادي نتعلمو الهولندية من الصفر خطوة بخطوة.|Din sprogmakker. Vi lærer nederlandsk fra bunden, trin for trin.
Wybierz język pomocy|Destek dilini seç|Dooro luqadda caawinta|ናይ ሓገዝ ቋንቋ ምረጽ|زبان کمکی را انتخاب کن|زبان کمکی را انتخاب کن|Elige tu idioma de apoyo|اختار اللغة اللي تعاونك|Vælg dit støttesprog
Rozpocznij naukę|Öğrenmeye başla|Bilow barashada|ትምህርቲ ጀምር|آغاز یادگیری|شروع یادگیری|Empieza a aprender|بدا تتعلم|Start med at lære
15 modułów|15 modül|15 cutub|15 ክፍልታት|۱۵ بخش|۱۵ بخش|Los 15 módulos|15 وحدة|De 15 moduler
Zacznij od modułu 1. Ucz się we własnym tempie.|1. modülden başla. Kendi hızında öğren.|Ka bilow cutubka 1. U baro xawaarahaaga.|ካብ ክፍሊ 1 ጀምር። ብናትካ ፍጥነት ተማሃር።|از بخش ۱ شروع کن. به سرعت خودت یاد بگیر.|از بخش ۱ شروع کن. با سرعت خودت یاد بگیر.|Empieza por el módulo 1. Aprende a tu ritmo.|بدا بالوحدة 1. تعلم على مهلك.|Begynd med modul 1. Lær i dit eget tempo.
lekcji|ders|cashar|ትምህርቲ|درس|درس|lecciones|دروس|lektioner
ukończono|tamamlandı|la dhammeeyey|ተወዲኡ|تکمیل شد|تکمیل شد|completado|تكمل|gennemført
Wkrótce|Yakında|Dhawaan|ኣብ ቀረባ ግዜ|به‌زودی|به‌زودی|Próximamente|قريبا|Kommer snart
Ten moduł będzie dostępny później. Zacznij od modułu 1.|Bu modül daha sonra açılacak. 1. modülden başla.|Cutubkan goor dambe ayuu diyaar noqon doonaa. Ka bilow 1.|እዚ ክፍሊ ጸኒሑ ይዳሎ። ካብ ክፍሊ 1 ጀምር።|این بخش بعداً آماده می‌شود. از بخش ۱ شروع کن.|این بخش بعداً آماده می‌شود. از بخش ۱ شروع کن.|Este módulo estará disponible más adelante. Empieza por el módulo 1.|هاد الوحدة غادي توجد من بعد. بدا بالوحدة 1.|Dette modul bliver tilgængeligt senere. Begynd med modul 1.
Wstecz|Geri|Dib|ተመለስ|بازگشت|بازگشت|Atrás|رجع|Tilbage
Wszystkie moduły|Tüm modüller|Dhammaan cutubyada|ኩሎም ክፍልታት|همه بخش‌ها|همه بخش‌ها|Todos los módulos|جميع الوحدات|Alle moduler
Wyjaśnienie|Açıklama|Sharaxaad|መግለጺ|توضیح|توضیح|Explicación|الشرح|Forklaring
Ćwiczenia|Alıştırma|Tababar|ልምምድ|تمرین|تمرین|Practicar|تدريب|Øvelser
Test|Test|Imtixaan|ፈተና|امتحان|آزمون|Prueba|اختبار|Test
Posłuchaj|Dinle|Dhageyso|ስማዕ|گوش کن|گوش بده|Escuchar|سمع|Lyt
Powoli|Yavaş|Si tartiib ah|ቀስ ኢልካ|آهسته|آهسته|Despacio|بشوية|Langsomt
Kliknij przykład, posłuchaj i powtórz na głos.|Örneğe tıkla, dinle ve sesli tekrar et.|Guji tusaalaha, dhageyso oo kor u sheeg.|ኣብነት ጠዊቕካ ስማዕ፣ ዓው ኢልካ ድገም።|روی مثال کلیک کن، گوش کن و بلند تکرار کن.|روی مثال کلیک کن، گوش بده و بلند تکرار کن.|Pulsa un ejemplo, escucha y repite en voz alta.|كليكي على المثال، سمع وعاود بصوت عالي.|Klik på et eksempel, lyt og gentag højt.
Dalej|İleri|Xiga|ቀጽል|بعدی|بعدی|Siguiente|التالي|Næste
Sprawdź|Kontrol et|Hubi|ኣረጋግጽ|بررسی|بررسی|Comprobar|تأكد|Kontrollér
Wpisz tutaj|Buraya yaz|Halkan ku qor|ኣብዚ ጽሓፍ|اینجا بنویس|اینجا بنویس|Escribe aquí|كتب هنا|Skriv her
Brawo!|Aferin!|Waa ku fiican tahay!|ጽቡቕ ጌርካ!|آفرین!|آفرین!|¡Muy bien!|برافو!|Flot!
Nie całkiem. Poprawna odpowiedź:|Tam değil. Doğru cevap:|Weli sax ma aha. Jawaabta saxda ah:|ገና ቅኑዕ ኣይኮነን። ቅኑዕ መልሲ፦|هنوز درست نیست. جواب درست:|هنوز درست نیست. پاسخ درست:|No del todo. La respuesta correcta es:|ماشي بالضبط. الجواب الصحيح:|Ikke helt. Det rigtige svar er:
Ćwicz ponownie|Tekrar alıştırma yap|Mar kale tababar|ደጊምካ ተለማመድ|دوباره تمرین کن|دوباره تمرین کن|Practicar de nuevo|عاود تدرب|Øv igen
Ćwiczenia zakończone!|Alıştırma tamamlandı!|Tababarku wuu dhammaaday!|ልምምድ ተወዲኡ!|تمرین تمام شد!|تمرین تمام شد!|¡Práctica terminada!|ساليتي التدريب!|Øvelsen er færdig!
Test zakończony|Test tamamlandı|Imtixaankii wuu dhammaaday|ፈተና ተወዲኡ|امتحان تمام شد|آزمون تمام شد|Prueba terminada|الاختبار سالا|Test afsluttet
Lekcja ukończona. Przejdź do następnej.|Dersi tamamladın. Sonraki derse geç.|Waad dhammeeysay casharka. U gudub kan xiga.|ትምህርቲ ወዲእካ። ናብ ቀጻሊ ኪድ።|درس را تکمیل کردی. به درس بعدی برو.|درس را تمام کردی. به درس بعدی برو.|Has completado la lección. Pasa a la siguiente.|كملتي الدرس. دوز للدرس التالي.|Du har gennemført lektionen. Gå videre til den næste.
Ćwicz i spróbuj ponownie. Potrzebujesz 80%.|Tekrar çalış ve dene. %80 gerekiyor.|Tababar oo mar kale isku day. Waxaad u baahan tahay 80%.|ደጊምካ ተለማመድን ፈትንን። 80% የድሊ።|تمرین کن و دوباره کوشش کن. ۸۰٪ لازم است.|تمرین کن و دوباره امتحان بده. ۸۰٪ لازم است.|Practica e inténtalo de nuevo. Necesitas un 80%.|تدرب وعاود جرب. خاصك 80%.|Øv dig og prøv igen. Du skal have 80%.
Możesz ćwiczyć ponownie lub zrobić test.|Tekrar çalışabilir veya test yapabilirsin.|Waad ku celin kartaa tababarka ama imtixaan geli.|ደጊምካ ተለማመድ ወይ ፈተና ውሰድ።|دوباره تمرین کن یا امتحان بده.|دوباره تمرین کن یا آزمون بده.|Puedes practicar otra vez o hacer la prueba.|تقدر تعاود التدريب ولا دير الاختبار.|Du kan øve igen eller tage testen.
Następna lekcja|Sonraki ders|Casharka xiga|ቀጻሊ ትምህርቲ|درس بعدی|درس بعدی|Siguiente lección|الدرس التالي|Næste lektion
To ostatnia lekcja. Sprawdź postęp w menu.|Son derse ulaştın. İlerlemeni menüde gör.|Waxaad gaartay casharkii ugu dambeeyay. Horumarka ka eeg menu-ga.|ናብ መወዳእታ ትምህርቲ በጺሕካ። ምዕባለኻ ኣብ ምናሌ ርአ።|به درس آخر رسیدی. پیشرفت خود را در منو ببین.|به درس آخر رسیدی. پیشرفت خود را در منو ببین.|Has llegado a la última lección. Consulta tu progreso en el menú.|وصلتي لآخر درس. شوف التقدم ديالك فالمينو.|Du er ved sidste lektion. Se dine fremskridt i menuen.
poprawnie|doğru|sax|ቅኑዕ|درست|درست|correctas|صحيح|rigtige
Brak niderlandzkiego głosu. Włącz go w przeglądarce lub urządzeniu.|Felemenkçe ses yok. Tarayıcıda veya cihazda etkinleştir.|Cod Dutch ah ma jiro. Ka dhaqaaji biraawsarka ama qalabka.|ደች ድምጺ የለን። ኣብ መሳርሒኻ ኣንቅሖ።|صدای هالندی در دسترس نیست. آن را در مرورگر یا دستگاه فعال کن.|صدای هلندی موجود نیست. آن را در مرورگر یا دستگاه فعال کن.|No hay voz neerlandesa. Actívala en el navegador o dispositivo.|ما كاينش صوت هولندي. فعّلو فالمتصفح ولا الجهاز.|Ingen nederlandsk stemme. Aktivér den i browseren eller på enheden.
Pomoc|Yardım|Caawin|ሓገዝ|کمک|راهنما|Ayuda|مساعدة|Hjælp
Wybierz język, czytaj, słuchaj i powtarzaj. Ćwicz i zrób test. Postęp jest zapisywany w tej przeglądarce.|Dil seç, oku, dinle ve tekrar et. Alıştırma ve test yap. İlerlemen bu tarayıcıda saklanır.|Dooro luqad, akhri, dhageyso oo ku celi. Tababar oo imtixaan geli. Horumarka wuxuu ku kaydsan yahay biraawsarkan.|ቋንቋ ምረጽ፣ ኣንብብ፣ ስማዕን ድገምን። ተለማመድን ፈተና ውሰድን። ምዕባለኻ ኣብዚ መንበቢ ይዕቀብ።|زبان را انتخاب کن، بخوان، گوش کن و تکرار کن. تمرین و امتحان بده. پیشرفت در همین مرورگر ذخیره می‌شود.|زبان را انتخاب کن، بخوان، گوش بده و تکرار کن. تمرین و آزمون بده. پیشرفت در همین مرورگر ذخیره می‌شود.|Elige un idioma, lee, escucha y repite. Practica y haz la prueba. El progreso se guarda en este navegador.|اختار اللغة، قرا وسمع وعاود. تدرب ودير الاختبار. التقدم كيتسجل فهاد المتصفح.|Vælg sprog, læs, lyt og gentag. Øv og tag testen. Fremskridt gemmes i denne browser.
Wyczyść postęp|İlerlemeyi sil|Tirtir horumarka|ምዕባለ ደምስስ|پاک‌کردن پیشرفت|حذف پیشرفت|Borrar progreso|مسح التقدم|Slet fremskridt
Usunąć cały postęp na tym urządzeniu?|Bu cihazdaki tüm ilerleme silinsin mi?|Ma tirtirtaa horumarka oo dhan?|ኩሉ ምዕባለ ኣብዚ መሳርሒ ክድምሰስ?|تمام پیشرفت این دستگاه حذف شود؟|همه پیشرفت این دستگاه حذف شود؟|¿Borrar todo el progreso de este dispositivo?|بغيتي تمسح التقدم كامل فهاد الجهاز؟|Slet alle fremskridt på denne enhed?
Postęp na tym urządzeniu|Bu cihazdaki ilerleme|Horumarka qalabkan|ምዕባለ ኣብዚ መሳርሒ|پیشرفت در این دستگاه|پیشرفت در این دستگاه|Progreso en este dispositivo|التقدم فهاد الجهاز|Fremskridt på denne enhed
Zapis niedostępny|Depolama yok|Kayd lama heli karo|መዕቀቢ የለን|ذخیره در دسترس نیست|ذخیره در دسترس نیست|Almacenamiento no disponible|التخزين ما متاحش|Lagring ikke tilgængelig
Pytanie|Soru|Su'aal|ሕቶ|سوال|پرسش|Pregunta|سؤال|Spørgsmål
Strona|Sayfa|Bog|ገጽ|صفحه|صفحه|Página|صفحة|Side
Najlepszy wynik|En iyi puan|Dhibcaha ugu fiican|ዝበለጸ ውጽኢት|بهترین نمره|بهترین امتیاز|Mejor resultado|أحسن نتيجة|Bedste resultat
Rozpocznij test|Teste başla|Bilow imtixaanka|ፈተና ጀምር|امتحان را آغاز کن|آزمون را شروع کن|Empezar prueba|بدا الاختبار|Start testen
Rozpocznij ćwiczenia|Alıştırmaya başla|Bilow tababarka|ልምምድ ጀምር|تمرین را آغاز کن|تمرین را شروع کن|Empezar a practicar|بدا التدريب|Start øvelsen
Najpierw wpisz odpowiedź.|Önce cevabını yaz.|Marka hore jawaabta qor.|መጀመርታ መልስኻ ጽሓፍ።|اول جواب را بنویس.|اول پاسخ را بنویس.|Escribe primero tu respuesta.|كتب جوابك أولا.|Skriv dit svar først.
`);}
const extraGloss={};
function word(key,row){extraGloss[key]={};extend(extraGloss[key],row)}
word('Hallo','Cześć|Merhaba|Salaan|ሰላም|سلام|سلام|Hola|سلام|Hej');
extraGloss.hallo=extraGloss.Hallo;extraGloss['Hallo!']=extraGloss.Hallo;
word('Ik ben sAAm','Jestem sAAm|Ben sAAm|Waxaan ahay sAAm|ኣነ sAAm እየ|من sAAm هستم|من sAAm هستم|Soy sAAm|أنا sAAm|Jeg er sAAm');
extraGloss['Ik ben sAAm.']=extraGloss['Ik ben sAAm'];
word('Dank je','Dziękuję|Teşekkürler|Mahadsanid|የቐንየለይ|تشکر|ممنون|Gracias|شكرا|Tak');
word('ja','tak|evet|haa|እወ|بلی|بله|sí|إيه|ja');
word('nee','nie|hayır|maya|ኣይፋል|نخیر|نه|no|لا|nej');
word('doei','pa|hoşça kal|nabadgelyo|ደሓን ኩን|خداحافظ|خداحافظ|adiós|بسلامة|farvel');
word('kat','kot|kedi|bisad|ድሙ|پشک|گربه|gato|مش|kat');
word('pen','długopis|kalem|qalin|ብርዒ|قلم|خودکار|bolígrafo|ستيلو|pen');
word('vis','ryba|balık|kalluun|ዓሳ|ماهی|ماهی|pez|حوت|fisk');
word('pot','doniczka|saksı|weel|ዕትሮ|ظرف|گلدان|maceta|قصريّة|potte');
word('bus','autobus|otobüs|bas|ኣውቶቡስ|بس|اتوبوس|autobús|طوبيس|bus');
word('bal','piłka|top|kubad|ኩዕሶ|توپ|توپ|pelota|كرة|bold');
word('dak','dach|çatı|saqaf|ናሕሲ|بام|سقف|tejado|سطح|tag');
word('fiets','rower|bisiklet|baaskiil|ብሽክለታ|بایسکل|دوچرخه|bicicleta|بيكالة|cykel');
word('lamp','lampa|lamba|nal|መብራህቲ|چراغ|چراغ|lámpara|ضو|lampe');
word('map','teczka|dosya|gal|ፋይል|پوشه|پوشه|carpeta|دوسي|mappe');
word('neus','nos|burun|san|ኣፍንጫ|بینی|بینی|nariz|نيف|næse');
word('raam','okno|pencere|daaqad|መስኮት|کلکین|پنجره|ventana|شرجم|vindue');
word('sap','sok|meyve suyu|casiir|ጭማቕ|آب میوه|آبمیوه|zumo|عصير|saft');
word('tas','torba|çanta|boorso|ቦርሳ|بکس|کیف|bolsa|صاك|taske');
word('weg','droga|yol|jid|መንገዲ|سرک|جاده|camino|طريق|vej');
word('zon','słońce|güneş|qorrax|ጸሓይ|آفتاب|خورشید|sol|شمس|sol');
word('man','mężczyzna|adam|nin|ሰብኣይ|مرد|مرد|hombre|راجل|mand');
word('maan','księżyc|ay|dayax|ወርሒ|مهتاب|ماه|luna|قمر|måne');
word('met','z|ile|la|ምስ|با|با|con|مع|med');
word('meet','mierzy|ölçer|cabbiraa|ይዕቅን|اندازه می‌گیرد|اندازه می‌گیرد|mide|كيقيس|måler');
word('bot','kość|kemik|laf|ዓጽሚ|استخوان|استخوان|hueso|عظم|knogle');
word('boot','łódź|tekne|doon|ጃልባ|قایق|قایق|barco|فلوكة|båd');
word('hut','chata|kulübe|aqal|ጎጆ|کلبه|کلبه|choza|براكة|hytte');
word('huur','czynsz|kira|kiro|ክራይ|کرایه|اجاره|alquiler|كرا|leje');
word('vies','brudny|kirli|wasakh|ረሳሕ|کثیف|کثیف|sucio|موسخ|beskidt');
word('maken','robić|yapmak|samee|ምስራሕ|ساختن|ساختن|hacer|يصاوب|lave');
word('bomen','drzewa|ağaçlar|geedo|ኣእዋም|درخت‌ها|درختان|árboles|شجر|træer');
word('buren','sąsiedzi|komşular|deriska|ጎረባብቲ|همسایه‌ها|همسایه‌ها|vecinos|جيران|naboer');
word('kaas','ser|peynir|farmaajo|ፎርማጆ|پنیر|پنیر|queso|فرماج|ost');
word('been','noga|bacak|lug|እግሪ|پا|پا|pierna|رجل|ben');
word('zeep','mydło|sabun|saabuun|ሳሙና|صابون|صابون|jabón|صابون|sæbe');
word('boom','drzewo|ağaç|geed|ገረብ|درخت|درخت|árbol|شجرة|træ');
word('muur','ściana|duvar|derbi|መንደቕ|دیوار|دیوار|pared|حيط|mur');
word('vuur','ogień|ateş|dab|ሓዊ|آتش|آتش|fuego|عافية|ild');
word('brief','list|mektup|warqad|ደብዳበ|نامه|نامه|carta|جواب|brev');
word('huis','dom|ev|guri|ገዛ|خانه|خانه|casa|دار|hus');
word('muis','mysz|fare|jiir|ኣንጭዋ|موش|موش|ratón|فار|mus');
word('deur','drzwi|kapı|albaab|ማዕጾ|دروازه|در|puerta|باب|dør');
word('boek','książka|kitap|buug|መጽሓፍ|کتاب|کتاب|libro|كتاب|bog');
word('stoel','krzesło|sandalye|kursi|ወንበር|چوکی|صندلی|silla|كرسي|stol');
word('ijs','lód / lody|buz / dondurma|baraf / jalaato|በረድ / ጀላቶ|یخ / آیسکریم|یخ / بستنی|hielo / helado|تلج / كلاصي|is');
word('trein','pociąg|tren|tareen|ባቡር|قطار|قطار|tren|تران|tog');
word('goed','dobrze|iyi|fiican|ጽቡቕ|خوب|خوب|bien|مزيان|godt');
word('glas','szklanka|bardak|koob|ብርጭቆ|گیلاس|لیوان|vaso|كاس|glas');
word('acht','osiem|sekiz|siddeed|ሸሞንተ|هشت|هشت|ocho|تمانية|otte');
word('licht','światło|ışık|iftiin|ብርሃን|روشنی|نور|luz|ضو|lys');
word('school','szkoła|okul|dugsi|ቤት ትምህርቲ|مکتب|مدرسه|escuela|مدرسة|skole');
word('schoen','but|ayakkabı|kabo|ጫማ|بوت|کفش|zapato|صباط|sko');
word('schip','statek|gemi|markab|መርከብ|کشتی|کشتی|barco|باخرة|skib');
word('schaar','nożyczki|makas|maqas|መቐስ|قیچی|قیچی|tijeras|مقص|saks');
word('Ik lees.','Czytam.|Okuyorum.|Waan akhriyaa.|ኣነ አንብብ።|من می‌خوانم.|من می‌خوانم.|Leo.|كنقرا.|Jeg læser.');
word('Ik leer.','Uczę się.|Öğreniyorum.|Waan bartaa.|ኣነ እመሃር።|من یاد می‌گیرم.|من یاد می‌گیرم.|Aprendo.|كنتعلم.|Jeg lærer.');
word('Ik leer Nederlands.','Uczę się niderlandzkiego.|Felemenkçe öğreniyorum.|Waxaan bartaa Dutch.|ደች እመሃር።|زبان هالندی یاد می‌گیرم.|هلندی یاد می‌گیرم.|Aprendo neerlandés.|كنتعلم الهولندية.|Jeg lærer nederlandsk.');
