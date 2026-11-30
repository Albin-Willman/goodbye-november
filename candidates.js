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
  { moods: ["skratta"], note: "Officiellt besked från Nattugglornas riksförbund: förmiddagar är frivilliga." },
  { moods: ["skratta", "trott"], when: "day", note: "Om du läser det här före lunch: imponerande. Ta det lugnt resten av dagen, du har redan överpresterat." },
];
