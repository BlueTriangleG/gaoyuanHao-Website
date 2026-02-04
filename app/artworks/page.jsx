import Link from "next/link";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";

export const metadata = {
  title: "ArtWorks Exhibition",
};

export default function ArtWorksPage() {
  return (
    <div id="wrapper">
      <header id="header">
        <Link href="/" className="logo">
          ArtWorks Exhibition
        </Link>
      </header>

      <Nav activeKey="artworks" />

      <div id="main">
        <section className="post">
          <h2>Introduction</h2>
          <p>
            Some of my favourite bits of my own work will be shown here. I hope
            you guys engjoy it. (All photos on this site were taken by myself)
          </p>
          <a className="image main">
            <img src="/images/photos/1.jpg" alt="" />
          </a>
          <a className="image main">
            <img src="/images/photos/2.jpg" alt="" />
          </a>
          <a className="image left">
            <img src="/images/photos/3.jpg" alt="" />
          </a>
          <a className="image right">
            <img src="/images/photos/5.jpg" alt="" />
          </a>
          <a className="image main">
            <img src="/images/photos/4.jpg" alt="" />
          </a>
          <a className="image main">
            <img src="/images/photos/6.jpg" alt="" />
          </a>
          <a className="image main">
            <img src="/images/photos/7.jpg" alt="" />
          </a>
          <a className="image main">
            <img src="/images/photos/8.jpg" alt="" />
          </a>
          <a className="image main">
            <img src="/images/photos/9.jpg" alt="" />
          </a>
          <a className="image main">
            <img src="/images/photos/10.jpg" alt="" />
          </a>
          <a className="image main">
            <img src="/images/photos/11.jpg" alt="" />
          </a>
          <a className="image main">
            <img src="/images/photos/13.jpg" alt="" />
          </a>
        </section>
      </div>

      <Footer showLinkedin />
    </div>
  );
}
