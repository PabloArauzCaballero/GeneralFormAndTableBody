export default function NavItem({ label, href, active = false }) {
    return (
        <li className="nav-item">
            <a
                href={href}
                className={`nav-link ui-nav-link ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
            >
                {label}
            </a>
        </li>
    );
}