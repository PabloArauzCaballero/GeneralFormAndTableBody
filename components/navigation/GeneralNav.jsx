import NavItem from "./NavItem";
import linkLogo from "../../../assets/CPA logo oficial.png"

export default function GeneralNav({ 
    linkMap = [], 
    pageName = "Sin configurar"}
) {
    
    return (
     <nav className="navbar navbar-expand-lg fixed-top shadow-sm ui-navbar">
        <div className="container">
            <a className="navbar-brand ui-navbar-brand" href="/">
                <img
                    src={linkLogo}
                    alt="Logo empresarial"
                    className="ui-navbar-logo"
                />

                <div className="ui-navbar-brand-text">
                    <span className="ui-navbar-brand-label">Módulo</span>
                    <h1 className="ui-navbar-brand-title">
                        {pageName}
                    </h1>
                </div>
            </a> 

            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#generalNavbar"
                aria-controls="generalNavbar"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >                    
                <span className="navbar-toggler-icon"></span>
            </button>

            <div 
                className="collapse navbar-collapse ui-navbar-collapse"
                id="generalNavbar"
            >
                <ul className="navbar-nav ms-auto mb-2 mb-lg-0 ui-navbar-nav">
                        {linkMap.map((item, index) => (
                            <NavItem
                                key={item.href ?? index}
                                {...item}
                            />
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
}