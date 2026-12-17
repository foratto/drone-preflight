<div align="center">

<img src="icon-192.png" width="96" alt="Ícone do Pré-voo">

# Pré-voo

**Clima no local, mapa de vento, melhores horários e checklist para voar de drone com segurança.**

[![Abrir o app](https://img.shields.io/badge/abrir%20o%20app-foratto.github.io%2Fdrone--preflight-0b3d91?style=for-the-badge)](https://foratto.github.io/drone-preflight)

![PWA](https://img.shields.io/badge/PWA-instal%C3%A1vel-16a34a)
![Sem cadastro](https://img.shields.io/badge/sem%20cadastro-dados%20no%20aparelho-475569)
![Sem build](https://img.shields.io/badge/sem%20build-HTML%20%2B%20JS%20puro-d97706)

</div>

---

O Pré-voo responde em um segundo a pergunta que todo piloto faz antes de sair de casa: **dá para voar agora?** Ele lê a previsão do tempo no ponto onde você está, compara com os limites do **seu** drone e mostra um veredito claro, as melhores janelas das próximas 48 horas, um mapa com o vento da região e um checklist para não esquecer nada.

<p align="center">
  <img src="docs/clima.png" width="23%" alt="Tela de clima com veredito">
  <img src="docs/janelas.png" width="23%" alt="Melhores horários e gráfico de vento 48 h">
  <img src="docs/checklist.png" width="23%" alt="Checklist de voo">
  <img src="docs/caderneta.png" width="23%" alt="Caderneta de voos">
</p>
<p align="center"><sub>Capturas com dados de exemplo.</sub></p>

<p align="center">
  <img src="docs/mapa.jpg" width="31%" alt="Mapa com correntes de vento sobre satélite, sol e aeródromos">
  <img src="docs/camadas.jpg" width="31%" alt="Painel Camadas do mapa">
</p>
<p align="center"><sub>Mapa de vento na Ilha de Santa Catarina (Florianópolis), com previsão e imagens de satélite reais.</sub></p>

## Funcionalidades

| Recurso | O que faz |
|---|---|
| 🎓 **Tutorial guiado** | Passeio de 11 passos no primeiro acesso: destaca cada parte das telas (veredito, altura, horários, mapa, camadas, rota, checklist, caderneta e ajustes) com explicação curta. Avance pelos botões, deslizando o card ou pelas setas do teclado. Dá para rever em Ajustes → Ajuda. |
| 🟢 **Veredito na hora** | *Bom para voar*, *Voe com cautela* ou *Não voe agora*, com os motivos (vento, chuva, temperatura, visibilidade, noite, atividade geomagnética). |
| 🧭 **Bússola de verdade** | Toque em *Ativar bússola* na aba Clima: a rosa dos ventos gira com o celular e o app diz de onde o vento vem em relação a você (de frente, pela direita, pelas costas…). As bússolas da hora dourada também giram, e no Mapa um cone mostra para onde você aponta em relação às camadas. O norte magnético é corrigido para o geográfico com o World Magnetic Model 2025. |
| 🌬️ **Vento na sua altura** | Vento no solo, rajadas e vento na altura em que você vai voar, com a direção em graus na bússola na altura escolhida (para onde sopra e de onde vem) e a direção no solo para comparar (10, 20, 30, 40, 50, 60, 80, 100 ou 120 m), escolhida num controle deslizante direto no Clima e no Mapa, com bússola de direção. |
| 🗺️ **Mapa** | No estilo do Windy: mira no centro com medidor e valor do ponto, números de velocidade espalhados, correntes de vento animadas coloridas pelo limite do drone (azul → verde → amarelo → vermelho → roxo), camadas de rajadas, chuva e nuvens, escolha do modelo de previsão (ICON, GFS, ECMWF, GEM ou automático), faixas de dia e hora com play, fundo normal, topográfico, satélite ou híbrido (satélite com ruas e cidades), opção sem camada, distância e elevação do ponto da mira em relação a você, aviso de bloqueio do sinal pelo relevo com perfil do terreno, rota com waypoints e botão para voltar à sua posição. |
| ☀️ **Sol e hora dourada** | Na aba Clima, as próximas horas douradas com horário, contagem regressiva e a direção do sol (bússola e graus) para o seu local; no gráfico de 48 h, faixas douradas marcam esses períodos. No mapa, a direção do sol (a linha encurta conforme ele sobe) e as linhas do nascer e do pôr. |
| 🌙 **Lua** | Posição da Lua no mapa quando está no céu, fase (nova, crescente, quarto, gibosa, cheia, minguante) com o desenho como se vê do hemisfério sul, porcentagem iluminada, horários de nascer e pôr e datas da próxima cheia e da próxima nova. Também aparece num cartão da aba Clima. |
| 🛬 **Aeródromos e helipontos** | Aeroportos, pistas e helipontos do Brasil (cerca de 7.800, carregam na hora) com a distância até você — referência para conferir no SARPAS/DECEA. |
| ⭐ **Locais favoritos** | Salve pontos de voo no mapa e veja na hora se cada um está bom para voar; abra qualquer um direto na aba Clima. |
| 📈 **Melhores horários (48 h)** | Gráfico de vento por hora com a linha de limite do drone, faixas de noite e as janelas boas destacadas. |
| ✅ **Checklist editável** | Antes de sair, no local, pré-decolagem e pós-voo. Adicione ou remova itens; o progresso fica salvo. |
| 🛠️ **Manutenção** | Na aba Checklist → *Manutenção*: revisões com frequência (a cada voo, mensal, a cada 3 meses…) e status *em dia*, *vence em breve* ou *atrasado*; itens editáveis. Os itens “a cada voo” ficam pendentes quando há voo na caderneta depois da última vez. O número de pendências aparece na aba. |
| 🔋 **Saúde das baterias** | Ciclos de cada bateria (somados ao registrar um voo com as baterias marcadas, com ajuste − / +), vida útil configurável (200 ciclos no Lito X1) e alerta de carga completa a cada 3 meses, como pede a DJI. |
| 🛩️ **Vários drones** | Cadastre quantos drones quiser (seus ou de outras pessoas), com apelido, limites, baterias e manutenção próprios. Troque o drone em uso em Ajustes ou direto no Clima e na Manutenção; a caderneta filtra por drone. |
| 🔋 **Controle de baterias** | Marque as baterias usadas no dia; a quantidade e o tempo por bateria são configuráveis. |
| 📒 **Caderneta de voos** | Registre data, local, baterias, tempo e observações. Totais automáticos e exportação em CSV. |
| ⚙️ **Ajustes** | Meus drones (modelo, apelido e limites), altura de voo, unidade (m/s ou km/h), rigor do alerta de cautela, alerta de voo noturno, atualização automática da previsão (5, 10, 15 ou 30 min), tema (automático, claro, escuro ou sol forte — mais contraste e letra maior para ler ao ar livre), opção de manter o mapa claro no tema escuro e backup. |
| 💾 **Backup completo** | Um único arquivo `.json` com tudo: drones, ajustes, checklist, manutenção e baterias, caderneta e favoritos. Backups antigos continuam sendo aceitos. |
| 📱 **Instalável e offline** | Funciona como app na tela inicial, em pé ou deitado (no modo paisagem o mapa ocupa a tela toda); sem internet mostra os últimos dados salvos e o checklist continua disponível. |

## Drones suportados

Os limites vêm das especificações publicadas pela DJI. A cautela começa, por padrão, em 75% do vento máximo (ajustável).

| Drone | Vento máximo | Temperatura |
|---|---:|---:|
| DJI Lito X1 | 10,7 m/s | −10 a 40 °C |
| DJI Neo | 8 m/s | −10 a 40 °C |
| DJI Neo 2 | 10,7 m/s | −10 a 40 °C |
| DJI Flip | 10,7 m/s | −10 a 40 °C |
| DJI Mini 3 / Mini 3 Pro | 10,7 m/s | −10 a 40 °C |
| DJI Mini 4 Pro | 10,7 m/s | −10 a 40 °C |
| DJI Mini 5 Pro | 12 m/s | −10 a 40 °C |
| DJI Avata 2 | 10,7 m/s | −10 a 40 °C |
| DJI Air 3 / Air 3S | 12 m/s | −10 a 40 °C |
| **Personalizado** | você define | você define |

Seu drone não está na lista? Escolha **Personalizado** e informe os limites, ou abra uma *issue*.

## Como instalar

Abra **[foratto.github.io/drone-preflight](https://foratto.github.io/drone-preflight)** no celular e permita o acesso à localização. No primeiro acesso o app pede o modelo do seu drone e, em seguida, abre um tutorial guiado pelas telas (dá para rever em **Ajustes → Ajuda**).

- **iPhone (Safari):** Compartilhar → *Adicionar à Tela de Início*.
- **Android (Chrome):** menu ⋮ → *Instalar app* (ou o botão *Instalar app* em Ajustes).

As atualizações chegam sozinhas: feche o app e abra de novo com internet.

## Manutenção

Na aba **Checklist**, toque em **Manutenção**. As revisões padrão seguem o manual do DJI Lito X1:

| Revisão | Frequência |
|---|---|
| Limpar lente e sensores de visão/LiDAR (pano macio, sem álcool) | a cada voo |
| Tirar areia e poeira do gimbal, motores e carcaça | a cada voo |
| Inspecionar hélices, girar motores, limpar contatos das baterias, conferir atualizações | mensal |
| Carga completa do controle, revisão geral (braços, carcaça, gimbal, cabos) | a cada 3 meses |

Toque em **Feito** ao concluir. Em **Editar itens** dá para remover, criar revisões com outra frequência ou restaurar as padrão. Em **Baterias**, registre cada carga completa; a bateria fica em alerta se passar de 3 meses sem carga completa ou se chegar perto da vida útil. Cada drone cadastrado tem a sua própria manutenção.

## Como o veredito é calculado

| Critério | Cautela | Não voar |
|---|---|---|
| Vento na sua altura ou rajada | acima de 75% do limite* | acima do limite do drone |
| Chuva | probabilidade ≥ 40% | chuva ou garoa acontecendo, ou trovoada |
| Temperatura | abaixo de 5 °C (baterias) | fora da faixa do drone |
| Visibilidade | abaixo de 3 km | abaixo de 1 km |
| Índice Kp | ≥ 5 (GPS pode oscilar) | — |
| Noite | sim (desativável) | — |

<sub>* 60%, 75% ou 90%, conforme o rigor escolhido em Ajustes. A previsão traz vento a 10, 80, 120 e 180 m; acima disso o app usa os níveis de pressão da atmosfera (1000 a 850 hPa), convertendo a altura de cada um para metros acima do seu terreno. Entre um nível e outro o app interpola (o cartão mostra “estimado”). Altura de voo vai de 10 a 500 m; acima de 120 m o app avisa que é preciso autorização (DECEA/ANAC). As rajadas continuam sendo as previstas a 10 m.</sub>

## Como usar o mapa

- **Mira no centro**: arraste o mapa (ou toque num ponto para levá-lo ao centro) e a mira mostra o valor ali, com um medidor colorido pelo limite do seu drone. A caixa no topo traz as coordenadas, o vento do ponto e a estrela para *salvar como favorito*.
- **Distância e elevação**: a caixa do topo mostra a distância e o rumo de você até a mira e quanto o terreno ali está acima ou abaixo de você; uma linha tracejada liga os dois.
- **Sinal (linha de visada)**: o app traça o perfil do relevo entre você e a mira e confere se o sinal do controle (1,5 m do chão) chega ao drone na altura escolhida, contando a curvatura da Terra e a zona de Fresnel em 2,4 GHz. A linha e a caixa ficam verdes (📶 livre), amarelas (⚠ relevo perto da linha, sinal pode oscilar) ou vermelhas (⛔ bloqueado pelo relevo ou drone abaixo do terreno). Abaixo do mapa aparece o gráfico do perfil, com uma pessoinha marcando você, o drone na ponta da linha e o ponto mais crítico. Não considera prédios nem árvores.
- **Rota (botão + Ponto)**: marca o ponto da mira como waypoint numerado. A lista abaixo do mapa mostra cada trecho (distância, rumo, elevação), a volta até você e avisa se, na altura escolhida, o drone ficaria perto demais do terreno ou acima de 120 m do chão, e se o relevo bloqueia o sinal entre você e cada ponto. Arraste os números para ajustar; toque para remover.
- **Centralizar** (botão da setinha, abaixo de Camadas): pega o GPS de novo e volta o mapa para você; fica azul quando você se afastou.
- **Camadas** (canto superior direito): fundo do mapa, altura de voo, cor do mapa (vento, rajadas, chuva, nuvens ou nenhuma), modelo de previsão (Automático, ICON, GFS, ECMWF ou GEM) e o que mostrar (números, animação, sol, lua, aeródromos, favoritos).
- **Dia e hora**: escolha nas faixas abaixo do mapa ou toque em ▶ para animar hora a hora.
- **Bússola** (canto inferior esquerdo): desenha um cone saindo da sua posição na direção em que o celular aponta.
- O mapa abre bem perto de você (nível de bairro, cerca de 1,5 km de largura no celular), na escala de um voo; o botão de GPS também volta para esse zoom.
- A grade de previsão acompanha o zoom e o arraste; aeródromos aparecem a partir do nível de região e helipontos só bem de perto (nível de bairro), para não poluir o mapa.

## Privacidade

- Não há cadastro, conta ou servidor próprio.
- A localização é usada só para consultar a previsão e o nome da cidade. Os serviços de mapa e previsão recebem as coordenadas da área exibida.
- Drones, ajustes, checklist, manutenção, baterias, caderneta e locais favoritos ficam salvos **apenas no seu aparelho** (localStorage). Use o backup para levar para outro celular.

## Fontes de dados

- [Open-Meteo](https://open-meteo.com/): previsão do tempo e busca de cidades.
- [NOAA SWPC](https://www.swpc.noaa.gov/): índice planetário Kp.
- [BigDataCloud](https://www.bigdatacloud.com/): nome do local a partir das coordenadas.
- Declinação magnética da bússola: World Magnetic Model 2025 (NOAA/BGS), com código adaptado do pacote [geomagnetism](https://github.com/naturalatlas/geomagnetism) (Apache-2.0), em `wmm.js`.
- Aeródromos e helipontos do Brasil: [OurAirports](https://ourairports.com/data/) (domínio público), embutidos no app em `aerodromos-br.json`; fora do Brasil, [OpenStreetMap](https://www.openstreetmap.org/copyright) via [Overpass API](https://overpass-api.de).
- Elevação do terreno e perfil do sinal: [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (formato Terrarium, da Mapzen; sem limite de consultas, lido direto no aparelho).
- Mapas: [OpenStreetMap](https://www.openstreetmap.org/copyright), [OpenTopoMap](https://opentopomap.org) e imagens de satélite [Esri World Imagery](https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9), exibidos com [Leaflet](https://leafletjs.com).

## Por dentro

Tudo cabe em um único `index.html` (HTML, CSS e JavaScript puros, sem frameworks e sem etapa de build; o Leaflet é carregado só quando a aba Mapa é aberta), mais o `manifest.webmanifest`, o `sw.js` (service worker) e os ícones.

```
index.html             app completo
aerodromos-br.json     aeródromos e helipontos do Brasil (OurAirports)
wmm.js                 modelo magnético para corrigir a bússola
manifest.webmanifest   nome, cores e ícones do app instalado
sw.js                  cache para uso offline e atualização automática
icon-*.png             ícones
docs/                  capturas de tela deste README (as do mapa são do app publicado)
```

Para rodar localmente (a localização exige `https` ou `localhost`):

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Ao publicar mudanças que precisam chegar a quem já instalou, aumente a versão de `CACHE` em `sw.js` e registre a mudança no histórico de versões abaixo.

## Aviso

O Pré-voo é uma ferramenta de apoio. A decisão de voar é sempre do piloto: confira os alertas do DJI Fly, as áreas restritas no SARPAS/DECEA e as regras da ANAC antes de decolar, e mantenha o drone sempre à vista. Desde 01/07/2026, com a nova ICA 100-40, a solicitação de voo no SARPAS vale também para drones abaixo de 250 g.

## Histórico de versões

| Data | O que mudou |
|---|---|
| 17/12/2026 | Altura de voo até 500 m (10 a 120 m e depois 150, 200, 250, 300, 400 e 500 m). Vento acima de 120 m vem dos níveis de 180 m e de pressão da previsão, no Clima, no mapa e nos favoritos; aviso de autorização acima de 120 m. |
| 09/12/2026 | Tutorial guiado no primeiro acesso, com destaque em cada parte das telas, e botão para rever em Ajustes → Ajuda. |
| 04/12/2026 | Zoom da página bloqueado (pinça e toque duplo) para o app não “escorregar” na mão; o mapa continua com zoom normal. |
| 03/12/2026 | Correção: distância, elevação e aviso de sinal na mira do mapa agora aparecem assim que o relevo carrega, sem precisar rolar a página; a caixa da mira quebra linha em vez de cortar o texto. |
| 03/12/2026 | Tema “Sol forte”: fundo branco, texto preto, contornos marcados e letra maior para ler na rua. |
| 03/12/2026 | Tema claro, escuro ou automático em Ajustes, e opção de não escurecer o mapa no tema escuro. |
| 03/12/2026 | Mapa abre com zoom de bairro, perto de você, em vez da visão regional. |
| 02/12/2026 | Gráfico do sinal mostra uma pessoinha onde você está e o drone na ponta da linha, com rótulos claros: altitude do seu chão em relação ao mar e altura do drone acima de você. |
| 02/12/2026 | Aviso de sinal: perfil do relevo entre você e a mira (e cada ponto da rota) mostra se o terreno bloqueia ou atrapalha o sinal do controle. Elevação agora vem da AWS Terrain Tiles, sem limite de consultas. |
| 02/12/2026 | Mapa consulta bem menos a previsão (reaproveita áreas já buscadas e não busca nada sem camada); elevação volta sozinha após falha e o app avisa quando o limite gratuito da Open-Meteo é atingido. |
| 02/12/2026 | Sem camada, a mira continua no mapa e mostra a distância até você, o rumo e a elevação do terreno. |
| 02/12/2026 | Mapa: satélite híbrido com ruas, opção sem camada, distância e elevação até a mira, rota com waypoints e avisos de altura sobre o terreno. |
| 02/12/2026 | Modo paisagem: no celular deitado as abas vão para a lateral e o mapa ocupa a tela; no tablet o mapa fica mais largo. |
| 02/12/2026 | Atualização automática da previsão (padrão a cada 10 min, configurável em Ajustes) e ao voltar para o app; o topo mostra quando será a próxima. |
| 02/12/2026 | Mapa no estilo Windy: mira com medidor, números no mapa, modelos de previsão, faixas de dia e hora e botão para centralizar no GPS. |
| 02/12/2026 | Bússola também no Mapa: cone mostra para onde o celular aponta em relação às camadas. |
| 01/12/2026 | Bússola do Clima segue a altura de voo escolhida (direção e velocidade a 10–120 m), com a direção no solo para comparar. |
| 01/12/2026 | Bússola do Clima com as 8 direções e nomes por extenso; direção do vento em graus (para onde sopra e de onde vem). |
| 29/11/2026 | Manutenção (revisões e saúde das baterias), cadastro de vários drones e backup completo em um só arquivo. |
| 29/11/2026 | Bússola funcional na aba Clima: gira com o celular, mostra de onde vem o vento em relação a você e corrige o norte magnético. |
| 27/11/2026 | Hora dourada na aba Clima com horário e direção do sol; faixas douradas no gráfico de 48 h. |
| 27/11/2026 | Helipontos só no zoom de bairro e com ícone menor; capturas reais da tela do Mapa no README. |
| 27/11/2026 | Lua no mapa e no Clima: posição, fase, % iluminada, nascer/pôr e próximas cheia e nova. |
| 27/11/2026 | Altura de voo de 10 a 120 m com controle rápido no Clima e no Mapa. |
| 27/11/2026 | Aeródromos do Brasil embutidos (OurAirports), carregam na hora; sol se move suave no play e a linha encurta com a altura. |
| 27/11/2026 | Mapa reorganizado: painel Camadas, animação mais calma e desligável, chuva e nuvens sem animação. |
| 27/11/2026 | Mapa: camadas de chuva e nuvens, sol e hora dourada, aeródromos e helipontos, locais favoritos; item do SARPAS no checklist padrão. |
| 27/11/2026 | Aba Mapa com correntes de vento animadas e fundos normal, topográfico e satélite; grade acompanha zoom e arraste. |
| 27/11/2026 | Ajustes de altura, unidade, rigor da cautela, alerta noturno e backup; primeiro acesso pede o drone. |
| 27/11/2026 | Escolha do drone, previsão de 48 h e melhores janelas, caderneta, checklist editável e app instalável. |
| 26/11/2026 | Primeira versão: veredito, clima no local e checklist do DJI Lito X1. |

Para manter este README em dia: toda mudança no app entra também aqui (funcionalidades, uso e histórico).

---

<div align="center"><sub>Feito por <a href="https://github.com/foratto">Foratto</a> · <a href="https://foratto.com.br">foratto.com.br</a></sub></div>
