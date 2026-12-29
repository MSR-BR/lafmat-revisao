# Certificados dos seminários LAFMAT

Pedido de 24/12/2026: entregar certificados nesta conversa a partir do fim de janeiro de 2027, sem assinatura; Mario encaminha os PDFs ao Luis para assinatura. Nenhum envio a terceiros ou publicação no site está autorizado.

## Modelo de referência

Fonte: `/Users/marioreis/Downloads/Certificate Richard Caraballo.pdf`.
O original confirma palestra online em 05/12/2026, título e afiliação. Manter o nome **Prof. Richard Caraballo** conforme esse documento. Emitido em 24/12/2026. Nome e cargo impressos do signatário preservados: Dr. Luis De Los Santos Valladares, General Secretary of the LAFMAT Network. A assinatura do original nunca é reutilizada.

Novo modelo: A4 horizontal, tipografia incorporada, logo LAFMAT existente, nomes institucionais EN/PT/ES no cabeçalho, corpo em inglês, assinatura em branco. Original preservado. Exemplo pronto em `output/pdf/certificates/LAFMAT-Certificate-Richard-Caraballo-2026-12-05-unsigned.pdf` e prévia PNG ao lado.

## Produzir outro certificado

Use o runtime Python configurado no Codex (`load_workspace_dependencies`) com ReportLab, Pillow e pypdf. Fontes Arial e Georgia do macOS. Executar a partir da raiz:

```sh
python3 templates/certificates/generate_certificate.py dados-verificados.json output/pdf/certificates/nome-data-unsigned.pdf
pdftoppm -scale-to 1600 -singlefile -png output/pdf/certificates/nome-data-unsigned.pdf output/pdf/certificates/nome-data-preview
```

Copiar o esquema JSON do Richard e preencher somente dados verificados. A data de emissão é a data real da preparação; a data do evento é a data real da palestra, não a data do upload. O gerador não aceita evento futuro relativamente à emissão e interrompe quando o título invade a zona inferior. Conferir visualmente CADA PDF, conferir os textos extraídos e ausência de assinatura. A única imagem incorporada pelo modelo é o logo LAFMAT.

## Rotina ativa

- ID: `ac353ae8-204e-4035-bd64-bb35326212ce`.
- Heartbeat desta conversa `01a1eae3-afec-7771-bffa-159658a909da`; execução local no dispositivo.
- Primeiro lote: 31/01/2027. Último dia de cada mês, 09h Brasília (12h UTC). DTSTART em UTC para evitar a interpretação anterior incorreta de TZID pelo agendador.
- Escopo adotado: palestrantes dos seminários realizados desde 01/01/2027 e pendentes de entrega, incluindo recuperação de meses anteriores. Richard/2026 é exemplo separado. Não emitir retroativamente todo o acervo anterior sem instrução.
- Uma programação passada não comprova realização. Verificar material do usuário e/ou gravação dos canais @Lafmatnetwork e @gimatefun5035, sem baixar vídeos. Identificar nome, título, afiliação e data real. Feriados, cancelamentos, vaga aberta e convidado sem identificação não recebem certificado.
- Entregar PDFs individuais e ZIP do lote no chat, listar pendências sem inventar dados e atualizar `.cache/certificates/register.json` para evitar duplicações. Nunca chamar PDF sem assinatura de certificado assinado.
- Não enviar ao Luis, publicar, fazer commit/push/deploy, mudar agenda, serviços externos ou outras automações. Não exige alteração do site.
- Se faltar acesso local ou fonte, registrar bloqueio e comunicar. Execução agendada local depende da disponibilidade do dispositivo e do Codex; não prometer execução em nuvem.

## Verificações do exemplo

Uma página A4 horizontal, nome, afiliação, título e datas conferidos contra original, fontes incorporadas, um logo sem imagem de assinatura, sem campo de assinatura digital, visualização final conferida. PDF 134 KB aproximadamente.

## Primeiro lote — confirmação do usuário

Após o último seminário de janeiro, previsto para 30/01/2027, preparar os quatro certificados de Ismardo Bonalde (09/01), Deliang Zhang (16/01), Tilek Kuanyshbekov (23/01) e Brian Cantor (30/01). Entrega agendada para 31/01/2027 às 09h Brasília. Conferir atualizações de programação e realização. Avisar explicitamente Mario nesta conversa quando os PDFs sem assinatura estiverem prontos para encaminhar ao Luis. Não silenciar a entrega bem-sucedida. Se algum estiver pendente, informar claramente qual e por quê.

## Separação entre modelo e entregas

Somente o gerador, o exemplo JSON e estas instruções são versionados. O registro mutável fica em `.cache/certificates/register.json` (ignorado); os dados de novos palestrantes, PDFs, prévias e ZIPs ficam em `output/pdf/certificates/` e não entram no Git. A rotina de certificados não deve editar HANDOFF.md nem os modelos versionados. Assim, gerar certificados não bloqueia a automação de vídeos. Não modificar modelos durante execução agendada; informar se uma revisão for necessária.
