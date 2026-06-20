export default function downloadCSV(data, fileName = "datos.csv") {
    if (!data) {
        throw new Error("No se proporcionaron datos");
    }

    const rows = Array.isArray(data) ? data : [data];

    if (rows.length === 0) {
        throw new Error("El arreglo de datos está vacío");
    }

    const headers = [...new Set(rows.flatMap(row => Object.keys(row)))];

    const escapeCSVValue = (value) => {
        if (value === null || value === undefined) {
            return "";
        }

        const stringValue = String(value);

        // Escapar comillas dobles
        const escaped = stringValue.replace(/"/g, '""');

        // Encerrar entre comillas si tiene comas, saltos de línea o comillas
        if (/[",\n]/.test(escaped)) {
            return `"${escaped}"`;
        }

        return escaped;
    };

    const csvContent = [
        headers.join(","),
        ...rows.map(row =>
            headers.map(header => escapeCSVValue(row[header])).join(",")
        )
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}