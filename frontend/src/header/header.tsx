import './header.css';

export default function Header() {
    return (
        <nav className="nav-container">
            <ul>
            <li><a href="/">main</a></li>
            <li><a href="/corparates">corparates</a></li>
            <li>
                <details>
                    <summary>menu</summary>
                    <ul>
                    <li><a href="/menu/starters">starters</a></li>
                    <li><a href="/menu/main_dish">main dish</a></li>
                    <li><a href="/menu/desets">desrts</a></li>
                    <li><a href="/menu/drinks">drinks</a></li>
                    </ul>
                </details>
                </li>
            </ul>
        </nav>
    )
}
