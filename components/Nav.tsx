import Link from "next/link";
export default function Nav(){return <header className="nav"><div className="shell nav-inner"><Link className="brand" href="/">Paula Freire</Link><nav className="links"><Link href="/#work">Work</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav></div></header>}
