import Link from "next/link";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Hire me",
};

export default function HireMePage() {
  return (
    <div id="wrapper">
      <header id="header">
        <Link href="/" className="logo">
          Hire me
        </Link>
      </header>

      <Nav activeKey="hireme" />

      <div id="main">
        <section className="post">
          <h2>Summary</h2>
          <p>
            A self-driven and disciplined software enthusiast with 4+ years of
            programming experience, encompassing a broad range of internships
            and projects in areas including full-stack web application
            development, mobile application development, cloud architectures,
            database systems, and machine learning.
          </p>

          <h2>Technical Skills</h2>
          <div className="row">
            <div>
              <ul>
                <li>
                  <b>Programming Languages:</b> Java, JavaScript (TypeScript),
                  Python, C, SQL, HTML, CSS;
                </li>
                <li>
                  <b>Cloud technologies:</b> Docker, Kubernetes, Kafka,
                  OpenStack, AWS, GCP;
                </li>
                <li>
                  <b>Database systems:</b> MySQL, Postgres DB, MongoDB,
                  Elasticsearch, Influx DB;
                </li>
                <li>
                  <b>Team collboration: </b> GitHub, Jira, Confluence, Slack;
                </li>
              </ul>
            </div>
          </div>

          <h2>Work experience</h2>
          <div>
            <h3>Software engineer Internshipe</h3>
            <p>Bin Hui Communication Technology Co .</p>
            <div className="row">
              <div>
                <ul>
                  <li>
                    Reduced building power consumption by 30% with a smart
                    equipment control system;
                  </li>
                  <li>
                    Acquired reliable and stable sensor data by implementing
                    hardware-software integration scripts;
                  </li>
                  <li>
                    Increased connectable device count by 200% through accurate
                    data interface design;
                  </li>
                  <li>
                    Ensured precise and consistent time-series data storage by
                    storing data in Influx DB
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <h2>Projects</h2>
          <div>
            <h3>Next.js Show and Video Arrangement Gallery System (Data Brick)</h3>
            <a href="https://github.com/BlueTriangleG/CloudEnvInsights-KubeFissionDataProcessor">
              GitHub: https://github.com/BlueTriangleG/CloudEnvInsights-KubeFissionDataProcessor
            </a>
            <div className="row">
              <div>
                <ul>
                  <li>
                    Designed a secure and stable high-capacity video storage
                    database using AWS S3;
                  </li>
                  <li>
                    Saved 100% develop costs by deploying LocalStack with Docker
                    as a local AWS service alternative;
                  </li>
                  <li>
                    Created an intuitive dynamic show editing page by designing
                    modular React components;
                  </li>
                  <li>
                    Developed robust API server actions using TypeScript to
                    allow easily organize uploaded videos;
                  </li>
                  <li>
                    Thoroughly analyse requirements and design software features
                    using Figma acted as Product Owner;
                  </li>
                </ul>
              </div>
            </div>

            <h3>Show case</h3>
            <div className="video-container">
              <video controls>
                <source src="/video/Databick Demo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          <div>
            <h3>
              React native daily recommend and plan generate mobile application
              (LazyGo)
            </h3>
            <a href="https://github.com/BlueTriangleG/LazyGo">
              GitHub: https://github.com/BlueTriangleG/LazyGo
            </a>
            <div className="row">
              <div>
                <ul>
                  <li>
                    Build a scalable expo system architecture from scratch with
                    well structure folders and documents;
                  </li>
                  <li>
                    Developed highly customized, innovative recommends generator
                    by using various mobile sensors;
                  </li>
                  <li>
                    Designed a secure, efficient, and intuitive login system by
                    utilizing Clerk as authentication service;
                  </li>
                  <li>
                    Achieved innovative, stable, and well-structured plan
                    generator by designing algorithms with TypeScript and
                    integrating GPT API calls;
                  </li>
                  <li>
                    Created aesthetically pleasing pages by utilizing Tailwind
                    for layout and LottieView for animations;
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3>FaaS Data Analysis Microservices Development.</h3>
            <a href="https://github.com/BlueTriangleG/CloudEnvInsights-KubeFissionDataProcessor">
              GitHub: https://github.com/BlueTriangleG/CloudEnvInsights-KubeFissionDataProcessor
            </a>
            <div className="row">
              <div>
                <ul>
                  <li>
                    Secured system scalability and security by designing a
                    robust cloud architecture on OpenStack;
                  </li>
                  <li>
                    Achieved 99.9% uptime by utilise Kubernetes for robust
                    resilience and efficient orchestration;
                  </li>
                  <li>
                    Achieved high scalability and high data throughput for the
                    microservices by utilizing Kafka;
                  </li>
                  <li>
                    Constructed serverless and event-driven flexible
                    microservices by integrating Fission;
                  </li>
                  <li>
                    Validated data retrieval and index efficiency by utilising
                    Elasticsearch for data storage;
                  </li>
                  <li>
                    Guaranteed interface maintainability and scalability by
                    implementing and designing RESTful APIs;
                  </li>
                  <li>
                    Ensured API robustness, stability, and security by
                    developing unit tests;
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3>Node.js Online Dashboard Development (VisCat)</h3>
            <a href="https://github.com/GinoShun/VISCAT-Project-Web-Application">
              GitHub: https://github.com/GinoShun/VISCAT-Project-Web-Application
            </a>
            <div className="row">
              <div>
                <ul>
                  <li>
                    Ensured system scalability, and cost-effectiveness by
                    designing a cloud architecture on GCP;
                  </li>
                  <li>
                    Built a fast, asynchronous, and event-driven JavaScript
                    environment using Node.js;
                  </li>
                  <li>
                    Improved data interchange robustness and maintainability by
                    well-designed Axios implementation;
                  </li>
                  <li>
                    Designed sleek, intuitive, and visually appealing web pages
                    using React;
                  </li>
                  <li>
                    Optimised server traffic management and DNS resolution by
                    configuring Nginx as a proxy;
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3>Predictive Analytics Development with Machine Learning</h3>
            <div className="row">
              <div>
                <ul>
                  <li>
                    Ranked top 10 in prediction accuracy by conduct
                    hyperparameter tuning on LightGBM with Optuna;
                  </li>
                  <li>
                    Boosted model prediction accuracy by 30% through feature
                    engineering and data preprocessing;
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <div className="image right small">
              <img src="/images/photos/graduate.jpg" alt="" />
            </div>

            <h2>Education</h2>
            <h3>University of Melbourne</h3>
            <p>Bachelor of Science, Major in Computer Science</p>
            <h3>University of Melbourne</h3>
            <p>Master of Software Engineering</p>
          </div>
        </section>
      </div>

      <Footer showLinkedin />
    </div>
  );
}
