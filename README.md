# JQ6500 Sound – MakeCode-Erweiterung für micro:bit V2

Einfache UART-Steuerung für das JQ6500-Sprach-/MP3-Modul. Die Erweiterung enthält ausschließlich:
- Initialisieren
- Titel anhand der Indexnummer abspielen
- Lautstärke einstellen
- Pausieren
- Fortsetzen
- Stoppen (sendet den Pause-Befehl, da das Protokoll je nach Firmware keinen separaten Stop-Befehl bereitstellt)

## Anschluss

Standardbelegung der Erweiterung:
- micro:bit P1 (TX) → RX am JQ6500
- micro:bit P2 (RX) ← TX am JQ6500
- GND ↔ GND
- JQ6500 Versorgung gemäß Datenblatt/Modulaufdruck (Herstellerangabe des hier beschriebenen Moduls: 3,2–5 V)

UART: 9600 Baud, 8 Datenbits, keine Parität, 1 Stoppbit.

**Wichtig:** Vor dem Anschließen die Pinbelegung des konkreten DIP16-Moduls anhand seiner Beschriftung/Datenblatt prüfen. Nicht allein auf eine generische DIP-Pinnummerntabelle verlassen. Die Signalpegel müssen 3,3-V-TTL-kompatibel sein. Das JQ6500 TX-Signal darf den micro:bit-Eingang nicht mit 5 V beaufschlagen.

## Titelnummern

`Titel Nummer` verwendet den Index in der FAT-/Upload-Reihenfolge des internen Speichers, nicht zwingend den Dateinamen. Wenn die Audiodateien in der Reihenfolge 001, 002, 003 ... übertragen wurden, entspricht der Index normalerweise dieser Reihenfolge.

## In MakeCode verwenden

1. Öffne https://makecode.microbit.org/
2. Erstelle ein neues Projekt.
3. Öffne **Erweiterungen**.
4. Wähle **URL importieren** und gib die URL des GitHub-Repositories ein, in das du diesen Ordner hochgeladen hast.
5. Ziehe zuerst `JQ6500 initialisieren` in dein Programm.
6. Verwende anschließend die gewünschten JQ6500-Blöcke.

## Beispiel

```typescript
JQ6500.initialisieren()
JQ6500.lautstaerkeSetzen(20)
JQ6500.titelSpielen(1)

input.onButtonPressed(Button.A, function () {
    JQ6500.titelSpielen(2)
})

input.onButtonPressed(Button.B, function () {
    JQ6500.pausieren()
})
```

## GitHub-URL für den Import

MakeCode benötigt für **URL importieren** ein online erreichbares GitHub-Repository. Diese ZIP-Datei ist noch kein öffentlich gehostetes Repository. Lade den entpackten Ordner in ein neues GitHub-Repository hoch und importiere anschließend:

`https://github.com/DEIN-BENUTZERNAME/JQ6500-MakeCode`

## Protokollhinweis

Die Erweiterung sendet die JQ6500-Kommandos als rohe Bytes (nicht als ASCII):
- Titel per Index: `0x03`
- Lautstärke: `0x06` (0–30)
- Pause: `0x0E`
- Wiedergabe/Fortsetzen: `0x0D`

Die serielle Paketstruktur ist `7E Länge Befehl [Parameter] EF`.
