# Guia Rápido — Site Alto Rio Imóveis

Este pacote contém todo o site da **Alto Rio Imóveis** pronto para uso imediato, sem necessidade de instalar programas ou depender de servidores externos.

---

## 1. Como abrir o site no seu computador
1. Extraia o arquivo `alto-rio-imoveis.zip` em qualquer pasta (por exemplo, na Área de Trabalho ou em Documentos).
2. Abra a pasta `alto-rio-imoveis`.
3. Dê **dois cliques no arquivo `index.html`**.
4. O site abrirá no navegador (Chrome, Edge, Safari ou Firefox) com todas as páginas, filtros, fotos e botões funcionando localmente.

---

## 2. Onde trocar WhatsApp, endereço, CRECI e textos
1. Abra o arquivo `assets/js/config.js` em qualquer editor de texto (Bloco de Notas, TextEdit ou VS Code).
2. Altere os campos indicados:
   - `numeroWhatsapp` (coloque `55` + DDD + número, sem espaços ou traços);
   - `whatsappExibicao`, `telefoneExibicao`, `email`, `creci` e `endereco`;
   - `mesAtual` e `vagasRestantes` (para atualizar a agenda do mês);
   - `depoimentos` (substitua pelos relatos reais dos clientes).
3. Salve o arquivo e recarregue a página no navegador.

---

## 3. Como adicionar ou editar um imóvel e suas fotos
1. Coloque as 3 fotos novas do imóvel dentro de `assets/img/` seguindo o padrão de largura `-480.webp`, `-960.webp` e `-1600.webp` (você pode gerar esses 3 tamanhos automaticamente usando o script opcional `scripts/otimizar-imagens.js` se tiver Node.js instalado, ou salvar 3 cópias com esses sufixos).
2. Abra `assets/data/imoveis.js`.
3. Copie um dos blocos entre `{ ... },` na lista `window.IMOVEIS`, cole ao final e edite código (`AR-1036`), título, condomínio, área, quartos, suítes, vagas, valor e os nomes das 3 fotos.
4. Salve o arquivo. O imóvel aparecerá automaticamente nas buscas, filtros e páginas de detalhes.

---

## 4. Onde colocar os arquivos da fonte Ofelia Display
1. Quando adquirir a licença da fonte **Ofelia Display**, converta ou obtenha os arquivos `.woff2`.
2. Copie os arquivos para `assets/fonts/ofelia/` com os nomes:
   - `OfeliaDisplay-Light.woff2`
   - `OfeliaDisplay-Regular.woff2`
   - `OfeliaDisplay-Bold.woff2`
3. O site reconhecerá automaticamente a fonte oficial sem precisar alterar o CSS.

---

## 5. Como publicar na internet
Você tem duas formas simples:
- **Opção A — Netlify Drop (grátis e imediato):** acesse `app.netlify.com/drop` no navegador e arraste a pasta `alto-rio-imoveis` inteira para a janela. Em segundos o site entra no ar com HTTPS.
- **Opção B — Hospedagem tradicional (cPanel / FTP):** envie todo o conteúdo de dentro da pasta `alto-rio-imoveis/` para a pasta `public_html` do seu domínio.
- Antes de publicar no domínio definitivo, revise o `sitemap.xml` e a lista em `CONTEUDO-A-SUBSTITUIR.md`.
