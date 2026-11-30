// ============================================================================
//  Öppna när… — content
//
//  Add, remove or edit cards here. Each card belongs to one or more moods.
//  Card kinds (pick one per card):
//
//    Photo:  { moods: [...], img: "<unsplash id or full image URL>", title, text }
//            { moods: [...], commons: "<wikimedia path>", credit: "Name, licence", title, text }
//    Note:   { moods: [...], note: "Text written to her", from: "optional signature" }
//    Action: { moods: [...], action: "Something small to do right now", title: "optional" }
//    Song:   { moods: [...], song: "Song title", artist: "Artist", text: "optional", link: "optional URL" }
//            (without `link`, it opens a Spotify search for the song)
//
//  Your own photos: put the file next to index.html (e.g. photos/fika.jpg)
//  and use  img: "photos/fika.jpg".
// ============================================================================

const MOODS = [
  { id: "trott",   label: "…du är trött",          icon: "☾" },
  { id: "gratt",   label: "…det är grått ute",      icon: "☁" },
  { id: "sommar",  label: "…du saknar sommaren",    icon: "☀" },
  { id: "skratta", label: "…du behöver skratta",    icon: "☺" },
  { id: "knuff",   label: "…du behöver en knuff",   icon: "➚" },
];

const CARDS = [
  // ---- Photos (from the November calendar) ----
  { moods: ["gratt", "sommar"], img: "1613395877344-13d4a8e0d49e", title: "Santorinis blå", text: "Vita väggar, blå kupoler och ett hav som aldrig tar slut. Inte ett grått moln i sikte." },
  { moods: ["gratt", "sommar"], img: "1515238152791-8216bfdf89a7", title: "Palmstrand", text: "Kritvit sand, turkost vatten och en palm som ger lagom med skugga." },
  { moods: ["knuff", "gratt"], img: "1551524559-8af4e6624178", title: "Puderdag", text: "Snö som faktiskt förblir vit, under en knallblå himmel." },
  { moods: ["sommar", "trott"], img: "1473116763249-2faaef81ccda", title: "Sommarkväll vid havet", text: "Den där sena sommarkvällen när solen inte vill gå ner och vattnet fortfarande är varmt efter dagen." },
  { moods: ["gratt"], img: "1462275646964-a0e3386b89fa", title: "Körsbärsblom", text: "Våren kommer. Det gör den alltid. Rosa kronblad överallt." },
  { moods: ["sommar", "trott"], img: "1468413253725-0d5181091126", title: "En gömd strand", text: "Palmer, mjuk sand och ingen annan i närheten." },
  { moods: ["trott"], img: "1476514525535-07fb3b4ae5f1", title: "Ut och ro", text: "En träbåt på en smaragdgrön sjö, och ingenstans du måste vara." },
  { moods: ["sommar", "gratt"], img: "1533105079780-92b9be482077", title: "En grekisk trappa", text: "Kliv ut och där ligger Egeiska havet. Blommor i krukor, sol på väggarna." },
  { moods: ["sommar"], commons: "2/2e/Fj%C3%A4llbacka_von_oben.jpg", credit: "F.A.E., CC BY-SA 3.0", title: "Fjällbacka", text: "Röda tak, kyrktornet och skärgården som breder ut sig åt alla håll. Upp på Vetteberget och bara titta." },
  { moods: ["sommar", "trott"], img: "1490730141103-6cac27aaab94", title: "Ljusa nätter", text: "När himlen brinner och natten aldrig riktigt blir mörk." },
  { moods: ["gratt", "knuff"], img: "1507525428034-b723cf961d3e", title: "Morgondopp", text: "Första ljuset över ett turkost hav. Vattnet är perfekt." },
  { moods: ["sommar"], img: "1500382017468-9049fed747ef", title: "Midsommarljus", text: "Solen som hänger lågt över fälten klockan tio på kvällen." },
  { moods: ["knuff", "skratta"], img: "1605540436563-5bca919ae766", title: "Åka med vänner", text: "Hela gänget i backen, nysnö, sol och fjäll så långt ögat når. Sen afterski." },
  { moods: ["trott"], img: "1499678329028-101435549a4e", title: "Kväll vid kusten", text: "En liten hamnby som tänds i skymningen." },
  { moods: ["gratt", "sommar"], img: "1544551763-46a013bb70d5", title: "Under ytan", text: "Varmt blått vatten och ett helt fiskstim att simma med." },
  { moods: ["trott", "gratt"], img: "1501785888041-af3ef285b470", title: "Turkos sjö", text: "Berg, tallar och vatten så klart att man ser botten." },
  { moods: ["sommar", "trott"], commons: "d/d7/Early_sunset%2C_Vedhall_Sweden.jpg", credit: "Nina Hautanen, CC BY-SA 4.0", title: "Solnedgång vid Marstrand", text: "Solen sjunker ner bakom kobbarna och havet blir guld. En riktig västkustkväll." },
  { moods: ["sommar"], commons: "e/e7/Grundsund_2015%2C_4.JPG", credit: "I99pema, CC BY-SA 4.0", title: "Grundsund", text: "Paddla kajak genom kanalen mellan röda sjöbodar och vita kaptenshus. Solen glittrar i vattnet." },
  { moods: ["gratt"], img: "1490806843957-31f4c9a91c65", title: "Vår i Japan", text: "Körsbärsblom runt en snöklädd topp." },
  { moods: ["trott", "sommar"], commons: "b/b4/Horseback_Riding_at_Sunset%2C_Houlgate_Beach.jpg", credit: "Benjamin Bellamy, CC BY-SA 4.0", title: "Ridtur i solnedgången", text: "Tre hästar i skritt längs vattenbrynet, sanden blänker och solen sjunker över havet." },
  { moods: ["sommar", "skratta"], commons: "e/e8/Sm%C3%B6genbryggan_at_sunset.jpg", credit: "Thomas Fabian, CC BY-SA 2.0", title: "Smögenbryggan", text: "Färgglada sjöbodar som speglar sig i vattnet en ljus sommarkväll. Räkmacka någon?" },
  { moods: ["gratt", "sommar"], img: "1570077188670-e3a8d69ac5ff", title: "Oia i gyllene timmen", text: "Vitkalkade hus som rinner nedför klippan mot havet." },
  { moods: ["trott"], img: "1511300636408-a63a89df3482", title: "Spegelblankt", text: "Rosa himmel, svarta stränder och bergen som speglar sig i sanden." },
  { moods: ["sommar", "gratt"], commons: "3/3e/Blue_Lagoon_and_Cominotto.JPG", credit: "Erik1980, CC BY-SA 3.0", title: "Blå lagunen, Malta", text: "Turkost vatten mellan Comino och Cominotto. Hoppa i från båten och flyt omkring i solen." },
  { moods: ["sommar", "gratt"], commons: "8/8d/View_from_Balc%C3%B3n_de_Europa_in_Nerja_2014.jpg", credit: "Tuxyso, CC BY-SA 3.0", title: "Nerja", text: "Små vikar, fiskebåtar på sanden och bergen i ryggen. Andalusisk sol hela dagen." },
  { moods: ["sommar"], img: "1495954484750-af469f2f9be5", title: "Stigen till stranden", text: "Trätrappor, strandgräs och ljudet av vågor precis framför dig." },
  { moods: ["gratt", "knuff"], img: "1506905925346-21bda4d32df4", title: "Ovanför molnen", text: "Det grå är bara ett lager. Ovanför det skiner solen precis som vanligt." },
  { moods: ["gratt"], img: "1504681869696-d977211a5f4c", title: "Turkos från ovan", text: "Grunt vatten, vit sand och en grön kustlinje." },
  { moods: ["knuff", "sommar"], img: "1464822759023-fed622ff2c3b", title: "Fjällsommar", text: "Oändlig skog, snöiga toppar och långa ljusa dagar." },
  { moods: ["knuff", "sommar"], commons: "e/ee/Herman%C3%B6.jpg", credit: "Västkuststiftelsen, CC BY-SA 4.0", title: "Härmanö", text: "Klättra upp på Härmanöhuvud: varma hällar, blommande ljung och hela havet framför dig." },

  // ---- Notes ----
  { moods: ["trott"], note: "Du behöver inte göra något mer idag. Det räcker precis som det är." },
  { moods: ["trott", "gratt"], note: "Trötthet är inte ett betyg på hur du klarar dig. Det är bara kroppen som ber om en filt och en kopp te." },
  { moods: ["gratt"], note: "Varje grå dag är en dag närmare den första riktiga vårdagen, när man plötsligt kan sitta ute i solen med jackan öppen." },
  { moods: ["knuff"], note: "Du har tagit dig igenom varenda tung dag hittills. Alla. Det är ett ganska bra facit." },
  { moods: ["knuff"], note: "Det behöver inte bli bra. Det räcker att det blir gjort. Börja med det minsta lilla steget." },
  { moods: ["skratta"], note: "November är slut. Officiellt. Du vann." },
  { moods: ["skratta"], note: "Fakta: en sengångare kan hålla andan längre än en delfin. Ingen vet varför den skulle behöva det." },
  { moods: ["skratta", "gratt"], note: "Kom ihåg: grått väder är bara himlen som inte har bestämt sig för vilken färg den ska ha ännu." },
  { moods: ["sommar"], note: "Om ungefär sex månader är det midsommarafton. Sill, jordgubbar och en blomkrans som kliar lite." },

  // ---- Small actions ----
  { moods: ["gratt", "trott"], title: "Dagsljus", action: "Gå ut i tio minuter medan det fortfarande är ljust. Inget mål, bara ut." },
  { moods: ["trott"], title: "Paus", action: "Gör en kopp te, sätt dig någonstans mjukt och gör ingenting förrän den är slut." },
  { moods: ["knuff"], title: "Ett litet steg", action: "Välj en sak du har skjutit upp och gör bara de första två minuterna av den." },
  { moods: ["knuff", "skratta"], title: "Ring någon", action: "Skicka ett meddelande till någon du gillar och fråga hur de har det." },
  { moods: ["gratt"], title: "Ljus", action: "Tänd ett ljus. Eller tre." },
  { moods: ["skratta"], title: "Dansa", action: "Sätt på en låt du inte kan låta bli att röra dig till och dansa i köket. Ingen tittar." },
  { moods: ["sommar"], title: "Planera", action: "Skriv ner en sak du ska göra nästa sommar. Lägg lappen någonstans där du ser den." },

  // ---- Songs ----
  { moods: ["sommar"], song: "Sol, vind och vatten", artist: "Ted Gärdestad", text: "Svensk sommar på tre och en halv minut." },
  { moods: ["sommar", "skratta"], song: "Sommaren är kort", artist: "Tomas Ledin", text: "Och den kommer tillbaka. Det lovar han." },
  { moods: ["gratt", "knuff"], song: "Here Comes the Sun", artist: "The Beatles", text: "It's been a long cold lonely winter." },
  { moods: ["skratta", "knuff"], song: "Walking on Sunshine", artist: "Katrina and the Waves", text: "Omöjlig att lyssna på med sur min." },
  { moods: ["knuff"], song: "Känn ingen sorg för mig Göteborg", artist: "Håkan Hellström" },
];
