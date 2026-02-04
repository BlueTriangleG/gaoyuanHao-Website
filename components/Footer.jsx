export default function Footer({ showLinkedin = false }) {
  return (
    <footer id="footer">
      <section className="alt">
        <h3>Address</h3>
        <p>
          <a>907/442 Elizabeth street Melbourne, VIC 3000, Australia</a>
        </p>
      </section>
      <section>
        <h3>Phone</h3>
        <p>
          <a>(+61) 458418105</a>
        </p>
      </section>
      <section>
        <h3>Email</h3>
        <p>
          <a>hgy1395204433@outlook.com</a>
        </p>
      </section>
      {showLinkedin ? (
        <section>
          <h3>Linkedin</h3>
          <p>
            <a href="https://www.linkedin.com/in/gaoyuanhao666/">Link here</a>
          </p>
        </section>
      ) : null}
    </footer>
  );
}
