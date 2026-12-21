// Suggested photos, only used by kurera.html (the curation page). Accept the ones you like there and export.
const CANDIDATES = [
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

  // Hotel Draken, Göteborg
  { moods: ["knuff", "sommar"], commons: "a/a5/Clarion_Hotel_Draken_July_2024_01.jpg", credit: "ArildV, CC BY-SA 4.0", title: "Hotel Draken i kvällsljus", text: "Solen går ner och hela glasfasaden lyser i guld och blått. Göteborg från sin bästa sida." },
  { moods: ["knuff", "sommar"], commons: "1/19/Clarion_hotel_Draken_June_2026_02.jpg", credit: "ArildV, CC BY-SA 4.0", title: "Draken över hamnen", text: "Tornet som sticker upp över älven, knallblå himmel och Göteborg som glittrar nedanför." },

  // Roslagen, skärgården utanför Norrtälje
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

  // Nerja med omnejd
  { moods: ["sommar", "gratt"], commons: "6/63/Playa_Caletilla_en_Nerja.jpg", credit: "Stratokumulus, CC BY-SA 4.0", title: "Playa Caletilla", text: "En liten vik med turkost vatten, en stor sten att simma ut till och sol hela eftermiddagen." },
  { moods: ["sommar", "trott"], commons: "e/ee/Andaluc%C3%ADa_-_001.jpg", credit: "Nicolas Vigier, CC0", title: "Valvbågarna på Balcón de Europa", text: "Vita valv, bergen i bakgrunden och Medelhavet så långt man ser." },
  { moods: ["trott", "sommar"], commons: "c/c4/Plaza_del_Balc%C3%B3n_de_Europa%2C_Nerja.jpg", credit: "Jl FilpoC, CC BY-SA 4.0", title: "Balcón de Europa i skymningen", text: "Palmerna längs promenaden tänds, luften är fortfarande varm och hela kvällen ligger framför dig." },
  { moods: ["knuff", "sommar"], commons: "f/ff/Acantilados_de_Maro.jpg", credit: "Cayetano, CC BY-SA 2.0", title: "Klipporna vid Maro", text: "Branta klippor som stupar rakt ner i Medelhavet, och små vikar som bara går att nå till fots eller med kajak." },
  { moods: ["trott", "knuff"], commons: "5/52/Acantilados_de_Maro-Cerro_Gordo_kz01.jpg", credit: "Krzysztof Ziarnek, CC BY-SA 4.0", title: "Glitter över Maro", text: "Solen gör hela havet till silver längs Costa Tropical." },
  { moods: ["sommar", "gratt"], commons: "6/64/Frigiliana_16_October.2006.jpg", credit: "gildemax, CC BY-SA 2.5", title: "Gränderna i Frigiliana", text: "Vitkalkade hus, smala trappor och blomkrukor i varenda fönster. Uppe i bergen ovanför Nerja." },
  { moods: ["sommar", "gratt"], commons: "c/c6/Frigiliana_v_l%C3%A9t%C4%9B.jpg", credit: "Jaroslav Polacek, CC BY-SA 4.0", title: "Bougainvillea i Frigiliana", text: "Rosa blommor över de vita taken och havet längst bort. Andalusien när det är som bäst." },
  { moods: ["knuff", "sommar"], commons: "c/c6/RioChillar3.JPG", credit: "Er Komandante, CC BY 2.5", title: "Río Chíllar", text: "Vandra upp genom floden med vattnet till knäna, mellan höga klippväggar. Svalt och vackert." },
  { moods: ["trott", "sommar"], commons: "8/88/Playa_de_la_Caleta_Maro.jpg", credit: "BjørnN, CC BY-SA 4.0", title: "Playa de la Caleta, Maro", text: "En nästan tom strand, vågor som rullar in och klippor på rad mot horisonten." },

  // Nattuggle-humor (text cards). when: "night" = only drawn after sunset in Göteborg.
  { moods: ["skratta"], when: "night", note: "Dagens horoskop för nattugglor: Klockan är mycket. Du har rätt ändå." },
  { moods: ["skratta"], when: "night", note: "Det är mitt i natten. Perfekt tid att ha väldigt starka åsikter om saker som inte spelar någon roll." },
  { moods: ["skratta", "trott"], note: "Morgonmänniskor tror att de vinner något på att gå upp tidigt. De har aldrig sett hur fint det är klockan två på natten." },
  { moods: ["skratta", "trott"], when: "night", note: "Ugglor har inget dåligt samvete för att de är vakna. Det ska inte du heller ha." },
  { moods: ["skratta"], note: "Officiellt besked från de tidszonsvarierades riksförbund: förmiddagar är frivilliga." },
  { moods: ["skratta", "trott"], when: "day", note: "Om du läser det här före lunch: imponerande. Ta det lugnt resten av dagen, du har redan överpresterat." },
  // ---- Vinterbad ----
  { moods: ["trott", "knuff"], commons: "d/d5/Hole_in_the_ice_on_Vatioja_in_Muonio%2C_Finland%2C_2019_January.jpg", credit: "Ximonic (Simo Räsänen), CC BY-SA 3.0", title: "Vak i Lappland", text: "En trätrappa ner i svart vatten, och solen som precis når trädtopparna. Kallt, stilla och alldeles perfekt." },
  { moods: ["knuff", "gratt"], commons: "9/9e/Winter_swimming_at_Katajanokka_in_Helsinki%2C_Finland%2C_2022_February.jpg", credit: "Annette Helander, CC BY 4.0", title: "Ett steg i taget", text: "Blå himmel, is på vattnet och någon som sakta kliver ner. Det svåraste är de första stegen." },
  { moods: ["trott", "gratt"], commons: "7/7b/Bathing_ladder_with_thermometer_in_Govik_1.jpg", credit: "W.carter, CC BY-SA 4.0", title: "Frost på bryggan", text: "Rimfrost på plankorna och klart, stilla vatten under stegen. Termometern säger nej, du säger ja." },
  { moods: ["trott", "knuff"], note: "De första sekunderna skriker hela kroppen. Sedan blir det tyst. Det är där, i tystnaden, det händer något." },
  { moods: ["skratta", "gratt"], note: "November försöker vara kall och otäck. Du går och badar i den. Vem vinner, egentligen?" },
  { moods: ["skratta"], note: "Vinterbadare är de enda som tittar på en termometer som visar två grader och tänker: perfekt." },
  { moods: ["trott", "gratt"], note: "Kroppen efter ett vinterdopp: rosa, pirrig, klarvaken och fånigt nöjd. Den känslan finns kvar därute och väntar." },
  { moods: ["knuff", "gratt"], title: "Ett dopp", action: "Gå ut i kallt vatten och stanna kvar en stund. Andas lugnt, räkna långsamt och gå upp när du känner dig klarvaken." },
  // ---- Bohuslän i vinterskrud ----
  { moods: ["trott", "gratt"], commons: "b/bc/%C3%85rets_v%C3%A4xlingar_vid_R%C3%B6ra_Rump%2C_Tj%C3%B6rn%2C_Stigfjorden-43.jpg", credit: "LeffeJ, CC BY-SA 4.0", title: "Vintersol på Tjörn", text: "Solen tittar fram under molnen och lägger guld över isen mellan stenarna. Snart mörkt igen, men just nu: det här." },
  { moods: ["trott", "sommar"], commons: "8/8e/Sunset_over_the_ice_of_Brofjorden_1.jpg", credit: "W.carter, CC BY-SA 4.0", title: "Solnedgång över Brofjorden", text: "Isiga klippor, en sol som sjunker orange över fjorden. Kallt i luften, varmt i färgerna." },
  { moods: ["gratt", "knuff"], commons: "b/b7/Fj%C3%A4llbacka_in_winter_-_panoramio.jpg", credit: "Olof Lagerkvist, CC BY 3.0", title: "Fjällbacka i vinterljus", text: "Vetteberget med snö i skrevorna, bryggan ut i det isiga vattnet och husen som lyser i solen." },
  // ---- Lussekatter ----
  { moods: ["gratt", "trott"], commons: "8/8b/2005_baking_of_saffron_buns_04.jpg", credit: "Tomhe, CC BY 2.0", title: "Nybakade lussekatter", text: "En hel hög, fortfarande varma. Saffran, smör och ett russin i varje ögla. Mörkret utanför gör ingenting just nu." },
  { moods: ["knuff", "gratt"], commons: "1/16/2005_baking_of_saffron_buns_02.jpg", credit: "Tomhe, CC BY 2.0", title: "Snart i ugnen", text: "Plåten full av gula S, russinen på plats. Om en kvart doftar hela huset jul." },
  { moods: ["gratt", "trott"], note: "Den mörkaste delen av året har ändå en fördel: det är helt okej att äta lussekatter till frukost, lunch och kvällsfika." },
  { moods: ["knuff", "gratt"], title: "Saffransdoft", action: "Baka lussekatter, eller köp några på närmaste bageri. Ät minst en medan den fortfarande är varm." },
  // ---- Yrrol ----
  { moods: ["skratta"], note: "Blanda inte in mig i vårt förhållande!", from: "Yrrol" },
  { moods: ["skratta"], note: "Ja man kan ju göra så… Men det är ju inte rätt.", from: "Yrrol" },
  { moods: ["skratta", "trott"], note: "T-röd. För dej som tänkt klart.", from: "Yrrol" },
  // ---- Fler texter: skratta ----
  { moods: ["skratta", "gratt"], title: "Ge vädret ett betyg", action: "Titta ut genom fönstret och recensera vädret som en restaurangkritiker. Hur många stjärnor får dagens grå?" },
  { moods: ["skratta", "trott"], when: "night", note: "Tips: om någon frågar varför du är vaken så sent, svara bara \"forskning\" och titta allvarligt bort." },
  { moods: ["skratta"], note: "Statistiskt sett har minst en igelkott i världen just nu en sämre dag än du. Den sitter förmodligen fast i en ballongaffär." },
  // ---- Fler texter: sommar ----
  { moods: ["sommar", "gratt"], note: "Kom ihåg: första kvällen när man kan gå ut utan jacka. Den kommer, och den är alltid lite oväntad." },
  // ---- Fler texter: knuff ----
  // ---- Fler texter: trött och grått ----
  { moods: ["trott", "gratt"], when: "night", title: "Brasa", action: "Tänd en brasa eller några ljus, släck alla lampor och sitt i mörkret en stund. Ingen telefon." },
  // ---- Oslo och Norge ----
  { moods: ["trott", "gratt"], commons: "a/a5/Oslo_in_the_winter_-_Opera_%28night%29.jpg", credit: "YougoPL, CC BY 2.0", title: "Operan en vinterkväll", text: "Operahuset lyser upp hela viken och ljuset ligger och darrar i det isiga vattnet. Oslo är som finast när det är mörkt." },
  { moods: ["trott", "knuff"], when: "night", commons: "f/fb/Snowy_night_in_Tuntorp.jpg", credit: "W.carter, CC BY-SA 4.0", title: "Snöig nattpromenad", text: "Gatlyktor, nysnö som knarrar under skorna och flingor som virvlar i ljuset. Ingen annan är ute. Perfekt." },
  { moods: ["trott", "gratt"], commons: "f/f9/Snow_lanterns.jpg", credit: "H. Pellikka, CC BY-SA 3.0", title: "Snölyktor", text: "Snöbollar staplade på varandra och ett ljus i mitten. Mörkret blir genast lite mysigare." },
  { moods: ["sommar", "trott"], commons: "3/31/Houses_of_Reine_by_Gravdalsbukta%2C_Moskenes%2C_Nordland%2C_Norway%2C_2022_June.jpg", credit: "Ximonic (Simo Räsänen), CC BY-SA 4.0", title: "Reine i midnattsljus", text: "Röda rorbuer, spetsiga berg och en himmel som glöder fast klockan är mycket. Lofoten i juni." },
  { moods: ["sommar", "trott"], commons: "1/18/View_towards_Ryten_and_Middagstinden_over_K%C3%A5kersundet_in_Flakstad%2C_Nordland%2C_Norway%2C_2022_June.jpg", credit: "Ximonic (Simo Räsänen), CC BY-SA 4.0", title: "Spegelblankt i Lofoten", text: "Fjällen speglar sig i ett sund helt utan vind. Gyllene ljus mitt i natten." },
  { moods: ["sommar", "trott"], commons: "7/71/VEIHOLMEN_fiskev%C3%A6r_fishing_village_Sm%C3%B8la_NORWAY_2024-09-11_Indre_havn_Hamna_%28seen_from_Olsens_Pensjonat%29_B%C3%A5ter_hus_brygge_kai_natt_%28Inner_harbor_docks_pier_fishing_vessels_boats_houses_buildings_night%29_Night_IMG_9308.jpg", credit: "Wolfmann, CC BY-SA 4.0", title: "Hamnen på natten", text: "Stilla vatten, båtar som ligger och vilar och fönster som lyser gult. Klockan är sent och det gör ingenting." },
  // ---- Skratta: svenska jättar ----
  // ---- Skratta: Dagens succulent ----
  { moods: ["skratta"], commons: "3/34/Flickr_-_brewbooks_-_Succulent_pot.jpg", credit: "brewbooks from near Seattle, USA, CC BY-SA 2.0", title: "Dagens succulent", text: "Den taggiga i gänget, omringad av mjuka små rosetter. Alla har en sådan vän, och ingen vill byta bort den." },
  { moods: ["skratta"], commons: "e/e2/Potted_Succulents_%28Unsplash%29.jpg", credit: "Noom Peerapong imnoom, CC0", title: "Dagens succulent", text: "Randig, stilig och kräver nästan ingenting. Ungefär så man vill vara en måndag." },
  { moods: ["skratta"], commons: "0/09/Potted_succulent_plant_with_the_ocean_in_the_background%2C_Tinos%2C_Greece_julesvernex2.jpg", credit: "Jules Verne Times Two, CC BY-SA 4.0", title: "Dagens succulent", text: "Har ordnat sig en egen havsutsikt i Grekland och tänker inte flytta. Respekt." },
  { moods: ["skratta"], commons: "8/81/Lithops%2C_living_stones%2C_at_Nuthurst%2C_West_Sussex%2C_England_2.jpg", credit: "Acabashi, CC BY-SA 4.0", title: "Dagens succulent", text: "Levande stenar. Allt i korgen utom den stora i mitten är växter, vilket är lite för mycket att ta in en vardag." },
  { moods: ["skratta"], commons: "b/be/Lithops_hookeri.png", credit: "Kelvinsong, CC0", title: "Dagens succulent", text: "Har listat ut att bästa sättet att klara sig är att låtsas vara en sten. En strategi som funkar i december också." },
  { moods: ["skratta"], commons: "a/a3/Lithops_lesliei_ssp._lesliei_v._mariae_Cole_141_05.jpg", credit: "Michael Wolf, CC BY-SA 3.0", title: "Dagens succulent", text: "Två stenar som plötsligt slog ut i blom. Det är aldrig för sent." },
  { moods: ["skratta"], commons: "5/5a/Lithops_localis.jpg", credit: "PTKS, CC BY 2.0", title: "Dagens succulent", text: "Ett gäng som kurat ihop sig och väntar på bättre tider. Igenkänning." },
  { moods: ["skratta"], commons: "5/5c/Echeveria_elegans_Edinburg_botanical_garden_02.jpg", credit: "Syrio, CC BY-SA 4.0", title: "Dagens succulent", text: "Perfekt symmetrisk, helt utan ansträngning. Lite irriterande, faktiskt." },
  { moods: ["skratta"], commons: "9/92/Succulents_-_Photo_by_Giovanni_Ussi_5.jpg", credit: "Giovanni Ussi, CC BY-SA 4.0", title: "Dagens succulent", text: "Hittade en springa vid en gammal trappa och bestämde sig för att bo där. Man får börja någonstans." },
  // ---- Röda skor ----
  { moods: ["knuff", "gratt"], commons: "a/ad/Red_point-toe_high-heeled_shoes_on_ground_%2820220104173302%29.jpg", credit: "N509FZ, CC BY-SA 4.0", title: "Kanske en röd sko?", text: "Blanka, knallröda och helt opraktiska i novemberslask. Precis därför." },
  { moods: ["gratt"], commons: "1/14/Paar_rode_pumps%2C_hoge_stiletto_hak%2C_%E2%80%9CCorbeau%E2%80%9D%2C_objectnr_87057-1-2.JPG", credit: "Corbeau, CC BY-SA 3.0", title: "Kanske en röd sko?", text: "Vinröd lack, en liten rosett och en klack som säger att idag är ingen vanlig tisdag." },
  { moods: ["sommar", "skratta"], commons: "0/0f/Shoes_in_the_grass.jpg", credit: "Dan Foy from Derby, England, CC BY 2.0", title: "Kanske en röd sko?", text: "Prickiga ballerinaskor som någon sparkat av sig i gräset. Sommar, barfota och ingen brådska." },
  { moods: ["gratt", "knuff"], commons: "e/ed/Paar_roodgelakte_damesschoenen%2C_lage_hak%2C_%E2%80%9CCorbeau%E2%80%9D%2C_objectnr_87051-1-2.JPG", credit: "Corbeau, CC BY-SA 3.0", title: "Kanske en röd sko?", text: "Rödlackade och med en ros på varje sko. Lagom fina för en helt vanlig dag som behöver piffas upp." },
  { moods: ["gratt"], commons: "0/05/Red_wedding_high-heels_at_China_Wedding_Expo_Beijing%2C_Spring_2021_%2820210425123411%29.jpg", credit: "N509FZ, CC BY-SA 4.0", title: "Kanske en röd sko?", text: "Guldbroderier på röd satin. Skor som får en att vilja hitta ett tillfälle att fira." },
  { moods: ["gratt", "knuff"], commons: "c/cf/Michael_Kors_Fulton_Moc_Ballerina_40T2FUFR1L_gepr%C3%A4gtes_Kalbsleder_rot_%281%29_%2816199525010%29.jpg", credit: "SPERA.de Designerschuhe, Taschen und Accessoires from Deutschland, CC BY 2.0", title: "Kanske en röd sko?", text: "Röda ballerinaskor i mjukt läder. Lätta att gå i, och ändå känns det som att man har klätt upp sig lite." },
  { moods: ["gratt", "skratta"], commons: "3/3c/Linkkens%2C_art_sneakers%2C_2020%2C_01.jpg", credit: "Francesco Bini, CC BY-SA 4.0", title: "Kanske en röd sko?", text: "Röda mönstrade sneakers med svarta snören. Inte för alla, men kanske för dig?" },
  // ---- Resa till värmen ----
  { moods: ["sommar", "gratt"], commons: "4/47/Rock_-_Cala_Barques.jpg", credit: "H. Zell, CC BY-SA 3.0", title: "Cala Barques, Mallorca", text: "En gyllene klippa mitt i vatten så klart att den ser ut att sväva. Hoppa i, det är varmt." },
  { moods: ["knuff", "sommar"], commons: "0/00/Boaventura%2C_Madeira%2C_coast_below_Arco.jpg", credit: "Gerda Arendt, CC BY-SA 4.0", title: "Madeiras nordkust", text: "Gröna berg som stupar rakt ner i Atlanten. Madeira är varmt hela året, även när det är december här." },
  { moods: ["sommar", "gratt"], commons: "9/97/Praia_da_Marinha-Algarve-Portugal.jpg", credit: "Tobi 87, CC BY-SA 3.0", title: "Praia da Marinha", text: "Gyllene klippor, små sandvikar och ett hav i tre olika blå. Algarve när det är som finast." },
  { moods: ["sommar", "gratt"], commons: "d/de/Praia_de_Santa_Eulalia_1_10_2012.JPG", credit: "stavros1, CC BY 3.0", title: "Agaver vid Santa Eulália", text: "Palmer och agaver på klippan, och stranden full av parasoller där nedanför. Sol i ansiktet, salt på huden." },
  { moods: ["trott", "sommar"], commons: "9/94/Beach_Coconut_Kizimkazi_Zanzibar_Nov26_A7CR_17906.jpg", credit: "Timothy A. Gonsalves, CC BY-SA 4.0", title: "Palmer på Zanzibar", text: "Vattnet ligger helt stilla och kokospalmerna lutar sig ut över stranden. Ingen klocka behövs här." },
  { moods: ["knuff", "sommar"], commons: "3/33/Aerial_view_of_the_beach_of_Cofete_on_Fuerteventura%2C_Canary_Islands.jpg", credit: "dronepicr, CC BY 2.0", title: "Cofete, Fuerteventura", text: "Kilometervis med strand, berg i ryggen och nästan inga människor. Kanarieöarna har sommar när vi har mörker." },
  { moods: ["gratt", "sommar"], commons: "a/a8/Jandia_Beach_on_Fuerteventura%2C_Canary_Islands_-_51123182401.jpg", credit: "dronepicr, CC BY 2.0", title: "En palm på Fuerteventura", text: "En ensam palm, varm sand och himmel så blå att den nästan ser målad ut. Fyra timmars flyg härifrån." },
  { moods: ["trott", "sommar"], commons: "7/7e/Sunset_on_Jandia_Beach_on_Fuerteventura%2C_Canary_Islands_%2851123382586%29.jpg", credit: "dronepicr, CC BY 2.0", title: "Solnedgång på Jandía", text: "Solen sjunker ner i Atlanten och himlen blir orange. Du har sand mellan tårna och har inte frusit på hela dagen." },
  { moods: ["sommar", "knuff"], commons: "9/98/Beach_and_troglodytes_at_Matala%2C_Crete%2C_Greece.jpg", credit: "Jebulon, CC0", title: "Matala, Kreta", text: "Grottor i sandstensklippan där hippies bodde på sextiotalet, och ett hav att bada i nedanför." },
  { moods: ["sommar", "knuff"], commons: "d/dc/Preveli_Palm_Beach_01.JPG", credit: "Uoaei1, CC BY-SA 4.0", title: "Preveli, Kreta", text: "En flod som rinner genom en palmskog rakt ut i Libyska havet. Kliv ner för stigen och bada där floden möter havet." },
  { moods: ["sommar", "gratt"], commons: "e/e9/Manarola_NW_Cinque_Terre_Sep23_A7C_07233.jpg", credit: "Timothy A. Gonsalves, CC BY-SA 4.0", title: "Manarola", text: "Färgglada hus som klamrar sig fast på klippan och båtar som guppar nedanför. Ett glas vin på terrassen i kvällssolen." },
  { moods: ["knuff", "gratt"], commons: "9/93/Riomaggiore%2C_Cinque_Terre%2C_Italy.jpg", credit: "Thank You (24 Millions ) views, CC BY 2.0", title: "Riomaggiore", text: "Röda och gula hus, vågor som slår upp mot klipporna och sol över hela Ligurien." },
  // ---- Hästar ----
  { moods: ["trott", "gratt"], commons: "3/37/Horses_Grazing_on_Iceland_Farm.jpg", credit: "Carl Young, CC BY-SA 4.0", title: "Skymning på Island", text: "Snö på fjället, blå kvällshimmel och hästar som står kvar ute och betar. De bryr sig inte om att det blir mörkt." },
  { moods: ["sommar", "trott"], commons: "1/11/Icelandic_horses_in_H%C3%BAnabygg%C3%B0_municipality%2C_Iceland%2C_20240715_1230_0868.jpg", credit: "Jakub Hałun, CC BY 4.0", title: "Föl i gräset", text: "Ett gäng islandshästar som betar på en grön sluttning medan fölen tar en tupplur i gräset." },
  { moods: ["knuff", "trott"], commons: "4/45/Horses_%28160706855%29.jpeg", credit: "Attila Geréb, CC BY 3.0", title: "Tre hästar", text: "En brun, en vit och en svart som går över ängen i kvällsljuset, med blå berg i bakgrunden." },
  { moods: ["trott", "sommar"], commons: "e/ea/Wild_Horses_Outer_Banks_North_Carolina_01.jpg", credit: "Kabongolei, CC BY-SA 4.0", title: "Vilda hästar vid havet", text: "Några ligger ner i sanden, andra står och tittar ut över havet. Vildhästarna på Outer Banks vet hur man tar det lugnt." },
  { moods: ["knuff", "gratt"], commons: "b/be/Domestic_horse_at_Suryachaur_and_the_mountains_in_the_back1.jpg", credit: "Shadow Ayush, CC BY-SA 4.0", title: "Häst framför bergen", text: "En vit häst på en bergskam med snöklädda toppar långt bort. Ser ut som den äger hela utsikten." },
  { moods: ["sommar", "knuff"], commons: "7/77/Horses_grazing_at_Trunkol_meadow%2C_Jammu_and_Kashmir%2C_India_%28crop%29.jpg", credit: "UnpetitproleX, CC BY 4.0", title: "Bergsäng", text: "En häst som betar på en solig sluttning, och bakom den en hel dalgång med barrskog och berg. Luften ser kall och klar ut." },
  { moods: ["trott", "knuff"], commons: "8/85/Misty_morning_%2830086110540%29.jpg", credit: "Susanne Nilsson, CC BY-SA 2.0", title: "Dimmig morgon", text: "Solen har just gått upp, dimman ligger kvar över hagen och hästarna står i det rosa ljuset. Värt att gå upp för, en gång." },
  { moods: ["trott", "gratt"], commons: "a/a2/Misty_morning_%2830171902396%29.jpg", credit: "Susanne Nilsson, CC BY-SA 2.0", title: "Morgonljus", text: "En häst som tittar rakt mot kameran med soluppgångens färger bakom sig och dimma runt hovarna." },

  // ---- Fler tankar och små saker (december) ----
  { moods: ["skratta"], when: "night", note: "Det finns två sorters människor: de som sover nu och de som har roligt." },
  { moods: ["skratta"], weather: ["sno"], note: "Snö: vatten som har klätt upp sig." },
  { moods: ["skratta", "knuff"], weather: ["kallt"], note: "Det är inte för kallt. Det är precis lagom för den som badar frivilligt i december." },
  { moods: ["skratta", "trott"], when: "day", note: "Klockan är fortfarande dag. Håll ut, snart är det din tid på dygnet." },
  { moods: ["skratta"], weather: ["sno"], title: "Minsta snögubben", action: "Bygg en snögubbe som är högst tio centimeter hög. Ställ den där någon oväntat får syn på den." },
  { moods: ["skratta", "knuff"], title: "Döp något", action: "Ge en krukväxt, en cykel eller en brödrost ett namn. Hälsa på den i morgon också." },
  { moods: ["sommar", "trott"], title: "Sommarbilder", action: "Bläddra tillbaka till juli i telefonen och stanna vid den första bilden som gör dig glad." },
  { moods: ["trott", "gratt"], when: "night", weather: ["klart"], title: "Titta upp", action: "Gå ut dit det är som mörkast och titta upp i en minut. Ögonen behöver lite tid, sedan kommer stjärnorna." },

  // ---- Roliga djur ----
  { moods: ["trott", "skratta"], commons: "9/97/Fennec_Fox_%28Vulpes_zerda%29_-sleeping_-Wilhelma_Zoo-8.jpg", credit: "dierk schaefer, CC BY 2.0", title: "Hör allt, bryr sig inte", text: "En ökenräv med världens största öron och noll intresse av att vakna." },
  { moods: ["trott", "skratta"], commons: "b/b0/Fox_sleeping_%2851901324463%29.jpg", credit: "Raita Futo from Tokyo, Japan, CC BY 2.0", title: "Fem minuter till", text: "Tassen över kanten och ögonen stängda. Rör den inte." },
  { moods: ["skratta", "trott"], commons: "6/67/An_owl_portrait_%2852264733713%29.jpg", credit: "Ted Moravec, CC0", title: "Före kaffet", text: "En fjälluggla som har blivit väckt på förmiddagen. Du vet känslan." },
  { moods: ["skratta"], commons: "9/90/Portrait_of_an_owl_%286785773058%29.jpg", credit: "Alias 0591 from the Netherlands, CC BY 2.0", title: "Sa du god morgon?", text: "Säg det en gång till. Långsamt." },
  { moods: ["skratta", "gratt"], commons: "f/fe/Hedgehog_on_grass_in_the_morning.jpg", credit: "byapryl, CC0", title: "Igelkott på väg", text: "Morgonpromenad i gräset. Ska inte kastas." },

  // ---- Snö, natt och eld ----
  { moods: ["trott", "knuff"], weather: ["klart", "kallt"], commons: "e/ea/Aurora_over_Paniqsigvik_shelter_cabin_at_Selawik_National_Wildlife_Refuge_%2852828616523%29.jpg", credit: "USFWSAlaska, Public domain", title: "Norrsken över stugan", text: "Ljus i fönstret, ett spår i snön och grönt sken över hela himlen." },
  { moods: ["trott", "gratt"], weather: ["sno", "kallt"], commons: "8/84/Cozy_cabin_at_night_%2851080375076%29.jpg", credit: "USFWSAlaska, Public domain", title: "Ljus i stugan", text: "Mörk skog, djup snö och två fönster som lyser. Någon är hemma." },
  { moods: ["gratt", "trott"], weather: ["sno"], commons: "9/94/Light_-_natural_or_man-made_-_cheers_up_the_night._%288af05139-1dd8-b71c-0736-ed2066478317%29.jpg", credit: "NPS Photo, Public domain", title: "Snöfall och ljusslingor", text: "Ett timmerhus med röda ljus längs trappan och stora flingor i luften." },
  { moods: ["sommar", "trott"], commons: "0/0c/Yellow_%28Unsplash_wdTEHCq1mRo%29.jpg", credit: "Alan Chen chzenan, CC0", title: "Eld på stranden", text: "Alla sitter kvar runt elden fast det har blivit mörkt. Havet hörs precis bakom." },
  { moods: ["trott", "knuff"], weather: ["sno"], commons: "2/2c/Tiilliruukinlahti_%286741303487%29.jpg", credit: "Timo Newton-Syms, CC BY-SA 2.0", title: "Gatlyktan i parken", text: "Snön ligger tung på grenarna och hela skogen blir guld av en enda lampa. Kvällspromenad i Finland." },
  { moods: ["sommar"], weather: ["gratt", "regn"], commons: "4/48/Verdens_Ende%2C_F%C3%A6rder_fyr_lighthouse%2C_Oslofjorden%2C_Norway%2C_sommernatt%2C_summer_evening%2C_twilight%2C_svaberg%2C_etc_taken_by_John_Christian_Fjellestad_2025-07-19_-_Havvind-73.jpg", credit: "John Christian Fjellestad, CC BY 4.0", title: "Sommarkväll vid Verdens Ende", text: "Svaberg, ett gäng som inte vill gå hem och Færder fyr som blinkar längst ut i Oslofjorden." },
  { moods: ["trott", "sommar"], weather: ["regn"], commons: "4/47/Andaman_Sea_at_night%2C_Moonset%2C_Moonlight.jpg", credit: "Vyacheslav Argenberg, CC BY 4.0", title: "Mångata", text: "Månen över Andamansjön och en silvergata hela vägen in till stranden." },
  { moods: ["trott", "knuff"], weather: ["klart"], commons: "6/6d/2017-04_Circumpolar_trails_sunset_at_La_Hague_lighthouse.jpg", credit: "Antoine Lamielle, CC BY-SA 4.0", title: "Stjärnspår", text: "Kameran stod kvar tills stjärnorna hade ritat streck över himlen. Det lönar sig att vara uppe sent." },
  { moods: ["trott", "sommar"], weather: ["klart"], commons: "4/40/Stars_Over_La_Palma_%28262622955%29.jpeg", credit: "Evgeni Tcherkasski, CC BY 3.0", title: "Natt på La Palma", text: "Vintergatan över Atlanten och en liten fyr som lyser i mörkret nedanför." },
  { moods: ["gratt", "knuff"], weather: ["klart", "kallt"], commons: "1/1c/D%C3%BClmen%2C_Kirchspiel%2C_Dernekamp%2C_Baumgruppe_im_Sonnenaufgang_--_2023_--_6343-7.jpg", credit: "Dietmar Rabich, CC BY-SA 4.0", title: "Vintersol mellan träden", text: "Solen kommer sent, men titta vilken entré." },
  { moods: ["trott", "gratt"], weather: ["kallt", "gratt"], commons: "f/f8/Mro%C5%BAny_poranek.jpg", credit: "Ferb1972, CC BY-SA 3.0 pl", title: "Frost och dimma", text: "Gamla ekar, rimfrost i gräset och en sol som knappt orkar igenom." },

  // ---- Ugglor ----
  { moods: ["skratta"], commons: "0/03/Burrowing_Owl_4212.jpg", credit: "Dori, CC BY-SA 3.0", title: "Mötet kunde ha varit ett mejl", text: "Den säger ingenting. Den behöver inte säga något." },
  { moods: ["skratta", "trott"], commons: "1/13/Burrowing_Owl_Preening.jpg", credit: "DoctorCondor, CC BY 4.0", title: "Inte hemma", text: "Ansiktet nerborrat i fjädrarna. Lämna ett meddelande efter tonen." },

  // ---- Mer Nerja ----
  { moods: ["sommar", "gratt"], weather: ["gratt"], commons: "7/79/%C2%AE_NERJA_PLAYA_BURRIANA_URB._CAPISTRANO_PLAYA_-_panoramio_-_Concepcion_AMAT_ORTA%E2%80%A6.jpg", credit: "Concepcion AMAT ORTA, CC BY 3.0", title: "Vita hus ner mot havet", text: "Capistrano Playa i Nerja: terrasser, tegeltak och Medelhavet längst ner i backen." },
  { moods: ["sommar", "gratt"], weather: ["gratt", "kallt"], commons: "8/89/%C2%AE_NERJA_PLAYA_BURRIANA_URB._CAPISTRANO_PLAYA_-_panoramio_-_Concepcion_AMAT_ORTA%E2%80%A6_%288%29.jpg", credit: "Concepcion AMAT ORTA, CC BY 3.0", title: "Palmträdgård i Nerja", text: "Så grönt att man nästan glömmer hur november såg ut." },
  { moods: ["sommar", "trott"], weather: ["regn"], commons: "1/1a/Nerja%2C_restaurant_on_the_street_%22Calle_M%C3%A1laga%22.jpg", credit: "Dguendel, CC BY 3.0", title: "Middag i Nerja", text: "Vita väggar, gröna fönsterbågar och en meny som väntar. Ingen äter före nio ändå." },
  { moods: ["sommar", "knuff"], weather: ["gratt"], commons: "1/17/Nerja%2C_the_street_%22Calle_Pintada%22%2C_middle_part.jpg", credit: "Dguendel, CC BY 3.0", title: "Calle Pintada", text: "Gå mitt i gatan med bergen framför dig och havet i ryggen. Glass på vägen." },
  { moods: ["trott", "knuff"], weather: ["regn"], commons: "8/83/Cueva_de_Nerja_02.jpg", credit: "Millars, CC BY-SA 4.0", title: "Grottan i Nerja", text: "Droppstenar i gyllene ljus, djupt under marken. Här är det alltid natt, på ett bra sätt." },

  // ---- Fler succulenter ----
  { moods: ["skratta"], commons: "9/9d/Indoor_Potted_Succulents.jpg", credit: "Monicakashtam108, CC BY-SA 4.0", title: "Dagens succulent", text: "Tre kaktusar i samma skål. De kommer överens så länge ingen vänder sig om." },
  { moods: ["skratta"], commons: "a/ad/Potted_Succulent_%28Unsplash%29.jpg", credit: "Scott Webb scottwebb, CC0", title: "Dagens succulent", text: "Minimalist. Har slängt allt som inte ger glädje, inklusive resten av bilden." },
  { moods: ["skratta"], commons: "6/68/Unidentified_Succulents_%286034783302%29.jpg", credit: "stephen boisvert, CC BY 2.0", title: "Dagens succulent", text: "Alla har satt sig längs kanten och låtsas att de inte såg den tomma platsen i mitten." },
  { moods: ["skratta"], commons: "a/ad/Echeveria_chihuahuaensis_rosette.png", credit: "WidmerBotanicals, CC BY-SA 4.0", title: "Dagens succulent", text: "Har målat naglarna röda, varenda en. Det är insatsen som räknas." },
  { moods: ["skratta"], commons: "6/60/Echeveria_derenbergii.jpg", credit: "Saishreyaswiki, CC BY-SA 4.0", title: "Dagens succulent", text: "Störst i familjen och ser till att hamna i mitten på varje gruppfoto." },
  { moods: ["skratta", "gratt"], weather: ["gratt"], commons: "d/df/Echeveria_imbricate-1-yercaud-salem-India.jpg", credit: "Yercaud-elango, CC BY-SA 4.0", title: "Dagens succulent", text: "Valde rosa bakgrund helt själv. Självförtroende." },
  { moods: ["skratta"], commons: "3/3f/Aloe_polyphylla_%28spiral_aloe%29%2C_flowering_plant_in_a_rock_garden_%28SaatPilot%29.jpg", credit: "Steffen Bauer SaatPilot, CC BY 4.0", title: "Dagens succulent", text: "Växer i en perfekt spiral och har dessutom satt blommor i håret. Lite väl mycket för en vardag." },

  // ---- Fler röda skor ----
  { moods: ["gratt", "knuff"], commons: "2/29/1947_shoes_by_Newton_Elkin_of_Philadelphia.jpg", credit: "Laura Blanchard, CC BY-SA 2.0", title: "Kanske en röd sko?", text: "Från 1947, med korsade remmar runt vristen. Gjorda för någon som tänkte dansa." },
  { moods: ["knuff", "skratta"], commons: "5/53/Bordeauxrode_su%C3%A8de_laars%2C_cowboy-model%2C_met_siergesp%2C_objectnr_69483-1-2.JPG", credit: "Museum Rotterdam, CC BY-SA 3.0", title: "Kanske en röd sko?", text: "Cowboyboots i röd mocka. Hästen ingår inte." },

  // ---- Igelkottar ----
  { moods: ["skratta"], commons: "a/ad/Baby_Hedgehog.jpg", credit: "LazyDaisie, CC BY-SA 3.0", title: "Mycket liten igelkott", text: "Rund, taggig och fortfarande lite osäker på hur allt fungerar." },
  { moods: ["skratta"], commons: "1/10/Atelerix_albiventris_-_female_five_months.jpg", credit: "PePeEfe, CC BY-SA 4.0", title: "Googlar sig själv", text: "En igelkott framför Wikipediaartikeln om igelkottar. Den har några synpunkter." },
  { moods: ["skratta", "gratt"], weather: ["sno", "kallt"], commons: "8/8f/Hedgehog_in_Snow.jpg", credit: "CainieB, CC BY-SA 4.0", title: "Första snön", text: "Nosen i vädret och tassarna i snön. Den har inte bestämt sig än." },

  // ---- Tidszonsvarierad (Nuuk ligger tre timmar efter Oslo, året om) ----
  { moods: ["skratta"], when: "night", note: "Du är inte uppe för sent. Du är uppe i helt normal tid, på Grönland." },
  { moods: ["skratta", "trott"], when: "day", note: "Trött? Självklart. Kroppen är kvar i Nuuk, och där är klockan tre timmar mindre." },
  { moods: ["skratta"], note: "Diagnos: tidszonsvarierad. Orsak: född tre timmar för långt österut. Behandling: Grönland." },
  { moods: ["skratta", "knuff"], note: "Du är aldrig sen. Du är punktlig i Nuuk." },
  { moods: ["skratta", "trott"], note: "Klockan elva i Oslo är klockan åtta i Nuuk. Att sova till elva är alltså att gå upp tidigt." },
  { moods: ["skratta"], when: "night", note: "Klockan två på natten i Oslo är klockan elva på kvällen i Nuuk. En fullt respektabel tid att vara vaken." },
  { moods: ["skratta", "gratt"], note: "De tidszonsvarierades riksförbund kallar till årsmöte i Nuuk. Mötet börjar när alla har vaknat." },
  { moods: ["skratta", "gratt"], weather: ["sno", "kallt"], note: "Snö, kallt vatten och tre timmars sovmorgon. Vi borde ha fötts på Grönland." },
  { moods: ["skratta", "knuff"], title: "Tala grönländsk tid", action: "Nästa gång någon frågar varför du är trött: titta på klockan, dra bort tre timmar och säg \"för mig är det faktiskt fortfarande natt\"." },
  { moods: ["skratta", "trott"], title: "Ställ om klockan", action: "Lägg till Nuuk i världsklockan på telefonen. Titta på den varje gång du får dåligt samvete för dygnsrytmen." },

  // ---- Grönland ----
  { moods: ["trott", "skratta"], weather: ["klart"], commons: "7/75/Nuuk%2C_Greenland_skyline_at_night_under_the_northern_lights_%28Quintin_Soloviev%29.png", credit: "Quintin Soloviev, CC BY-SA 4.0", title: "Hemma i Nuuk", text: "Norrsken över stan och ljus i fönstren. Här är du inte tidszonsvarierad, här är du i fas." },
  { moods: ["trott", "knuff"], weather: ["klart", "kallt"], commons: "8/8a/Northern_lights_in_Greenland_%2814990374447%29.jpg", credit: "Greenland Travel, CC BY 2.0", title: "Grönländsk kväll", text: "Himlen flammar i grönt och lila över husen. Lätt att förstå varför ingen går och lägger sig." },
  { moods: ["skratta", "gratt"], weather: ["gratt"], commons: "d/d6/Tasiilaq_14.jpg", credit: "Clemens Stockner, CC BY-SA 4.0", title: "Vårt hus på Grönland", text: "Gult, lagom stort och med isberg i utsikten. Tre timmars sovmorgon ingår." },
  { moods: ["sommar", "gratt"], weather: ["gratt"], commons: "5/55/Village_of_Tasiilaq%3B_View_from_Hotel_Angmagsallik_%285563135178%29.jpg", credit: "Christine Zenino, CC BY 2.0", title: "Tasiilaq", text: "Röda, blå och gröna hus runt en vik full av is. En bra plats för den som är född i fel tidszon." },
  { moods: ["gratt", "knuff"], weather: ["sno", "kallt"], commons: "c/c0/Church_in_Ilulissat_with_Icebergs.jpg", credit: "Ekrem Canli, CC BY-SA 4.0", title: "Kyrkan i Ilulissat", text: "Ett rött hus, en liten kyrka och ett hav fullt av isberg. Utsikt på riktigt." },
  { moods: ["skratta"], weather: ["sno"], commons: "2/2e/Beware_of_Dog_Sleds.jpg", credit: "Pamela Hathaway, CC BY-SA 3.0", title: "Varning för hundsläde", text: "Rosa himmel och en helt vanlig vägskylt. Helt vanlig på Grönland, alltså." },
  { moods: ["knuff", "gratt"], weather: ["kallt", "klart"], commons: "b/b3/Dog_sled_in_Tasiilaq_Greenland.jpg", credit: "Christine Zenino, CC BY 2.0", title: "Parkerad släde", text: "Isberg på vattnet, snö på topparna och släden redo för nästa säsong." },
  { moods: ["skratta", "knuff"], weather: ["sno", "kallt"], commons: "0/04/Greenland_467_%2835130903436%29.jpg", credit: "Markus Trienke, CC BY-SA 2.0", title: "På väg till mötet", text: "Tungorna ute, tassarna i snön och ingen som vet vad klockan är." },
  { moods: ["skratta"], commons: "7/74/Greenland_dogs_upernavik_2007-06-19.jpg", credit: "Kim Hansen, CC BY-SA 3.0", title: "Riksförbundets styrelse", text: "De tidszonsvarierades styrelse samlad i Upernavik. Beslut: förmiddagen skjuts upp." },
  { moods: ["skratta", "gratt"], weather: ["gratt"], commons: "3/31/Greenland_sled_dogs_puppies_ilulissat.jpg", credit: "Buiobuione, CC BY-SA 4.0", title: "Nya medlemmar", text: "Slädhundsvalpar i Ilulissat. Redan nu emot att gå upp tidigt." },
  { moods: ["skratta", "trott"], commons: "e/ed/Ilulissat_sled_dog_Greenlander_buiobuione.jpg", credit: "Buiobuione, CC BY-SA 4.0", title: "Någon sa åtta noll noll", text: "En slädhund med tassen för ansiktet. Den räknar om till grönländsk tid." },
  { moods: ["sommar", "trott"], weather: ["regn", "gratt"], commons: "5/59/Midnight_sun_in_the_Disko_Bay%2C_Greenland_%2854067257281%29.jpg", credit: "Christoph Strässler, CC BY-SA 2.0", title: "Midnattssol i Diskobukten", text: "Solen står kvar över havet mitt i natten. Äntligen ett ställe som förstår dig." },
  { moods: ["knuff", "sommar"], commons: "2/24/Paddling_in_the_Midnight_Sun_with_the_Broken_Engine_-_panoramio.jpg", credit: "Petr Kraumann, CC BY 3.0", title: "Liten båt, stort isberg", text: "Paddeltur i midnattssol framför en vägg av is. Motorn hade gått sönder, men titta vilken plats." },
  { moods: ["sommar", "trott"], commons: "c/c9/Qaarsut_at_midnight.jpg", credit: "Eyewall, CC BY-SA 3.0", title: "Midnatt i Qaarsut", text: "Klockan är tolv på natten och hela byn ligger i solsken. Ingen är uppe för sent här." },
  { moods: ["sommar", "trott"], weather: ["gratt"], commons: "c/c1/Emanuel_A._Petersen_-_Midnatsol.png", credit: "Emanuel Petersen, Public domain", title: "Midnattssol i olja", text: "Emanuel A. Petersen målade Grönland så här. Alla är ute, ingen sover." },
];
