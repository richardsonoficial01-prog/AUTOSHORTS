# AutoShortz Free Studio (Render Free Ready)

Aplicação web leve em **Node.js + Express** com interface **9:16** para gerar roteiros, séries de episódios, prompts visuais, legendas, títulos/descrições e **narração em voz nativa (`pt-BR`) sem limite de uso e sem custo de API**.

## Por que funciona bem no plano Free do Render?
- **Consumo baixo de memória e CPU:** não exige renderização pesada de vídeo MP4 no servidor (que costuma estourar RAM em instâncias gratuitas).
- **Sem limites artificiais de uso:** toda a geração de roteiros/séries e a síntese de voz rodam livremente.
- **Porta dinâmica:** usa `process.env.PORT || 3000`, padrão exigido pelo Render.

## Como subir no Render (Plano Free)
1. Envie esta pasta (`package.json`, `server.js`, `public/index.html`) para um repositório no **GitHub**.
2. No painel do **Render**, clique em **New +** -> **Web Service** e conecte seu repositório.
3. Configure:
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** **Free**
4. Clique em **Create Web Service** e aguarde o deploy concluir.

> **Observação sobre o plano Free do Render:** instâncias gratuitas podem hibernar após períodos sem acesso e levar alguns segundos para "acordar" na primeira requisição.
