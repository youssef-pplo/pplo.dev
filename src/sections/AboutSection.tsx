import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="content-section">
      <div className="bento-card profile-section">
        <img
          src="/assets/img/webp/pplo.webp"
          alt="Youssef Elsaid"
          className="profile-pic"
          width="120"
          height="120"
          loading="lazy"
          decoding="async"
        />
        <div>
          <h2>About Me</h2>
          <p className="about-text">
            I'm Youssef Elsaid, a passionate software engineer and AI architect from Alexandria, Egypt.
            My journey in technology began at age 8, and over the past decade, I've mastered over 30 programming
            languages including Python, JavaScript, C++, and more.
          </p>
          <p className="about-text">
            I specialize in building intelligent systems that solve real-world problems. From developing AI-powered
            educational platforms to creating scalable web applications, I combine cutting-edge technology with
            practical solutions. My expertise spans artificial intelligence, machine learning, full-stack development,
            and cloud architecture.
          </p>
          <p className="about-text">
            When I'm not coding, you'll find me diving into psychoanalysis, playing chess, or supporting Real Madrid.
            I'm currently studying at MUST (Misr University for Science and Technology) with a focus on AI and aspiring to contribute to groundbreaking
            innovations in the field of artificial intelligence.
            {" "}Biggest Hater of Amr Diab.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
