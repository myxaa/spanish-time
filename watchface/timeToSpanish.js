import { logger } from ".";

// Function to convert time to Spanish text
export function timeToSpanish(hour, minute) {
    const hours = [
        "doce", "una", "dos", "tres", "cuatro", "cinco",
        "seis", "siete", "ocho", "nueve", "diez", "once"
    ];

    const ones = [
        "", "uno", "dos", "tres", "cuatro", "cinco",
        "seis", "siete", "ocho", "nueve", "diez",
        "once", "doce", "trece", "catorce", "quince",
        "dieciséis", "diecisiete", "dieciocho", "diecinueve"
    ];

    const tens = [
        "", "", "veinte", "treinta", "cuarenta", "cincuenta"
    ];

    function minutesToText(min) {
        if (min < 20) {
            return ones[min];
        } else {
            const ten = Math.floor(min / 10);
            const one = min % 10;
            if (one === 0) {
                return tens[ten];
            } else {
                return `${tens[ten]} y ${ones[one]}`;
            }
        }
    }

    // Convert hour to 12-hour format
    let h = hour % 12;
    if (h === 0) h = 12;

    let timeText = "";

    // Special cases for exact hour and quarter hours
    if (minute === 0) {
        timeText = `${hours[h]} en punto`;
    } else if (minute === 15) {
        timeText = `${hours[h]} y cuarto`;
    } else if (minute === 30) {
        timeText = `${hours[h]} y media`;
    } else if (minute === 45) {
        const nextHour = (h % 12) + 1;
        timeText = `${hours[nextHour]} menos cuarto`;
    } else if (minute <= 30) {
        timeText = `${hours[h]} y ${minutesToText(minute)}`;
    } else {
        const nextHour = (h % 12) + 1;
        const minutesTo = 60 - minute;
        timeText = `${hours[nextHour]} menos ${minutesToText(minutesTo)}`;
    }

    return timeText;
}