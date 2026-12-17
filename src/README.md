# Gabriela Perfumes — fontes dos módulos

Cada arquivo `gp-*.js` é um módulo testado ao vivo na loja (chave `gpx_*` no localStorage da sessão de trabalho).
O arquivo que vai para a loja é **`dist/gabi.js`**: ele junta todos os módulos que estão no ar (inclusive os que só existiam no navegador) e roda na mesma ordem e com as mesmas condições do loader de trabalho.

Arquivos desta pasta:
- gp-vip.js — rodapé: raspadinha do Grupo VIP + rastreio (Melhor Rastreio)
- gp-adbar.js — barra de anúncios do cabeçalho (passando, ícones dourados, cupom)
- gp-favs.js — favoritos: coração nos cards, ícone no cabeçalho, bolinha flutuante, gaveta com cupom
- gp-setas.js — setas do carrossel no meio da foto
- gp-role.js — "Role pra entrar no perfume" + quiz
- gp-mobile-fix.js — ajustes de celular
- gp-menu-plus.js — menu desktop/mobile
- gp-tamanho.js — selo "Mais comprado" no tamanho
- gp-menu-modelos.js — 4 modelos de menu de celular (em escolha, NÃO está no dist)
- NOTAS.md — diário da reforma ao vivo (o que foi aprovado e reprovado)

Instalação (quando aprovado): no campo de código do rodapé do tema, uma linha:
<script src="https://cdn.jsdelivr.net/gh/agenciaraliss/gabi-perfumes@COMMIT/dist/gabi.js" defer></script>
