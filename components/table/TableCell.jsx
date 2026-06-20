export default function TableCell({ val, fieldName }) {
    const isStatusField = String(fieldName).toLowerCase() === "estado";

    if (isStatusField) {
        const normalized = String(val ?? "").toLowerCase();
        const badgeClass =
            normalized === "activo"
                ? "ui-badge ui-badge-success"
                : "ui-badge ui-badge-neutral";

        return (
            <td className="align-middle">
                <span className={badgeClass}>{val ?? "-"}</span>
            </td>
        );
    }

    return <td className="align-middle">{val ?? "-"}</td>;
}