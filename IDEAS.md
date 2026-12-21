# Idéer att återkomma till

Saker vi har pratat om men inte byggt än.

## "Din riktiga tid (Nuuk)"
Visa en rad under Oslo-vädret: `Din riktiga tid (Nuuk): 21:14`, för den som är tidszonsvarierad.
Nuuk ligger tre timmar efter Oslo året om, så klockan kan räknas fram i webbläsaren
(`Intl.DateTimeFormat` med `timeZone: "America/Nuuk"`), utan att hämta något.

## Datumkort
Kort som bara kan dras från ett visst datum, till exempel vintersolståndet eller Lucia.
Ett fält som `from: "12-21"` på kortet, och `draw()` hoppar över det innan dess.

## Installera på telefonen
En `manifest.json` och en ikon, så att sidan kan läggas på hemskärmen och öppnas i helskärm som en app.

## Sparade kort som byter rubrik
Ett sparat (♥) kort känns igen bland annat på sin rubrik. Byts rubriken försvinner kortet ur
"Sparade" utan att märkas. Det går att lösa genom att känna igen kort på bilden eller texten i stället.

## kurera: omformulerade förslag
Om ett förslag ändras i `candidates.js` (till exempel ny rubrik) räknas det som ett nytt förslag,
och tidigare Ja/Nej/Kanske för det försvinner.
