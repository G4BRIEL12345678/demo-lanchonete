# Modelo Comercial — Site e Cardápio Digital para Lanchonetes

Projeto comercial profissional desenvolvido em **React, Vite, TypeScript, Tailwind CSS e Firebase**, pronto para ser usado como portfólio de vendas e replicado para clientes reais (hamburguerias, lanchonetes e pizzarias).

## Funcionalidades
- Identidade visual gastronômica de alto impacto (Preto, Vermelho e Amarelo) com design responsivo (Mobile First).
- Espaços editáveis claramente sinalizados (`SUA LOGO AQUI`, `NOME DA SUA LANCHONETE AQUI`, `SEU NOME AQUI`, `SEU PREÇO AQUI`).
- Cardápio organizado por categorias (`Hambúrgueres`, `Combos`, `Porções`, `Bebidas`, `Sobremesas`) com busca instantânea.
- Carrinho de compras completo com cálculo de subtotal, total e envio do pedido formatado direto para o **WhatsApp**.
- Integração pronta com **Firebase Authentication** e **Cloud Firestore**.
- Painel Administrativo completo para cadastrar, editar, ativar/desativar e excluir produtos, gerenciar categorias e configurar WhatsApp, endereço e horários.
- **Modo Híbrido:** Funciona imediatamente sem configurar `.env` (usando `localStorage` para demonstração) e ativa o Firebase automaticamente assim que as variáveis de ambiente forem preenchidas.

---

## Como Personalizar o WhatsApp e Dados Iniciais
1. Para uso rápido sem Firebase, edite o arquivo `src/data/demoData.ts` (campo `whatsappNumber` em `INITIAL_STORE_SETTINGS`) ou altere direto pelo **Painel Administrativo** no site.
2. Para clientes em produção com Firebase, configure as variáveis de ambiente e gerencie tudo pelo **Painel Administrativo**.

---

## Como Executar Localmente
```bash
npm install
npm run dev