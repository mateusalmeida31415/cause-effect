# CauseEffect

> Aplicação de lista de contatos com painel de detalhes, desenvolvida com Angular, com foco em componentização, gerenciamento de estado com Signals e comunicação entre componentes.

![Angular](https://img.shields.io/badge/Angular-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

## Sobre o projeto

O CauseEffect é uma aplicação front-end que apresenta uma lista de contatos e permite selecionar uma pessoa para visualizar seus dados em um painel de detalhes. A interface utiliza o padrão mestre-detalhe (master-detail), mantendo a lista de contatos e as informações do contato selecionado em áreas distintas.

O projeto foi desenvolvido como exercício prático de Angular moderno, com o objetivo de aplicar conceitos de componentização, injeção de dependências, gerenciamento de estado reativo e comunicação entre componentes.

Os contatos utilizados nesta versão são dados de demonstração definidos no serviço da aplicação. Não há integração com API ou banco de dados.

## Demonstração

![Interface do CauseEffect](./assets/preview.png)


## Funcionalidades

- Exibição de uma lista com contatos de demonstração.
- Seleção de um contato para visualizar suas informações.
- Destaque visual para o contato selecionado.
- Exibição de nome completo, endereço, telefone e aniversário.
- Geração de avatares com as iniciais do nome e sobrenome.
- Acesso ao telefone por meio de um link `tel:`.
- Formatação de datas de aniversário em português do Brasil.
- Mensagem orientativa quando nenhum contato está selecionado.
- Layout responsivo para celulares, tablets e computadores.
- Lista de contatos com posicionamento fixo durante a rolagem em telas maiores.

## Tecnologias

| Tecnologia       | Finalidade                                                                 |
| ---------------- | -------------------------------------------------------------------------- |
| Angular          | Estrutura da aplicação, componentes, injeção de dependências e reatividade |
| TypeScript       | Tipagem dos contatos, serviços e contratos entre componentes               |
| Angular Signals  | Gerenciamento reativo da lista e do contato selecionado                    |
| Tailwind CSS     | Estilização, layout responsivo e estados visuais                           |
| Angular DatePipe | Formatação das datas de aniversário conforme o locale configurado          |
| HTML             | Estrutura semântica                                                        |

## Arquitetura

O projeto utiliza componentes standalone, organizados por responsabilidade. O estado dos contatos e do contato selecionado fica centralizado no `ContactsService`, enquanto os componentes recebem dados e emitem eventos conforme suas responsabilidades.

```text
src/
├── app/
│   ├── cause-effect/
│   │   ├── contact-body-content/
│   │   │   ├── contact-details/
│   │   │   │   ├── contact-details.component.ts
│   │   │   │   └── contact-details.component.html
│   │   │   ├── contact-list/
│   │   │   │   ├── contact-list.component.ts
│   │   │   │   └── contact-list.component.html
│   │   │   ├── contact-body-content.component.ts
│   │   │   └── contact-body-content.component.html
│   │   ├── contact-footer/
│   │   │   ├── contact-footer.component.ts
│   │   │   └── contact-footer.component.html
│   │   ├── contact-header/
│   │   │   ├── contact-header.component.ts
│   │   │   └── contact-header.component.html
│   │   ├── contacts/
│   │   │   ├── contact.model.ts
│   │   │   └── contacts.service.ts
│   │   ├── contacts-page.component.ts
│   │   └── contacts-page.component.html
│   ├── shared/
│   │   ├── components/
│   │   │   └── contact-avatar/
│   │   │       ├── contact-avatar.component.ts
│   │   │       └── contact-avatar.component.html
│   │   └── pipes/
│   │       └── initials.pipe.ts
│   ├── app.config.ts
│   ├── app.ts
│   ├── app.html
│   └── app.css
├── index.html
├── main.ts
└── styles.css
```

| Componente ou serviço | Responsabilidade |
| --- | --- |
| `ContactsPageComponent` | Composição da página, acesso ao serviço e tratamento da seleção de contatos |
| `ContactsService` | Armazenamento dos contatos de demonstração e do contato selecionado por meio de Signals |
| `ContactListComponent` | Exibição da lista, indicação do item selecionado e emissão do contato escolhido |
| `ContactDetailsComponent` | Apresentação dos dados do contato selecionado e criação do link telefônico |
| `ContactAvatarComponent` | Exibição das iniciais do contato em um avatar reutilizável |
| `InitialsPipe` | Extração das iniciais a partir do nome completo |
| `ContactBodyContentComponent` | Organização da área principal em layout responsivo e projeção de conteúdo |
| `ContactHeaderComponent` | Exibição do título e da orientação da aplicação |
| `ContactFooterComponent` | Exibição da identificação do exercício |

### Fluxo de dados

```mermaid
flowchart TD
    S[ContactsService] -->|contacts e selectedContact| P[ContactsPageComponent]
    P -->|contacts e selectedContact| L[ContactListComponent]
    L -->|onSelected contact| P
    P -->|selectContact contact| S
    P -->|selectedContact| D[ContactDetailsComponent]
    L --> A[ContactAvatarComponent]
    D --> A
    A --> I[InitialsPipe]
```

O `ContactsService` mantém os contatos e a seleção em Signals e disponibiliza versões somente leitura para a página. A `ContactsPageComponent` fornece os dados à lista por meio de inputs. Quando um contato é selecionado, a lista emite o evento `onSelected`; a página encaminha o contato ao serviço, que atualiza o Signal. O painel de detalhes recebe o novo contato selecionado e atualiza a apresentação.

## Aprendizados

### Angular

| Conceito | Aplicação prática |
| --- | --- |
| `signal()` | Armazenamento reativo da lista de contatos e do contato selecionado |
| `asReadonly()` | Exposição dos Signals do serviço sem permitir alteração direta pelos consumidores |
| `inject()` | Injeção do `ContactsService` na página principal |
| `input.required()` | Definição de dados obrigatórios recebidos pelos componentes de lista, detalhes e avatar |
| `input()` | Configuração opcional do tamanho do avatar, com valor padrão |
| `output()` | Emissão do contato selecionado pelo componente de lista |
| `computed()` | Derivação do link telefônico e das classes visuais do avatar |
| `@if` e `@else` | Exibição condicional dos detalhes ou da mensagem inicial |
| `@for` e `track` | Renderização da lista de contatos acompanhando cada item pelo seu identificador |
| `@let` | Armazenamento do estado de seleção durante a renderização de cada item |
| `DatePipe` | Formatação da data de aniversário |
| `ChangeDetectionStrategy.OnPush` | Configuração de detecção de mudanças nos componentes de apresentação |
| `host` | Aplicação de classes, identificadores e atributos aos elementos hospedeiros |
| `ng-content` | Projeção dos componentes de lista e detalhes no layout principal |
| Seletores por atributo | Utilização de componentes em elementos semânticos como `header`, `main`, `section` e `footer` |

### TypeScript e engenharia de software

- Definição do contrato de dados `Contact` por meio de uma interface.
- Utilização de `Contact | undefined` para representar a ausência de contato selecionado.
- Encapsulamento do estado e das operações de seleção no serviço.
- Separação entre dados, estado, apresentação e interação.
- Uso de `computed()` para derivar valores sem duplicar estado.
- Uso de expressões regulares para sanitizar o telefone antes de montar o link `tel:`.
- Criação de uma pipe reutilizável para extrair as iniciais de um nome.
- Utilização de identificadores estáveis para acompanhar os itens da lista.

### Interface e experiência do usuário

- Padrão mestre-detalhe para relacionar a lista ao painel de informações.
- Layout responsivo com CSS Grid e utilitários do Tailwind CSS.
- Ajuste da largura da coluna de contatos conforme o tamanho da tela.
- Posicionamento sticky da lista em telas maiores.
- Estados de foco visíveis e respeito à preferência por movimento reduzido.
- Uso de elementos semânticos como `header`, `main`, `section`, `footer`, `address`, `time`, `dl`, `dt` e `dd`.
- Formatação de datas com o locale `pt-BR` e fuso horário UTC.

## Desafios e decisões técnicas

### Gerenciamento do contato selecionado

A seleção foi centralizada no `ContactsService`, que mantém o contato atual em um Signal. A página consome os Signals disponibilizados como somente leitura e encaminha a seleção ao serviço.

**Aprendizado:** compreender como um serviço pode centralizar estado compartilhado e manter os componentes de apresentação desacoplados da implementação desse estado.

### Comunicação entre componentes

A lista recebe os contatos e a seleção por meio de inputs e comunica a escolha do usuário por meio de um output. A página atua como intermediária entre a lista, o serviço e o painel de detalhes.

**Aprendizado:** aplicar o fluxo de dados descendente por inputs e a comunicação de eventos ascendente por outputs, mantendo responsabilidades bem definidas.

### Criação de avatares com iniciais

O `ContactAvatarComponent` recebe o nome e o tamanho desejado. A `InitialsPipe` extrai a primeira letra do primeiro e do último nome, enquanto `computed()` determina as classes visuais de acordo com o tamanho do avatar.

**Aprendizado:** combinar componentes reutilizáveis, pipes e valores derivados para evitar repetição de lógica na interface.

### Exibição de telefone e aniversário

O telefone é sanitizado para gerar um endereço `tel:` sem espaços, parênteses ou hífens. A data de aniversário é formatada com o `DatePipe`, utilizando o locale `pt-BR` registrado na configuração da aplicação e o fuso horário UTC.

**Aprendizado:** preparar dados para diferentes contextos de apresentação, preservar a semântica dos elementos HTML e considerar localização e fuso horário.

## Casos de teste previstos

| Cenário | Resultado esperado |
| --- | --- |
| Abertura da aplicação | Lista de contatos e mensagem de nenhum contato selecionado |
| Exibição inicial da lista | Oito contatos de demonstração apresentados |
| Seleção de um contato | Item selecionado destacado e detalhes correspondentes exibidos |
| Troca de contato selecionado | Painel atualizado com os dados do novo contato |
| Avatar de nome com dois ou mais nomes | Iniciais do primeiro e do último nome em letras maiúsculas |
| Avatar de nome com uma palavra | Primeira letra do nome em maiúscula |
| Telefone preenchido | Link `tel:` criado sem espaços, parênteses ou hífens |
| Data de aniversário | Data apresentada no formato localizado em português do Brasil |
| Navegação por teclado | Botões da lista acessíveis e com foco visível |
| Tela pequena | Lista e detalhes organizados em uma coluna |
| Tela média ou grande | Lista e detalhes organizados em duas colunas |

Os cenários acima descrevem resultados esperados a serem verificados; não representam testes automatizados executados.

## Executando localmente

Com o projeto completo e as dependências instaladas:

```bash
npm install
npx ng serve
```

Acesse `http://localhost:4200`.

## Próximas melhorias

- [ ] Adicionar busca e filtragem de contatos.
- [ ] Permitir ordenar a lista por nome.
- [ ] Implementar cadastro, edição e remoção de contatos.
- [ ] Integrar a aplicação a uma API para carregar e atualizar os contatos.
- [ ] Persistir os dados em um serviço remoto ou armazenamento local.
- [ ] Adicionar estados de carregamento, erro e lista vazia.
- [ ] Validar e padronizar os números de telefone.
- [ ] Permitir copiar telefone e endereço para a área de transferência.
- [ ] Adicionar testes unitários para o serviço, componentes e pipe.
- [ ] Implementar testes de integração e end-to-end.
- [ ] Revisar a acessibilidade com testes automatizados e navegação por teclado.
- [ ] Publicar a aplicação.

## Referências
- [Exercício](https://github.com/florinpop17/app-ideas/blob/master/Projects/1-Beginner/Cause-Effect-App.md)
- [Angular](https://angular.dev/)
- [Angular Signals](https://angular.dev/guide/signals)
- [Angular Component Inputs](https://angular.dev/guide/components/inputs)
- [Angular Component Outputs](https://angular.dev/guide/components/outputs)
- [Angular Pipes](https://angular.dev/guide/templates/pipes)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)


Projeto desenvolvido como parte da minha jornada de aprendizagem prática em desenvolvimento de software.
