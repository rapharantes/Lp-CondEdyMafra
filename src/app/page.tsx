import Image from "next/image";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Gallery, { type GalleryImage } from "./components/Gallery";
import Navigation from "./components/Navigation";
import ProjectVideo from "./components/ProjectVideo";
import VisitForm from "./components/VisitForm";
import { siteDescription, siteName, siteTitle, siteUrl } from "./site";

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "5531996203838";
const bookUrl = "/book-edy-mafra.pdf";

const amenities = [
  {
    title: "Academia",
    copy: "Iluminação natural e vista para o verde para começar o dia em movimento.",
    src: "/images/academia.webp",
    alt: "Perspectiva da academia com fachada de vidro e gramado à frente",
  },
  {
    title: "Quadra de areia",
    copy: "Um espaço para partidas de beach tennis e futevôlei entre amigos.",
    src: "/images/beach-tennis.webp",
    alt: "Perspectiva da quadra de areia cercada por vegetação",
  },
  {
    title: "Lazer ao ar livre",
    copy: "Playground, pomar, áreas verdes e espaços de convivência para todas as idades.",
    src: "/images/playground.webp",
    alt: "Perspectiva do playground na área verde do condomínio",
  },
];

const gallery: GalleryImage[] = [
  { src: "/images/hero-portaria.webp", alt: "Perspectiva frontal da entrada com a marca Edy Mafra", caption: "Portaria" },
  { src: "/images/academia.webp", alt: "Perspectiva da academia com fachada envidraçada", caption: "Academia" },
  { src: "/images/beach-tennis.webp", alt: "Perspectiva da quadra de areia e da vegetação ao redor", caption: "Quadra de areia" },
  { src: "/images/playground.webp", alt: "Perspectiva dos brinquedos do playground sobre o gramado", caption: "Playground" },
  { src: "/images/lazer.webp", alt: "Perspectiva do caminho pavimentado que leva à área de lazer", caption: "Área de lazer" },
  { src: "/images/paisagismo.webp", alt: "Perspectiva dos caminhos arborizados junto à área de lazer", caption: "Paisagismo" },
];

const specialTerms = [
  { title: "À vista", description: "10% de desconto" },
  { title: "Em 24 parcelas", description: "11% de entrada + 24 parcelas fixas" },
  { title: "Em 36 parcelas", description: "11% de entrada + 36 parcelas corrigidas somente pelo IPCA" },
];

const distances = [
  { time: "700 m", place: "Comércio local" },
  { time: "10 min", place: "Centro de Lagoa Santa" },
  { time: "10 min", place: "Lagoa Central" },
  { time: "25 min", place: "Aeroporto de Confins" },
];

const mapUrl = "https://www.google.com/maps/search/?api=1&query=-19.59916%2C-43.91452";

const websiteId = new URL("#site", siteUrl).href;
const pageId = new URL("#pagina", siteUrl).href;
const placeId = new URL("#empreendimento", siteUrl).href;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl.href,
      name: siteName,
      inLanguage: "pt-BR",
    },
    {
      "@type": "WebPage",
      "@id": pageId,
      url: siteUrl.href,
      name: siteTitle,
      description: siteDescription,
      inLanguage: "pt-BR",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": placeId },
    },
    {
      "@type": "Place",
      "@id": placeId,
      name: siteName,
      image: new URL("/images/hero-portaria.webp", siteUrl).href,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lagoa Santa",
        addressRegion: "MG",
        addressCountry: "BR",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <Navigation />
      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <picture className="hero-media">
            <source media="(max-width: 720px)" srcSet="/images/hero-portaria-mobile.webp" />
            <img
              src="/images/hero-portaria.webp"
              width="1600"
              height="685"
              alt=""
              fetchPriority="high"
            />
          </picture>
          <div className="shell hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title">
                <span className="eyebrow">{siteName} <span aria-hidden="true">·</span> Lagoa Santa, MG</span>
                Viva o que <em>realmente importa.</em>
              </h1>
              <p>Lotes planos a partir de 500 m² em um condomínio fechado, com lazer, natureza e espaço para sua família.</p>
              <a className="text-link hero-link" href="#empreendimento">
                Conheça o empreendimento <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-form" id="agendar">
              <VisitForm whatsappNumber={whatsappNumber} />
            </div>
          </div>
        </section>

        <section className="section concept" id="empreendimento" aria-labelledby="concept-title">
          <div className="shell split concept-inner">
            <div className="section-copy">
              <p className="eyebrow">O empreendimento</p>
              <h2 id="concept-title">Mais espaço para viver <em>no seu ritmo.</em></h2>
              <p>
                O Edy Mafra é um condomínio fechado de lotes residenciais em Lagoa Santa, Minas Gerais.
                Os lotes planos a partir de 500 m² dão espaço para construir a casa que você imagina.
                A arquitetura contemporânea e o paisagismo integram os ambientes de lazer aos caminhos do condomínio.
              </p>
              <ul className="feature-list">
                <li>Condomínio fechado</li>
                <li>Portaria com controle de acesso</li>
                <li>Caminhos iluminados e áreas verdes</li>
              </ul>
            </div>
            <figure className="concept-image">
              <Image
                src="/images/vista-aerea.webp"
                alt="Foto aérea da área do Condomínio Edy Mafra e do entorno arborizado"
                width={1680}
                height={945}
                sizes="(max-width: 800px) 92vw, 52vw"
              />
            </figure>
          </div>
        </section>


        <section className="section project-video" id="video" aria-labelledby="video-title">
          <div className="shell">
            <h2 id="video-title">Conheça o Edy Mafra <em>em vídeo.</em></h2>
            <ProjectVideo />
          </div>
        </section>

        <section className="section amenities" id="lazer" aria-labelledby="amenities-title">
          <div className="shell">
            <header className="section-heading">
              <p className="eyebrow">Lazer e bem-estar</p>
              <h2 id="amenities-title">Cuidar de você <em>sem sair de casa.</em></h2>
              <p>Movimento, natureza e espaço para estar perto de quem você ama.</p>
            </header>
            <div className="amenity-grid">
              {amenities.map((amenity) => (
                <article className="amenity-card" key={amenity.title}>
                  <div className="amenity-image">
                    <Image
                      src={amenity.src}
                      alt={amenity.alt}
                      fill
                      sizes="(max-width: 700px) 92vw, (max-width: 1000px) 46vw, 30vw"
                    />
                  </div>
                  <div className="amenity-copy">
                    <h3>{amenity.title}</h3>
                    <p>{amenity.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section gallery-section" id="galeria" aria-labelledby="gallery-title">
          <div className="shell">
            <header className="section-heading gallery-heading">
              <div>
                <p className="eyebrow">Galeria</p>
                <h2 id="gallery-title">Por dentro do <em>Edy Mafra.</em></h2>
              </div>
              <a className="button button-outline" href={bookUrl} download>
                Baixar o book digital <span aria-hidden="true">↓</span>
              </a>
            </header>
            <Gallery images={gallery} />
            <p className="image-note">Perspectivas ilustrativas do empreendimento.</p>
          </div>
        </section>

        <section className="section terms" id="condicoes" aria-labelledby="terms-title">
          <div className="shell">
            <header className="section-heading">
              <p className="eyebrow">Condições comerciais</p>
              <h2 id="terms-title">Escolha como <em>dar o primeiro passo.</em></h2>
              <p>Financiamento próprio e opções especiais para comprar seu lote.</p>
            </header>
            <div className="terms-main">
              <div className="terms-price">
                <p className="eyebrow">Lotes a partir de</p>
                <p className="price">R$ 249.000,00</p>
              </div>
              <dl className="terms-numbers">
                <div><dt>Entrada</dt><dd>11%</dd></div>
                <div><dt>Parcelamento</dt><dd>Até 156 parcelas</dd></div>
                <div><dt>Parcelas a partir de</dt><dd>R$ 1.420,58</dd></div>
              </dl>
              <p className="terms-note">Correção de IPCA + 0,5% ao mês, aplicada anualmente.</p>
            </div>
            <div className="terms-grid">
              {specialTerms.map((term) => (
                <article className="terms-card" key={term.title}>
                  <h3>{term.title}</h3>
                  <p>{term.description}</p>
                </article>
              ))}
            </div>
            <div className="launch-offer">
              <div>
                <p className="eyebrow">Condição especial de lançamento</p>
                <p>Primeira parcela somente em março.</p>
              </div>
              <a className="button button-gold" href="#agendar">Consultar condições <span aria-hidden="true">↗</span></a>
            </div>
            <p className="terms-note terms-disclaimer">
              Consulte a equipe de vendas para confirmar a disponibilidade dos lotes e as condições vigentes.
            </p>
          </div>
        </section>

        <section className="section masterplan" id="masterplan" aria-labelledby="plan-title">
          <div className="shell split masterplan-inner">
            <div className="section-copy">
              <p className="eyebrow">Masterplan</p>
              <h2 id="plan-title">Veja onde sua <em>nova casa pode nascer.</em></h2>
              <p>Explore a implantação para conhecer a distribuição dos lotes, os acessos e as áreas de lazer.</p>
              <a className="button button-outline" href="/images/masterplan-ampliado.webp" target="_blank" rel="noreferrer">
                Ampliar o masterplan <span aria-hidden="true">↗</span>
              </a>
            </div>
            <a
              className="masterplan-image"
              href="/images/masterplan-ampliado.webp"
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir a planta ampliada do Condomínio Edy Mafra em nova aba"
            >
              <Image
                src="/images/masterplan.webp"
                alt="Planta de implantação com os lotes numerados do Condomínio Edy Mafra"
                width={1100}
                height={1366}
                sizes="(max-width: 800px) 92vw, 45vw"
              />
            </a>
          </div>
        </section>

        <section className="section location" id="localizacao" aria-labelledby="location-title">
          <div className="shell split location-inner">
            <figure className="location-image">
              <Image
                src="/images/localizacao.webp"
                alt="Vista aérea com a implantação ilustrada do Condomínio Edy Mafra em Lagoa Santa"
                width={1680}
                height={1195}
                sizes="(max-width: 800px) 92vw, 50vw"
              />
            </figure>
            <div className="section-copy">
              <p className="eyebrow">Lagoa Santa, MG</p>
              <h2 id="location-title">Perto de tudo, <em>longe da pressa.</em></h2>
              <dl className="distance-list">
                {distances.map(({ place, time }) => (
                  <div key={place}><dt>{place}</dt><dd>{time}</dd></div>
                ))}
              </dl>
              <a className="button button-outline" href={mapUrl} target="_blank" rel="noreferrer">
                Ver localização aproximada no mapa <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section contact" id="contato" aria-labelledby="contact-title">
          <div className="shell">
            <p className="eyebrow">Conheça de perto</p>
            <h2 id="contact-title">O próximo passo <em>é a sua visita.</em></h2>
            <p>Converse com a equipe de vendas e veja os lotes disponíveis no Edy Mafra.</p>
            <a className="button button-gold" href="#agendar">Agendar uma visita <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-inner">
          <a className="footer-brand" href="#inicio" aria-label="Condomínio Edy Mafra, início da página">
            <Image src="/images/logo-edy-mafra.png" alt="Condomínio Edy Mafra" width={680} height={402} />
          </a>
          <div className="footer-partners" aria-label="Realização e gestão de vendas">
            <div>
              <p className="eyebrow">Realização</p>
              <Image src="/images/logo-via-norte.png" alt="Via Norte Loteamentos" width={344} height={72} />
            </div>
            <div>
              <p className="eyebrow">Gestão de vendas</p>
              <Image src="/images/logo-insight.png" alt="Insight Inteligência Imobiliária" width={274} height={111} />
            </div>
          </div>
          <div className="footer-meta">
            <a className="footer-privacy" href="https://vianorteloteamentos.com.br/politica-de-privacidade/" target="_blank" rel="noreferrer">
              Política de privacidade da realizadora
            </a>
            <a className="footer-credit" href="https://www.tagdigitalbr.com.br/" target="_blank" rel="noopener noreferrer">
              <span>Desenvolvido por TAG Digital</span>
              <Image src="/images/tag-logo.webp" alt="" width={480} height={171} />
            </a>
          </div>
        </div>
      </footer>
      <FloatingWhatsApp number={whatsappNumber} />
    </>
  );
}
