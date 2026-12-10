# Conteúdo a Substituir Antes de Publicar — Alto Rio Imóveis

Confira e atualize os itens abaixo antes da publicação oficial:

## 1. Dados de Contato e Institucionais (`assets/js/config.js` e `src/data/config.ts`)
- `{{NUMERO_WHATSAPP}}`: Número oficial de WhatsApp da equipe (apenas dígitos, com 55 + DDD).
- `{{TELEFONE}}`: Telefone fixo ou comercial exibido no rodapé e na página de contato.
- `{{EMAIL}}`: E-mail oficial de atendimento (ex.: `contato@altorioimoveis.com.br`).
- `{{CRECI}}`: Registro CRECI jurídico da imobiliária.
- `{{ENDERECO}}`: Endereço completo do escritório na Barra da Tijuca.

## 2. Credibilidade, Escassez e Garantia (`assets/js/config.js` e `src/data/config.ts`)
- `{{X}}` (`imoveisNegociados`), `anosMercado`, `vgvNegociado`, `avaliacaoMedia`: Substituir pelos números reais validados pela diretoria.
- `{{MES_ATUAL}}` e `{{VAGAS_RESTANTES}}`: Atualizar manualmente todo início de mês na seção de escassez.
- `{{TEXTO_GARANTIA}}`: Validar juridicamente o texto de compromisso da seção 6.10 antes de publicar.

## 3. Depoimentos (`{{DEPOIMENTO_1}}` a `{{DEPOIMENTO_4}}`)
- Os 4 depoimentos atuais em `config.js` / `config.ts` e marcados com `<!-- SUBSTITUIR POR DEPOIMENTO REAL ANTES DE PUBLICAR -->` no `index.html` são **exemplos de preenchimento**. Substituir por relatos autorizados de clientes reais.

## 4. Equipe Fictícia (`sobre.html` e `src/data/siteContent.ts`)
- Os 3 corretores apresentados (`Henrique Vasconcelos`, `Camila Lacerda`, `Rafael Mendonça`) possuem nomes, cargos, retratos e CRECIs fictícios. Substituir pelos profissionais reais quando desejado.

## 5. Catálogo de Imóveis (`assets/data/imoveis.js` e `src/data/imoveis.ts`)
- Os 12 imóveis (`AR-1024` a `AR-1035`) são exemplos estruturais. Substituir pelos imóveis reais, códigos internos e fotos definitivas em `assets/img/`.

## 6. Fonte Oficial (Ofelia Display) e Logo Vetorizada
- **Tipografia**: A fonte **Ofelia Display** já está declarada em `@font-face` apontando para `assets/fonts/ofelia/` (`OfeliaDisplay-Light.woff2`, `OfeliaDisplay-Regular.woff2`, `OfeliaDisplay-Bold.woff2`). Enquanto os arquivos licenciados da Ofelia não forem copiados para essa pasta, o site utiliza automaticamente a fonte **Jost**, hospedada localmente em `assets/fonts/jost/` (zero dependência externa).
- **Logotipo**: Os SVGs atuais em `assets/logo/` reproduzem fielmente o monograma "A" caligráfico e a assinatura "ALTO RIO / IMÓVEIS". Caso possua o arquivo vetorizado original exportado do manual (`Logo_Principal.svg` / `Logo_Simbolo.svg`), basta substituir mantendo os mesmos nomes de arquivo.
