# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Primário:** tutores de cães e gatos em São Paulo (foco Zona Leste), com animais idosos, em pós-operatório, com dor crônica, alterações de marcha ou mudanças de comportamento (apatia, agressividade, ansiedade). Chegam pelo Instagram (@meuvinculovet) ou por indicação, querendo entender se a Dra. é confiável antes de chamar no WhatsApp.
- **Secundário:** proprietários de equinos de trabalho e reprodução (Vale do Paraíba / Alto Tietê), que buscam fisioterapia e acupuntura para dor, fertilidade e desempenho.
- **Terciário:** tutores de qualquer lugar buscando consultoria online de comportamento.

## Product Purpose
Site institucional da Dra. Fernanda Moreno, médica veterinária integrativa. Funciona como portfólio digital de alta credibilidade e vitrine profissional. Sucesso = o visitante entende a abordagem, confia na profissional e inicia uma conversa no WhatsApp (+55 11 96617-6405).

## Positioning
Integração de avaliação clínica física (palpação, exame ortopédico e neurológico, marcha e postura) com análise comportamental: antes de tratar um comportamento como emocional, ela investiga dor e limitação física — e vice-versa. "Corpo e mente não funcionam de forma isolada." Atende pequenos animais e equinos, em domicílio (volante), em clínica parceira (Fisio Care Pet, Penha) e online (comportamento).

## Operating Context
- Atendimento domiciliar (volante): São Paulo (foco Zona Leste) e Vale do Paraíba / Alto Tietê.
- Clínica parceira: Fisio Care Pet (unidade Penha) — Av. Amador Bueno da Veiga, 4800 - Jardim Popular, São Paulo - SP, 03652-000, dentro do Pet Hotel Dog Life (hotel e creche para cães e gatos). Fonte única no código: app/utils/clinic.ts.
- Telefone: o site exibe só o da Dra. Fernanda (+55 11 96617-6405, WhatsApp). Nenhum outro telefone (nem o da clínica).
- Consultoria online para comportamento.
- Jornada: consulta inicial → pacote de reabilitação ou sessões avulsas.
- Terapias: acupuntura, eletroacupuntura, moxabustão, laserterapia, eletroterapia, campo magnético, infrassom, cinesioterapia, esteira aquática.

## Capabilities and Constraints
- Nuxt 4 (SSG via `nuxt generate`), publicado no GitHub Pages sem domínio próprio (base `/drafernandavet/`).
- Contato acontece só pelo WhatsApp (formulário monta a mensagem e abre `wa.me`). Não há backend.
- Blog com posts estáticos em `app/utils/blogPosts.ts`.
- Rolagem suave via Lenis deve ser mantida.
- Ícones: Iconify via `@nuxt/icon` (preferência Phosphor `ph:`).

## Brand Commitments
- Nome: Dra. Fernanda Moreno — Medicina Veterinária Integrativa. Instagram @meuvinculovet.
- Paleta oficial (04/05/2026): burgundy `#721e12` (primária), rose `#b97462` (acento), fundo `#fffaf9`.
- Tom: 70% clean/minimalista, 30% caloroso/emocional. Ético, empático, científico, sem sensacionalismo.
- CTAs discretos e orgânicos; nada de conversão agressiva.

## Evidence on Hand
- Formação real: Medicina Veterinária (Universidade São Judas Tadeu); pós-graduação em acupuntura (concluída); formação em fisiatria veterinária (Fisio Care Pet Academy, concluída), por isso se apresenta como "médica veterinária fisiatra"; comportamento canino com adestramento positivo (Tudo de Cão); psicofarmacologia veterinária (INSPA Animal); aromaterapia animal (ABRATH); capacitação em dor x comportamento.
- CRMV-SP 76495 (UF presumida pela atuação em SP; confirmar).
- Foto real: `public/images/fernanda-perfil.jpg` (pequena, avatar).
- **Placeholders (decisão do usuário em 01/12/2026: manter como estão por enquanto):** depoimentos de "Mariana Silva", "Ricardo Mendes", "Carla Ferreira", o "Caso de Sucesso" e as fotos do Unsplash. Não são reais; devem ser substituídos quando houver material verdadeiro. Não criar novos depoimentos ou números inventados.

## Product Principles
1. Credibilidade antes de conversão: formação, método e clareza vendem mais que botões.
2. Cães e gatos lideram a home; equinos são a segunda linha de atuação, com espaço próprio.
3. Explicar o "porquê" (dor silenciosa, comportamento como sintoma) em linguagem de tutor, não de jargão.
4. Contato sempre fácil, nunca insistente.

## Accessibility & Inclusion
Público inclui tutores mais velhos: textos legíveis, contraste adequado, alvos de toque generosos e respeito a `prefers-reduced-motion`.
