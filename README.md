# Odontologia Tavares

Base inicial de site estático para uma clínica odontológica, criada para edição direta no VS Code.

## Como abrir

Use o servidor local, sem instalar dependências:

```bash
npm.cmd run dev
```

Depois acesse `http://localhost:5500`.

Se preferir, rode direto:

```bash
node scripts/dev-server.js
```

## Onde editar

- `src/main.js`: ordem das seções da página.
- `src/modules/Header.js`: logo, botão de agendamento e faixa de diferenciais.
- `src/modules/Hero.js`: chamada principal da página inicial.
- `src/modules/Treatments.js`: lista de tratamentos.
- `src/modules/About.js`: texto da clínica e imagem do consultório.
- `src/modules/Team.js`: profissionais, cargos e fotos.
- `src/modules/Contact.js`: formulário de contato.
- `src/styles/main.css`: cores, espaçamentos, tipografia e responsividade.

## Próximos ajustes

Quando você enviar os nomes, especialidades, WhatsApp, endereço e fotos reais, basta substituir os textos nos módulos correspondentes.
