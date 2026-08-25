/**
 * Calcula la edad exacta de una persona a partir de su fecha de nacimiento.
 * @param birthDateString - Fecha de nacimiento en formato "YYYY-MM-DD"
 * @returns La edad en años (number)
 */
function calculateAge(birthDateString: string): number {
    const birthDate: Date = new Date(birthDateString);
    const today: Date = new Date();

    let age: number = today.getFullYear() - birthDate.getFullYear();
    const monthDifference: number = today.getMonth() - birthDate.getMonth();

    // Si el mes actual es menor al de nacimiento, o si es el mismo mes pero el día actual es anterior,
    // significa que aún no ha cumplido años este año.
    if (
        monthDifference < 0 || 
        (monthDifference === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    return age;
}

// --- Pruebas de la aplicación ---
const sampleBirthDates: string[] = [
    "1995-05-12",
    "2000-11-25",
    "1988-08-24"
];

console.log("=== CALCULADORA DE EDAD CON TYPESCRIPT ===");
sampleBirthDates.forEach((dateStr: string) => {
    const userAge: number = calculateAge(dateStr);
    console.log(`Nacimiento: ${dateStr} => Edad calculada: ${userAge} años`);
});