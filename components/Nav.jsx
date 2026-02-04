import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "Introduction", key: "intro" },
  { href: "/hireme", label: "Hire me", key: "hireme" },
  { href: "/artworks", label: "Artwork Exhibition", key: "artworks" },
];

export default function Nav({ activeKey }) {
  return (
    <nav id="nav">
      <ul className="links">
        {NAV_ITEMS.map((item) => (
          <li key={item.key} className={activeKey === item.key ? "active" : ""}>
            <Link href={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul>
      <ul className="icons">
        <li>
          <a
            href="https://github.com/BlueTriangleG"
            className="icon brands fa-github"
          >
            <span className="label">GitHub</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
