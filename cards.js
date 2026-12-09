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
//
//  Optional on any card:  when: "day"  or  when: "night"  (only drawn while the
//  sun is up / down in Oslo). Good for things like "go out in the daylight".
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
  // ---- Photos ----
  { moods: ["gratt", "sommar"], img: "1613395877344-13d4a8e0d49e", title: "Santorinis blå", text: "Vita väggar, blå kupoler och ett hav som aldrig tar slut. Inte ett grått moln i sikte." },
  { moods: ["gratt", "sommar"], img: "1515238152791-8216bfdf89a7", title: "Palmstrand", text: "Kritvit sand, turkost vatten och en palm som ger lagom med skugga." },
  { moods: ["knuff", "gratt"], img: "1551524559-8af4e6624178", title: "Puderdag", text: "Snö som faktiskt förblir vit, under en knallblå himmel." },
  { moods: ["sommar", "trott"], img: "1473116763249-2faaef81ccda", title: "Sommarkväll vid havet", text: "Den där sena sommarkvällen när solen inte vill gå ner och vattnet fortfarande är varmt efter dagen." },
  { moods: ["gratt"], img: "1462275646964-a0e3386b89fa", title: "Körsbärsblom", text: "Våren kommer. Det gör den alltid. Rosa kronblad överallt." },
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
  { moods: ["trott", "sommar"], commons: "b/b1/Rowboats_available_to_cross_L%C3%A1jt%C3%A1vrre_on_the_Kungsleden_%28DSCF2846%29.jpg", credit: "Trougnouf (Benoit Brummer), CC BY 4.0", title: "Roddbåtar vid Kungsleden", text: "Sen kväll vid en fjällsjö. Båtarna ligger och väntar, himlen vägrar bli mörk." },
  { moods: ["trott", "sommar"], commons: "5/52/Suobbattj%C3%A5hk%C3%A5_stream_and_the_Tjakkeli_mountain_during_golden_hour%2C_Sarek_National_Park_%28DSCF2833%29.jpg", credit: "Trougnouf (Benoit Brummer), CC BY 4.0", title: "Midnattsljus i Sarek", text: "Rosa himmel klockan midnatt och vattnet blankt som en spegel. Ingen har bråttom att sova." },
  { moods: ["trott", "gratt"], commons: "3/3e/Norderney%2C_Fischerboot_--_2025_--_2772.jpg", credit: "Dietmar Rabich, CC BY-SA 4.0", title: "Skymning vid havet", text: "Den blå timmen när ljusen tänds ute på vattnet och det enda ljudet är vågorna." },
  { moods: ["trott", "knuff"], commons: "2/23/018_Human_looking_at_the_stars_during_Perseids_with_the_Milky_Way_in_the_background_Photo_by_Giles_Laurent.jpg", credit: "Giles Laurent, CC BY-SA 4.0", title: "Under stjärnorna", text: "Vintergatan rakt ovanför, och man inser hur stort allt är. Och hur små bekymren blir." },
  { moods: ["trott"], commons: "8/8e/Llyn_Ogwen_Milky_Way.jpg", credit: "John Badham, CC BY-SA 4.0", title: "Vintergatan över sjön", text: "En stilla natt vid en fjällsjö, stjärnor ända ner till horisonten." },
  { moods: ["gratt", "knuff"], commons: "f/fa/Church_of_light.jpg", credit: "AstroAnthony, CC BY 4.0", title: "Norrsken", text: "När himlen börjar dansa i grönt. Vintern har sina fördelar ändå." },
  { moods: ["sommar", "trott"], commons: "4/44/Casco_viejo_de_Dubrovnik%2C_Croacia%2C_2014-04-13%2C_DD_03.JPG", credit: "Diego Delso, CC BY-SA 3.0", title: "Dubrovnik om natten", text: "Varm kvällsluft, gamla stadsmurar i gult ljus och båtar som gungar i hamnen." },
  { moods: ["trott", "gratt"], commons: "3/32/Vaxholms_kastell_November_2013.jpg", credit: "Arild Vågen, CC BY-SA 3.0", title: "Vaxholms kastell i blå timmen", text: "Skärgårdskväll, kastellet lyser och speglar sig i vattnet." },
  { moods: ["trott", "gratt"], commons: "7/7e/Fire%2C_Fireplace%2C_Rostov-on-Don%2C_Russia.jpg", credit: "Vyacheslav Argenberg, CC BY 4.0", title: "Brasan", text: "Mörkt i rummet, bara elden som sprakar. Inget mer behövs." },
  { moods: ["trott"], commons: "7/7a/Campfire_at_Dewey_Lake_in_William_O_Douglas_Wilderness_near_Tipsoo_Lake_%28945ee44cd21c4cd690fa4adca026683d%29.JPG", credit: "Steve Redman (MORA), Public domain", title: "Eld i mörkret", text: "Lägereld vid en fjällsjö. Varma händer, kall näsa, perfekt." },
  { moods: ["knuff", "trott"], commons: "f/fc/Vierhouterbos_%28Staatsbosbeheer%29._14-02-2023._%28actm.%29_19.jpg", credit: "Agnes Monkelbaan, CC BY-SA 4.0", title: "Promenad i bokskogen", text: "Lågt solljus mellan stammarna och prasslande löv under fötterna." },
  { moods: ["knuff", "gratt"], commons: "c/cc/Haltern_am_See%2C_Naturpark_Hohe_Mark%2C_Waldweg_--_2022_--_0939.jpg", credit: "Dietmar Rabich, CC BY-SA 4.0", title: "Vårskog", text: "Den där veckan i maj när allt blir grönt på en gång. Den kommer." },
  { moods: ["trott", "knuff"], commons: "1/1e/Estonia_Endla_Nature_Reserve_07_Forest.jpg", credit: "Cayambe, CC BY-SA 4.0", title: "Spången genom skogen", text: "Tallar, mossa och en spång som leder någonstans fint." },
  { moods: ["knuff", "trott"], commons: "2/21/D%C3%BClmen%2C_Wildpark_--_2015_--_8871-7.jpg", credit: "Dietmar Rabich, CC BY-SA 4.0", title: "Morgonpromenad", text: "Solen tittar fram mellan ekarna och daggen glittrar i gräset." },
  { moods: ["skratta"], commons: "a/aa/Papageitaucher_Fratercula_arctica.jpg", credit: "Richard Bartz, CC BY-SA 3.0", title: "Lunnefågel", text: "Han har bestämt sig för att se allvarlig ut. Det går sådär." },
  { moods: ["skratta"], commons: "f/f7/Northern_sea_otters_%28Enhydra_lutris_kenyoni%29_Tofino.jpg", credit: "Charles J. Sharp, CC BY-SA 4.0", title: "Havsuttrar", text: "Ett gäng uttrar som flyter runt och har det bra. Ingen av dem har en enda plan för dagen." },
  { moods: ["skratta", "trott"], commons: "b/b4/Harbour_seal_breast_feeding_1150144.jpg", credit: "Nevit Dilmen, CC BY-SA 3.0", title: "Nöjd säl", text: "Ligga på en sten och vara helt tillfreds med livet. Inspiration." },
  { moods: ["sommar"], commons: "9/91/Gotland_F%C3%A5r%C3%B6-Raukar_Gamlehamn.jpg", credit: "Jürgen Howaldt, CC BY-SA 2.0 de", title: "Raukarna på Fårö", text: "Kalkstensfigurer i vattenbrynet och Gotlandssol som aldrig tar slut." },
  { moods: ["sommar", "trott"], commons: "7/71/People_in_hammocks_at_the_beach_of_the_Holbox_Island%2C_Mexico.jpg", credit: "Bruno Rijsman, CC BY-SA 2.0", title: "Hängmatta i solnedgången", text: "Ett ställe att hänga och ingenting annat att göra." },
  { moods: ["sommar", "gratt"], commons: "b/bd/Positano_%28Italy%29_03.jpg", credit: "Bernard Gagnon, CC BY 4.0", title: "Positano", text: "Pastellhus som klättrar uppför klippan och ett hav som är för blått för att vara sant." },
  { moods: ["sommar", "knuff"], commons: "8/8d/Bled_Lake_and_Bled_Castle%2C_Slovenia%2C_20240504_1052_8421.jpg", credit: "Jakub Hałun, CC BY 4.0", title: "Kanot på Bledsjön", text: "Turkost vatten, ett slott på klippan och Alperna i bakgrunden." },
  { moods: ["skratta", "knuff"], img: "photos/herrljunga-cider.jpg", title: "Ansvarig ciderflaska", text: "Skyll på flaskan." },
  { moods: ["knuff", "sommar"], commons: "a/a5/Clarion_Hotel_Draken_July_2024_01.jpg", credit: "ArildV, CC BY-SA 4.0", title: "Hotel Draken i kvällsljus", text: "Solen går ner och hela glasfasaden lyser i guld och blått. Göteborg från sin bästa sida." },
  { moods: ["knuff", "sommar"], commons: "1/19/Clarion_hotel_Draken_June_2026_02.jpg", credit: "ArildV, CC BY-SA 4.0", title: "Draken över hamnen", text: "Tornet som sticker upp över älven, knallblå himmel och Göteborg som glittrar nedanför." },
  { moods: ["skratta"], commons: "a/a1/Moosheide_im_herbstlichen_Morgenlicht_%281%29.jpg", credit: "GZagatta, CC BY-SA 4.0", title: "Novemberbesvikelse", text: "När du tittar ut i november och solen fortfarande skiner." },
  { moods: ["sommar", "trott"], commons: "b/b8/D810_0351_%2814725125812%29.jpg", credit: "Bengt Nyman, CC BY 2.0", title: "Rödlöga", text: "Röda stugor på släta hällar, klart vatten och ytterskärgårdens tystnad." },
  { moods: ["sommar", "knuff"], commons: "b/b2/R%C3%B6dl%C3%B6ga_kanal.jpg", credit: "Grapetonix, CC BY-SA 4.0", title: "Kanalen på Rödlöga", text: "Smalt sund mellan rosa granit och tallar. Glid in med kajaken och lägg till där det är som varmast." },
  { moods: ["trott", "sommar"], commons: "f/f0/I11_558_Sch%C3%A4ren_bei_Furusund.jpg", credit: "Falk2, CC BY-SA 4.0", title: "Sommarnatt vid Furusund", text: "Himlen ljusnar redan i nordost fast klockan är mycket. Skären ligger svarta i det blanka vattnet." },
  { moods: ["trott"], commons: "7/7a/I11_564_Sch%C3%A4rengarten_bei_Furusund.jpg", credit: "Falk2, CC BY-SA 4.0", title: "Solnedgång i Roslagen", text: "Havet blir alldeles stilla och himlen glöder orange bakom öarna." },
  { moods: ["knuff", "sommar"], commons: "5/56/S%C3%B6derarms_fyr.jpg", credit: "Ronny Belin, CC BY-SA 4.0", title: "Söderarms fyr", text: "Längst ut mot Ålands hav. Fyren, de röda husen och bara hav på andra sidan." },
  { moods: ["sommar", "trott"], commons: "d/d3/Svartl%C3%B6ga%2C_sj%C3%B6bodar.jpg", credit: "Esquilo, CC BY-SA 3.0", title: "Sjöbodarna på Svartlöga", text: "Grå klippor, röda bodar och sommargräs som vajar i vinden." },
  { moods: ["trott", "gratt"], commons: "0/04/Bastu_med_utsikt.jpg", credit: "Jens Backeman, CC BY-SA 4.0", title: "Bastu med utsikt", text: "Varm bastu, kvällsljus över fjärden och sedan ett dopp i det svala vattnet." },
  { moods: ["sommar", "trott"], commons: "3/3d/F%C3%B6rsommarkv%C3%A4ll_bland_gullvivor_i_Roslagens_sk%C3%A4rg%C3%A5rd.jpg", credit: "Morbeata, CC BY-SA 4.0", title: "Försommarkväll i skärgården", text: "Gullvivor i gräset, ett ensamt träd och en rosa himmel över viken." },
  { moods: ["trott", "knuff"], commons: "e/e9/Norrsken_m%C3%B6ter_vintergata_i_Roslagens_sk%C3%A4rg%C3%A5rd.jpg", credit: "Morbeata, CC BY-SA 4.0", title: "Norrsken över Roslagen", text: "Vintergatan och norrsken på samma himmel, och en liten fyr som blinkar ute i mörkret. Värt att vara vaken för." },
  { moods: ["sommar"], commons: "4/4f/Arholma_kyrka_July_2020_01.jpg", credit: "ArildV, CC BY-SA 4.0", title: "Arholma", text: "Vita kyrkan på berget och den röda kvarnen. Ytterst i skärgården, där sommaren känns längst." },
  { moods: ["sommar", "gratt"], commons: "6/63/Playa_Caletilla_en_Nerja.jpg", credit: "Stratokumulus, CC BY-SA 4.0", title: "Playa Caletilla", text: "En liten vik med turkost vatten, en stor sten att simma ut till och sol hela eftermiddagen." },
  { moods: ["sommar", "trott"], commons: "e/ee/Andaluc%C3%ADa_-_001.jpg", credit: "Nicolas Vigier, CC0", title: "Valvbågarna på Balcón de Europa", text: "Vita valv, bergen i bakgrunden och Medelhavet så långt man ser." },
  { moods: ["trott", "sommar"], commons: "c/c4/Plaza_del_Balc%C3%B3n_de_Europa%2C_Nerja.jpg", credit: "Jl FilpoC, CC BY-SA 4.0", title: "Balcón de Europa i skymningen", text: "Palmerna längs promenaden tänds, luften är fortfarande varm och hela kvällen ligger framför dig." },
  { moods: ["knuff", "sommar"], commons: "f/ff/Acantilados_de_Maro.jpg", credit: "Cayetano, CC BY-SA 2.0", title: "Klipporna vid Maro", text: "Branta klippor som stupar rakt ner i Medelhavet, och små vikar som bara går att nå till fots eller med kajak." },
  { moods: ["trott", "knuff"], commons: "5/52/Acantilados_de_Maro-Cerro_Gordo_kz01.jpg", credit: "Krzysztof Ziarnek, CC BY-SA 4.0", title: "Glitter över Maro", text: "Solen gör hela havet till silver längs Costa Tropical." },
  { moods: ["sommar", "gratt"], commons: "6/64/Frigiliana_16_October.2006.jpg", credit: "gildemax, CC BY-SA 2.5", title: "Gränderna i Frigiliana", text: "Vitkalkade hus, smala trappor och blomkrukor i varenda fönster. Uppe i bergen ovanför Nerja." },
  { moods: ["sommar", "gratt"], commons: "c/c6/Frigiliana_v_l%C3%A9t%C4%9B.jpg", credit: "Jaroslav Polacek, CC BY-SA 4.0", title: "Bougainvillea i Frigiliana", text: "Rosa blommor över de vita taken och havet längst bort. Andalusien när det är som bäst." },
  { moods: ["knuff", "sommar"], commons: "c/c6/RioChillar3.JPG", credit: "Er Komandante, CC BY 2.5", title: "Río Chíllar", text: "Vandra upp genom floden med vattnet till knäna, mellan höga klippväggar. Svalt och vackert." },
  { moods: ["trott", "sommar"], commons: "8/88/Playa_de_la_Caleta_Maro.jpg", credit: "BjørnN, CC BY-SA 4.0", title: "Playa de la Caleta, Maro", text: "En nästan tom strand, vågor som rullar in och klippor på rad mot horisonten." },
  { moods: ["trott", "knuff"], commons: "d/d5/Hole_in_the_ice_on_Vatioja_in_Muonio%2C_Finland%2C_2019_January.jpg", credit: "Ximonic (Simo Räsänen), CC BY-SA 3.0", title: "Vak i Lappland", text: "En trätrappa ner i svart vatten, och solen som precis når trädtopparna. Kallt, stilla och alldeles perfekt." },
  { moods: ["knuff", "gratt"], commons: "9/9e/Winter_swimming_at_Katajanokka_in_Helsinki%2C_Finland%2C_2022_February.jpg", credit: "Annette Helander, CC BY 4.0", title: "Ett steg i taget", text: "Blå himmel, is på vattnet och någon som sakta kliver ner. Det svåraste är de första stegen." },
  { moods: ["trott", "gratt"], commons: "7/7b/Bathing_ladder_with_thermometer_in_Govik_1.jpg", credit: "W.carter, CC BY-SA 4.0", title: "Frost på bryggan", text: "Rimfrost på plankorna och klart, stilla vatten under stegen. Termometern säger nej, du säger ja." },
  { moods: ["trott", "gratt"], commons: "b/bc/%C3%85rets_v%C3%A4xlingar_vid_R%C3%B6ra_Rump%2C_Tj%C3%B6rn%2C_Stigfjorden-43.jpg", credit: "LeffeJ, CC BY-SA 4.0", title: "Vintersol på Tjörn", text: "Solen tittar fram under molnen och lägger guld över isen mellan stenarna. Snart mörkt igen, men just nu: det här." },
  { moods: ["trott", "sommar"], commons: "8/8e/Sunset_over_the_ice_of_Brofjorden_1.jpg", credit: "W.carter, CC BY-SA 4.0", title: "Solnedgång över Brofjorden", text: "Isiga klippor, en sol som sjunker orange över fjorden. Kallt i luften, varmt i färgerna." },
  { moods: ["gratt", "knuff"], commons: "b/b7/Fj%C3%A4llbacka_in_winter_-_panoramio.jpg", credit: "Olof Lagerkvist, CC BY 3.0", title: "Fjällbacka i vinterljus", text: "Vetteberget med snö i skrevorna, bryggan ut i det isiga vattnet och husen som lyser i solen." },
  { moods: ["gratt", "trott"], commons: "8/8b/2005_baking_of_saffron_buns_04.jpg", credit: "Tomhe, CC BY 2.0", title: "Nybakade lussekatter", text: "En hel hög, fortfarande varma. Saffran, smör och ett russin i varje ögla. Mörkret utanför gör ingenting just nu." },
  { moods: ["knuff", "gratt"], commons: "1/16/2005_baking_of_saffron_buns_02.jpg", credit: "Tomhe, CC BY 2.0", title: "Snart i ugnen", text: "Plåten full av gula S, russinen på plats. Om en kvart doftar hela huset jul." },

  // ---- Notes ----
  { moods: ["trott"], note: "Du behöver inte göra något mer idag. Det räcker precis som det är." },
  { moods: ["trott", "gratt"], note: "Trötthet är inte ett betyg på hur du klarar dig. Det är bara kroppen som ber om en filt och en kopp te." },
  { moods: ["gratt"], note: "Varje grå dag är en dag närmare den första riktiga vårdagen, när man plötsligt kan sitta ute i solen med jackan öppen." },
  { moods: ["knuff"], note: "Du har tagit dig igenom varenda tung dag hittills. Alla. Det är ett ganska bra facit." },
  { moods: ["knuff"], note: "Det behöver inte bli bra. Det räcker att det blir gjort. Börja med det minsta lilla steget." },
  { moods: ["skratta"], note: "November är slut. Officiellt. Du vann." },
  { moods: ["sommar"], note: "Om ungefär sex månader är det midsommarafton. Sill, jordgubbar och en blomkrans som kliar lite." },
  { moods: ["skratta"], when: "night", note: "Dagens horoskop för nattugglor: Klockan är mycket. Du har rätt ändå." },
  { moods: ["skratta"], when: "night", note: "Det är mitt i natten. Perfekt tid att ha väldigt starka åsikter om saker som inte spelar någon roll." },
  { moods: ["skratta", "trott"], note: "Morgonmänniskor tror att de vinner något på att gå upp tidigt. De har aldrig sett hur fint det är klockan två på natten." },
  { moods: ["skratta", "trott"], when: "night", note: "Ugglor har inget dåligt samvete för att de är vakna. Det ska inte du heller ha." },
  { moods: ["skratta"], note: "Officiellt besked från de tidszonsvarierades riksförbund: förmiddagar är frivilliga." },
  { moods: ["skratta", "trott"], when: "day", note: "Om du läser det här före lunch: imponerande. Ta det lugnt resten av dagen, du har redan överpresterat." },
  { moods: ["trott", "knuff"], note: "De första sekunderna skriker hela kroppen. Sedan blir det tyst. Det är där, i tystnaden, det händer något." },
  { moods: ["skratta", "gratt"], note: "November försöker vara kall och otäck. Du går och badar i den. Vem vinner, egentligen?" },
  { moods: ["skratta"], note: "Vinterbadare är de enda som tittar på en termometer som visar två grader och tänker: perfekt." },
  { moods: ["trott", "gratt"], note: "Kroppen efter ett vinterdopp: rosa, pirrig, klarvaken och fånigt nöjd. Den känslan finns kvar därute och väntar." },
  { moods: ["gratt", "trott"], note: "Den mörkaste delen av året har ändå en fördel: det är helt okej att äta lussekatter till frukost, lunch och kvällsfika." },

  // ---- Small actions ----
  { moods: ["gratt", "trott"], when: "day", title: "Dagsljus", action: "Gå ut i tio minuter medan det fortfarande är ljust. Inget mål, bara ut." },
  { moods: ["trott"], title: "Paus", action: "Gör en kopp te, sätt dig någonstans mjukt och gör ingenting förrän den är slut." },
  { moods: ["knuff"], title: "Ett litet steg", action: "Välj en sak du har skjutit upp och gör bara de första två minuterna av den." },
  { moods: ["gratt"], title: "Ljus", action: "Tänd ett ljus. Eller tre." },
  { moods: ["gratt", "trott"], when: "night", title: "Nattpromenad", action: "Ta en kvällspromenad. Tysta gator, gatlyktor och kall frisk luft. Inget mål, bara ut." },
  { moods: ["sommar"], title: "Planera", action: "Skriv ner en sak du ska göra nästa sommar. Lägg lappen någonstans där du ser den." },
  { moods: ["knuff", "gratt"], title: "Ett dopp", action: "Gå ut i kallt vatten och stanna kvar en stund. Andas lugnt, räkna långsamt och gå upp när du känner dig klarvaken." },
  { moods: ["knuff", "gratt"], title: "Saffransdoft", action: "Baka lussekatter, eller köp några på närmaste bageri. Ät minst en medan den fortfarande är varm." },
];