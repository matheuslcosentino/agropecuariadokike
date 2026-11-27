# Agropecuária do Kike — Landing page

Site estático (HTML + CSS + JS, sem build) da Agropecuária do Kike, pet shop e agropecuária na Armação, em Penha – SC.
Bibliotecas via CDN: GSAP 3.13 + ScrollTrigger e Lenis 1.3.

## Visualizar

Dê dois cliques em `index.html`, ou rode o comando abaixo e acesse `http://localhost:5550`.

```bash
python -m http.server 5550
```

Para ver com animações num PC que está com "efeitos de animação" desligados, use `index.html?animacoes=on`.

## Editar

Os dados ficam em `assets/js/config.js`: contato, endereço, ponto de referência, horários, nota, categorias, entrega, galeria, avaliações e FAQ.
O status "Aberto agora / Fechado" usa os horários e roda no fuso de Brasília.
Cada categoria abre o WhatsApp com uma mensagem pronta sobre aquele tipo de produto.
Ao rolar a página, patinhas aparecem e somem no canto da tela. Elas não aparecem para quem desligou as animações no sistema.

## Fontes (conferidas em 27/11/2026)

- **Instagram @agropecuariadokike:** slogan, logo, fotos, categorias dos destaques, post de entrega ("Seu pet precisa? A gente entrega!"), cartão fidelidade, adoção e o post "Novo horário de verão".
- **Google (texto enviado):** endereço Av. Eugênio Krause, 4201, referência "logo após a curva da Sorveteria Cosme", WhatsApp (47) 99730-3399, descrição, nota 5,0 com 201 avaliações e os trechos de avaliação usados no site.

## Antes de publicar

1. Troque `https://SEU-DOMINIO.com.br` pelo domínio real em `index.html`, `robots.txt` e `sitemap.xml`. No `index.html`, descomente também as linhas `canonical` e `og:url`. Sem um domínio real, o WhatsApp não mostra a imagem de prévia (`assets/img/og-image.jpg`).
2. Os horários vêm do post de horário de **verão** (seg. a sáb. 8h–18h30, dom. 8h–12h, sem fechar para o almoço). Confira com a loja quando mudar para o horário de inverno e ajuste `hours` no `config.js`.
3. Atualize a nota do Google em `rating` de tempos em tempos.

Envie tudo para a hospedagem, exceto `_originais/` e `.claude/`.
