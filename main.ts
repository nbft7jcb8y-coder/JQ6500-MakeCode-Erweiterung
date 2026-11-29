/**
 * JQ6500 Sound-Erweiterung für BBC micro:bit V2
 * UART: 9600 Baud, 8N1
 */
//% weight=100 color=#2676A8 icon="\uf028" block="JQ6500 Sound"
namespace JQ6500 {
    let initialisiert = false

    function sendeBefehl(befehl: number, parameter1?: number, parameter2?: number) {
        let anzahlParameter = 0
        if (parameter1 !== undefined) anzahlParameter = 1
        if (parameter2 !== undefined) anzahlParameter = 2

        // Paket: 7E, Länge, Befehl, optionale Parameter, EF
        let paket = pins.createBuffer(anzahlParameter + 4)
        paket[0] = 0x7E
        paket[1] = anzahlParameter + 2
        paket[2] = befehl
        if (anzahlParameter >= 1) paket[3] = parameter1
        if (anzahlParameter >= 2) paket[4] = parameter2
        paket[anzahlParameter + 3] = 0xEF
        serial.writeBuffer(paket)
    }

    /**
     * Initialisiert die serielle Verbindung zum JQ6500.
     */
    //% block="JQ6500 initialisieren"
    //% weight=100
    //% blockId=jq6500_initialisieren
    export function initialisieren(): void {
        serial.redirect(SerialPin.P1, SerialPin.P2, BaudRate.BaudRate9600)
        initialisiert = true
    }

    /**
     * Spielt eine Datei anhand ihrer Indexnummer im Speicher ab.
     * Die Nummer entspricht der Reihenfolge im FAT-/Upload-Verzeichnis.
     * @param nummer Dateinummer (1 bis 65535)
     */
    //% block="JQ6500 spiele Titel Nummer %nummer"
    //% nummer.min=1 nummer.max=65535 nummer.defl=1
    //% weight=90
    //% blockId=jq6500_titel_spielen
    export function titelSpielen(nummer: number): void {
        if (!initialisiert) initialisieren()
        if (nummer < 1) nummer = 1
        if (nummer > 65535) nummer = 65535
        sendeBefehl(0x03, (nummer >> 8) & 0xFF, nummer & 0xFF)
    }

    /**
     * Stellt die Lautstärke ein (0 bis 30).
     * @param wert Lautstärke (0 = leise, 30 = laut)
     */
    //% block="JQ6500 Lautstärke auf %wert setzen"
    //% wert.min=0 wert.max=30 wert.defl=20
    //% weight=80
    //% blockId=jq6500_lautstaerke
    export function lautstaerkeSetzen(wert: number): void {
        if (!initialisiert) initialisieren()
        if (wert < 0) wert = 0
        if (wert > 30) wert = 30
        sendeBefehl(0x06, wert)
    }

    /**
     * Pausiert die Wiedergabe.
     */
    //% block="JQ6500 Wiedergabe pausieren"
    //% weight=70
    //% blockId=jq6500_pausieren
    export function pausieren(): void {
        if (!initialisiert) initialisieren()
        sendeBefehl(0x0E)
    }

    /**
     * Setzt die Wiedergabe fort.
     */
    //% block="JQ6500 Wiedergabe fortsetzen"
    //% weight=60
    //% blockId=jq6500_fortsetzen
    export function fortsetzen(): void {
        if (!initialisiert) initialisieren()
        sendeBefehl(0x0D)
    }

    /**
     * Stoppt die Wiedergabe, indem der Pause-Befehl gesendet wird.
     * Hinweis: Beim JQ6500 ist dieser Befehl je nach Firmware Pause/Stop.
     */
    //% block="JQ6500 Wiedergabe stoppen"
    //% weight=50
    //% blockId=jq6500_stoppen
    export function stoppen(): void {
        if (!initialisiert) initialisieren()
        sendeBefehl(0x0E)
    }
}
