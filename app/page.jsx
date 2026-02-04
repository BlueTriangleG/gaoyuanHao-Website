import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export const metadata = {
  title: "Introduction",
};

export default function HomePage() {
  return (
    <div id="wrapper" className="fade-in">
      <div id="intro">
        <h1>
          Hi, I am<br />
          Gaoyuan Hao
        </h1>
        <i>All time is no time when it is past, enjoy the moment.</i>
        <h3>
          This is my personal page, where you can get to know who I am as a
          person and browse through work and experiences that I'm proud of!
        </h3>
        <h1></h1>
        <h1></h1>
        <ol>
          Contact with me:
          <br />
          <a href="https://linkedin.com/in/gaoyuanhao666">Linkedin</a>&nbsp;
          <a href="https://github.com/BlueTriangleG">GitHub</a>
          <br />
          &nbsp; Email: hgy1395204433@outlook.com &nbsp; Mobile phone: 0458418105
        </ol>
        <ul className="actions">
          <li>
            <a href="#header" className="button icon solid solo fa-arrow-down scrolly">
              Continue
            </a>
          </li>
        </ul>
      </div>

      <header id="header">
        <Link href="/" className="logo">
          Introduction
        </Link>
      </header>

      <Nav activeKey="intro" />

      <div id="main">
        <article className="post featured">
          <p>
            <a className="image left">
              <img src="/images/photos/me.jpg" alt="" />
            </a>
            Hi, my name is <b>GaoyuanHao</b>. I'm currently studying
            <b> Software Engineering</b> at the University of Melbourne. I love
            computer technology, and creating a software system from scratch and
            automating some of the boring and dull things that people would
            otherwise have to do is very interesting to me. At the same time I
            am very interested in <b>XR, AR </b> technology. I can't get enough
            of seamlessly integrating information technology into the real world
            and manipulating these virtual creations with the most natural
            operating logic. It's like magic coming to life. In regular software
            development,
            <b> my career goal is to become a full-stack software engineer.</b>
            Proficient in a variety of software development skills, covering
            front-end to back-end, programming to project management and more.
            If you'd like to learn more about my skills in software development,
            the <b>Hire me page</b> has a comprehensive overview!
            <br />
            <br />
            I like to fantasise. I fear the passage of time because I have no
            control over them and it will never go back. That's the reason why I
            love photography, because it allows me to record every second of my
            life and to save them for the future. I can remember what I done,
            what i was thinking, what i was feeling at that time. To me, that is
            another realise of time travel.
            <a className="image main">
              <sub>A shot I took on the Gold Coast in 2023, I really like the stars.</sub>
              <img src="/images/photos/meGalaxy.jpg" alt="" />
            </a>
            I really like looking at stars, It is the most intuitive way for us,
            with our meagre powers, to peer into this vast universe that is
            literally almost infinite in size. Whenever I look at them, I can't
            help but wonder if the significance of my tiny existence might be
            relevant to it.
            <a className="image main">
              <sub>My shot of the galaxy.</sub>
              <img src="/images/photos/galaxy.jpg" alt="" />
            </a>
            The question is often asked, what is your goal in life? For me,
            maybe the goal is to know the meaning or purpose of the universe or
            something like that. It may sound very unrealistic, and may even be
            an insoluble problem in itself, but it's always a good idea to work
            towards it. In the short term, how about trying to land on the moon?
          </p>

          <p>
            In the meantime I have a few other hobbies, I love to play guitar
            and painting.I've been learning to draw since I was a kid, as I've
            always loved Japanese anime. You can visit my
            <a href="https://www.pixiv.net/users/50988413"> Pixiv</a> account to
            access my work. Most of my drawings are about those animated
            characters that I love, and it's just a great feeling to have your
            favourite character perform on a stage that you've created. At the
            beginning of 2023, after trying to draw with Ai, I decided to
            combine my own previously learnt drawing knowledge and my own skills
            as a programmer to create new works, instead of spending too much
            time practicing drawing on my own. The results were quite awesome.
          </p>

          <a className="image left">
            <sub>This is an anime character I drew.</sub>
            <img src="/images/draws/draw.jpg" alt="" />
          </a>
          <a className="image right">
            <sub>This is an anime character I created based on AI.</sub>
            <img src="/images/draws/AI.jpg" alt="" />
          </a>
        </article>
      </div>

      <Footer />

      <div id="copyright">
        <ul>
          <li>&copy; Untitled</li>
          <li>
            Design: <a href="https://html5up.net">HTML5 UP</a>
          </li>
        </ul>
      </div>
    </div>
  );
}
