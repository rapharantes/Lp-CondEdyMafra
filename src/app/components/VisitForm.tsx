"use client";

import { useId, type FormEvent } from "react";

type VisitFormProps = {
  whatsappNumber?: string;
};

export default function VisitForm({ whatsappNumber }: VisitFormProps) {
  const id = useId();
  const headingId = id + "-titulo";
  const noteId = id + "-aviso";
  const destination = (whatsappNumber ?? "").replace(/\D/g, "");
  const canContact = /^55[1-9]\d[2-9]\d{7,8}$/.test(destination);

  function openWhatsApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canContact) return;

    const form = event.currentTarget;
    const name = form.elements.namedItem(id + "-nome") as HTMLInputElement;
    const email = form.elements.namedItem(id + "-email") as HTMLInputElement;
    const phone = form.elements.namedItem(id + "-whatsapp") as HTMLInputElement;
    const phoneDigits = phone.value.replace(/\D/g, "");
    const nationalPhone = phoneDigits.length > 11 && phoneDigits.startsWith("55")
      ? phoneDigits.slice(2)
      : phoneDigits;

    if (!name.value.trim()) {
      name.setCustomValidity("Informe seu nome.");
      name.reportValidity();
      return;
    }

    if (!/^\+?[\d().\s-]+$/.test(phone.value.trim()) || !/^[1-9]\d[2-9]\d{7,8}$/.test(nationalPhone)) {
      phone.setCustomValidity("Informe um número de WhatsApp válido com DDD.");
      phone.reportValidity();
      return;
    }

    const message = [
      "Olá! Vim pelo site do Edy Mafra e gostaria de agendar uma visita.",
      "",
      "Nome: " + name.value.trim(),
      "E-mail: " + email.value.trim(),
      "WhatsApp: +55" + nationalPhone,
    ].join("\n");

    const url = new URL("/" + destination, "https://wa.me");
    url.searchParams.set("text", message);
    window.location.assign(url.href);
  }

  if (!canContact) {
    return (
      <section className="visit-form visit-form-unavailable" aria-labelledby={headingId}>
        <h2 className="visit-form-title" id={headingId}>Conheça em detalhes</h2>
        <p className="visit-form-copy">Veja as imagens, os espaços de lazer e a implantação no book do empreendimento.</p>
        <a className="button button-gold visit-form-action" href="/book-edy-mafra.pdf" download>
          Baixar o book
        </a>
        <p className="visit-form-note">Atendimento pelo WhatsApp indisponível no momento.</p>
      </section>
    );
  }

  return (
    <form
      className="visit-form"
      action={"https://wa.me/" + destination}
      onSubmit={openWhatsApp}
      aria-labelledby={headingId}
      aria-describedby={noteId}
    >
      <h2 className="visit-form-title" id={headingId}>Agende sua visita</h2>
      <p className="visit-form-copy">Preencha seus dados para agendar uma visita com a equipe de vendas.</p>

      <div className="visit-form-field">
        <label htmlFor={id + "-nome"}>Nome</label>
        <input
          id={id + "-nome"}
          autoComplete="name"
          maxLength={120}
          onInput={(event) => event.currentTarget.setCustomValidity("")}
          required
        />
      </div>
      <div className="visit-form-field">
        <label htmlFor={id + "-email"}>E-mail</label>
        <input
          id={id + "-email"}
          type="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </div>
      <div className="visit-form-field">
        <label htmlFor={id + "-whatsapp"}>WhatsApp com DDD</label>
        <input
          id={id + "-whatsapp"}
          type="tel"
          autoComplete="tel"
          maxLength={22}
          onInput={(event) => event.currentTarget.setCustomValidity("")}
          required
        />
      </div>
      <button className="button button-gold visit-form-action" type="submit">
        Continuar no WhatsApp
      </button>
      <p className="visit-form-note" id={noteId}>O WhatsApp abre com uma mensagem pronta para você enviar.</p>
    </form>
  );
}
