# Idéer att återkomma till

Saker vi har pratat om men inte byggt än.

## "Din riktiga tid (Nuuk)"
Visa en rad under Oslo-vädret: `Din riktiga tid (Nuuk): 21:14`, för den som är tidszonsvarierad.
Nuuk ligger tre timmar efter Oslo året om, så klockan kan räknas fram i webbläsaren
(`Intl.DateTimeFormat` med `timeZone: "America/Nuuk"`), utan att hämta något.

## Datumkort
Kort som bara kan dras från ett visst datum, till exempel vintersolståndet eller Lucia.
Ett fält som `start: "12-21"` på kortet (inte `from`, det är redan signaturen på tankar), och `draw()` hoppar över det innan dess.

## Installera på telefonen
En `manifest.json` och en ikon, så att sidan kan läggas på hemskärmen och öppnas i helskärm som en app.
