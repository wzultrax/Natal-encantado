# Link da loja

O site está publicado em:

```
https://wzultrax.github.io/Natal-encantado/
```

Esse endereço já tem nome de loja. Para isso, renomeie o repositório no GitHub
de `wzultrax` para `Natal-encantado` (Settings → General → Repository name).
O GitHub mantém redirecionamento do endereço antigo.

Para um link ainda mais profissional (domínio próprio), o plano abaixo deixa
tudo pronto.

## Domínio recomendado

```
https://natalencantadostore.com.br
```

- `natalencantado.com.br` já pertence a terceiros.
- `natalencantadostore.com.br` está sem registro (consulta feita em dez/2026).
- Custo no Registro.br: cerca de R$ 40 por ano, precisa de CPF/CNPJ.

Alternativas também livres na consulta: `natalencantadooficial.com.br` e
`natalencantados.com.br`.

## 1. Registrar o domínio

1. Acesse https://registro.br.
2. Busque `natalencantadostore.com.br` e finalize a compra com CPF/CNPJ.
3. Anote o domínio como seu por 1 ano (renovação anual).

## 2. Apontar o DNS

No painel do Registro.br (ou Cloudflare), para o domínio raiz:

```
A     @     185.199.108.153
A     @     185.199.109.153
A     @     185.199.110.153
A     @     185.199.111.153
CNAME www   wzultrax.github.io
```

## 3. Ativar no GitHub

1. Copie `CNAME.example` para `CNAME` (sem extensão) com o domínio escolhido.
2. Envie o `CNAME` junto com os arquivos do site.
3. Em Settings → Pages → Custom domain, informe `natalencantadostore.com.br` e salve.
4. Espere o DNS propagar e marque **Enforce HTTPS**.

O certificado SSL é emitido pelo GitHub automaticamente.

## 4. Depois que o domínio estiver no ar

Atualize as URLs absolutas no `index.html` (Open Graph, Twitter e JSON-LD) e no
`sitemap.xml` para o domínio novo. Elas estão com o endereço antigo do
GitHub Pages para o link compartilhado já ter prévia decente.

## Atalho grátis (escolhido)

Renomeie o repositório de `wzultrax` para `Natal-encantado` no GitHub. O link
fica:

```
https://wzultrax.github.io/Natal-encantado/
```

As URLs do projeto já foram atualizadas para esse endereço. Depois do rename,
confira em Settings → Pages se o site continua publicado na branch `main`.
