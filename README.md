# iamSERPENTE

Primeira versão da interface pública do iamSERPENTE.

## Requisitos
- Node.js 20.9 ou superior
- npm

## Executar localmente
```bash
npm install
npm run dev
```
Abra http://localhost:3000.

## Publicar
1. Crie um repositório GitHub chamado `iamserpente`.
2. Envie todos os arquivos deste projeto para a raiz do repositório.
3. Na Vercel, escolha Add New → Project e importe `iamserpente`.
4. Use as configurações padrão do Next.js e clique em Deploy.

## Estado desta versão
Esta é a primeira interface navegável. O formulário ainda não gera cálculos reais. Antes de ativar os resultados, será necessário integrar:
- geocodificação do local de nascimento;
- conversão histórica de fuso horário;
- efemérides astronômicas com licença adequada;
- algoritmos documentados para casas e aspectos;
- métodos selecionáveis para arcanos e numerologia.
