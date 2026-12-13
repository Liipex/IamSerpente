"use client";

import { useState } from "react";

const tools = [
  { number: "01", title: "Mapa astral", text: "Uma leitura do céu no instante do seu nascimento.", tag: "ASTROLOGIA" },
  { number: "02", title: "Sinastria", text: "Compare dois mapas e explore a dinâmica entre duas pessoas.", tag: "RELAÇÕES" },
  { number: "03", title: "Revolução solar", text: "Observe os temas simbólicos do seu novo ciclo anual.", tag: "CICLOS" },
  { number: "04", title: "Trânsitos", text: "Acompanhe os movimentos planetários em relação ao seu mapa.", tag: "PLANETAS" },
  { number: "05", title: "Numerologia", text: "Conheça os números associados à sua data de nascimento.", tag: "NÚMEROS" },
  { number: "06", title: "Arcanos", text: "Calcule seu arcano pessoal e o arcano de cada ano.", tag: "TAROT" },
];

export default function Home() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  const [notice, setNotice] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotice("A interface inicial está pronta. O próximo passo é conectar o serviço de geocodificação e o motor astronômico para gerar cálculos reais.");
  }

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">◉</span> iam<span>SERPENTE</span></a>
        <div className="nav-links">
          <a href="#ferramentas">Ferramentas</a>
          <a href="#sobre">Sobre</a>
          <a href="#mapa" className="nav-cta">Calcular meu mapa <span>↗</span></a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-copy">
          <div className="eyebrow"><span /> ASTROLOGIA · NUMEROLOGIA · TAROT</div>
          <h1>O céu também<br/><em>habita você.</em></h1>
          <p className="hero-lede">Um espaço para investigar seus ciclos, símbolos e movimentos celestes. Conhecimento astrológico com profundidade e curiosidade.</p>
          <a className="primary-button" href="#mapa">Descobrir meu mapa <span>↗</span></a>
          <div className="hero-note">SEM CADASTRO · ACESSO GRATUITO</div>
        </div>
        <div className="sigil-wrap" aria-label="Símbolo circular serpentino">
          <div className="sigil-ring"><div className="sigil-inner">♁</div></div>
          <div className="sigil-caption">CONHEÇA SEUS CICLOS</div>
        </div>
        <div className="hero-bottom"><span>01 / 06</span><span>UM UNIVERSO DE POSSIBILIDADES</span><span>↓</span></div>
      </section>

      <section className="intro" id="sobre">
        <div className="section-kicker">01 — EXPLORE-SE</div>
        <div><h2>O símbolo é uma porta.<br/><em>A interpretação é sua.</em></h2><p>O iamSERPENTE reúne ferramentas de astrologia, numerologia e Tarot para transformar dados de nascimento em mapas e leituras simbólicas. Os cálculos serão apresentados com transparência sobre os métodos utilizados.</p></div>
      </section>

      <section className="tools-section" id="ferramentas">
        <div className="section-heading"><div><div className="section-kicker">02 — FERRAMENTAS</div><h2>Explore suas <em>dimensões.</em></h2></div><p>Escolha por onde começar.<br/>Novos caminhos serão adicionados.</p></div>
        <div className="tool-grid">
          {tools.map((tool) => <article className="tool-card" key={tool.number}>
            <div className="tool-top"><span>{tool.number}</span><span>✳</span></div>
            <div className="tool-tag">{tool.tag}</div>
            <h3>{tool.title}</h3><p>{tool.text}</p>
            <a href="#mapa">Explorar <span>↗</span></a>
          </article>)}
        </div>
      </section>

      <section className="chart-section" id="mapa">
        <div className="chart-copy"><div className="section-kicker">03 — SEU PONTO DE PARTIDA</div><h2>Comece pelo<br/><em>seu nascimento.</em></h2><p>Informe seus dados para preparar seu mapa. O horário e o local ajudam a determinar o Ascendente e a distribuição das casas.</p><div className="privacy-note">✧ Seus dados não precisam de uma conta para começar.</div></div>
        <form className="birth-form" onSubmit={submit}>
          <label>Como podemos chamar você?<input value={name} onChange={e=>setName(e.target.value)} placeholder="Seu nome (opcional)"/></label>
          <div className="form-row">
            <label>Data de nascimento<input type="date" value={date} onChange={e=>setDate(e.target.value)} required/></label>
            <label>Horário<input type="time" value={time} onChange={e=>setTime(e.target.value)} required/></label>
          </div>
          <label>Cidade de nascimento<input value={place} onChange={e=>setPlace(e.target.value)} placeholder="Ex.: Santa Cruz, Rio de Janeiro" required/></label>
          <button className="primary-button form-button" type="submit">Preparar meu mapa <span>↗</span></button>
          {notice && <p className="form-notice" role="status">{notice}</p>}
          <small>Esta versão é uma prévia da interface. Os cálculos astrológicos serão ativados após a integração do motor astronômico.</small>
        </form>
      </section>

      <section className="quote-section"><div className="quote-mark">“</div><p>Conhecer os ciclos não é prever o destino.<br/><em>É ampliar o olhar sobre o caminho.</em></p><span>iamSERPENTE</span></section>

      <footer><a className="brand" href="#"><span className="brand-mark">◉</span> iam<span>SERPENTE</span></a><span>ASTROLOGIA · NUMEROLOGIA · AUTOCONHECIMENTO</span><span>© 2026 iamSERPENTE</span></footer>
    </main>
  );
}
