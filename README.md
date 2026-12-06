# Condomínio Edy Mafra

Landing page do empreendimento em Lagoa Santa, MG. A sequência das seções e a tipografia seguem a referência do Park Vivar. O logotipo, a paleta, os textos comerciais e as imagens partem do book e dos materiais do Edy Mafra.

## Desenvolvimento

Requer Node.js 20.9 ou superior.

```bash
npm ci
npm run dev
```

Abra http://localhost:3000.

## Contato comercial

A página usa o mesmo WhatsApp comercial do Park Vivar, conforme solicitado. Para alterar o destino, copie `.env.example` para `.env.local` e preencha `NEXT_PUBLIC_WHATSAPP_NUMBER` com o novo número (DDI 55, DDD e telefone, somente dígitos). Reinicie o ambiente de desenvolvimento ou gere um novo build depois de alterar a configuração.

Quando habilitado, o formulário prepara a mensagem com os dados informados e abre a conversa no WhatsApp. O visitante confirma o envio no WhatsApp. Os dados entram na mensagem do WhatsApp após o visitante preencher e acionar o formulário.

Defina `SITE_URL` com a origem HTTPS na publicação para gerar a URL absoluta da imagem de compartilhamento.

## Verificação

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

As imagens otimizadas e o book digital em PDF ficam em `public/`.
