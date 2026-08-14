document.addEventListener('DOMContentLoaded', () => {
  const carrinho = [];
  const WHATSAPP_NUMERO = '5541999999';

  function atualizarTotalFlutuante() {
    let totalBox = document.getElementById('total-flutuante');

    if (!totalBox) {
      totalBox = document.createElement('div');
      totalBox.id = 'total-flutuante';
      totalBox.style.cssText = `
        position: fixed;
        right: 20px;
        bottom: 20px;
        background: #8b3e26;
        color: #fff;
        padding: 1rem;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 9999;
        font-weight: bold;
      `;
      document.body.appendChild(totalBox);
    }

    const total = carrinho.reduce((soma, item) => soma + item.preco, 0);
    totalBox.innerHTML = `🛒 ${carrinho.length} itens<br>R$ ${total.toFixed(2)}`;
  }

  function pegarDadosItem(item) {
    const nomeEl = item.querySelector('.nome');
    const precoEl = item.querySelector('.preco') || item.querySelector('span');

    const nome = nomeEl
      ? nomeEl.textContent.trim()
      : item.firstChild.textContent.replace(/\s+/g, ' ').trim();

    const textoPreco = precoEl ? precoEl.textContent.trim() : item.textContent.trim();
    const preco = Number(
      textoPreco
        .replace('R$', '')
        .replace('.', '')
        .replace(',', '.')
        .trim()
    );

    if (!nome || Number.isNaN(preco)) {
      return null;
    }

    return { nome, preco };
  }

  const secaoEntradas = document.querySelector('.menu');
  if (secaoEntradas) {
    const filtros = document.createElement('div');
    filtros.className = 'filtros';
    filtros.innerHTML = `
      <button type="button" class="ativo" data-filtro="todos">Todos</button>
      <button type="button" data-filtro="vegetariano">Vegetariano</button>
      <button type="button" data-filtro="carne">Carne</button>
    `;
    secaoEntradas.before(filtros);

    const style = document.createElement('style');
    style.textContent = `
      .filtros {
        display: flex;
        gap: .5rem;
        margin-bottom: 1rem;
        flex-wrap: wrap;
      }

      .filtros button {
        padding: .5rem .8rem;
        border: 1px solid #8b3e26;
        background: #fff;
        color: #8b3e26;
        border-radius: 6px;
        cursor: pointer;
        transition: .2s;
      }

      .filtros button.ativo {
        background: #8b3e26;
        color: #fff;
      }
    `;
    document.head.appendChild(style);

    filtros.querySelectorAll('button').forEach(botao => {
      botao.addEventListener('click', () => {
        const filtro = botao.dataset.filtro;

        filtros.querySelectorAll('button').forEach(btn => {
          btn.classList.toggle('ativo', btn === botao);
        });

        document.querySelectorAll('.menu li').forEach(item => {
          const mostrar = filtro === 'todos' || item.dataset.tipo === filtro;
          item.style.display = mostrar ? 'flex' : 'none';
        });
      });
    });
  }

  document.querySelectorAll('.menu li, .combos li').forEach(item => {
    item.style.cursor = 'pointer';

    item.addEventListener('click', () => {
      const dados = pegarDadosItem(item);
      if (!dados) return;

      carrinho.push(dados);
      alert(`${dados.nome} adicionado ao carrinho! Total de itens: ${carrinho.length}`);
      atualizarTotalFlutuante();
    });
  });

  const btnPedir = document.querySelector('.barra:last-of-type');
  if (btnPedir) {
    btnPedir.style.cursor = 'pointer';

    btnPedir.addEventListener('click', () => {
      if (carrinho.length === 0) {
        alert('Seu carrinho está vazio. Clique nos itens para adicionar!');
        return;
      }

      let mensagem = 'Olá! Gostaria de fazer um pedido do Sabor do Ratatoulle:\n\n';
      let total = 0;

      carrinho.forEach((item, index) => {
        mensagem += `${index + 1}. ${item.nome} - R$ ${item.preco.toFixed(2)}\n`;
        total += item.preco;
      });

      mensagem += `\n*Total: R$ ${total.toFixed(2)}*`;
      mensagem += '\n\nNome: \nEndereço: ';

      const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
      window.open(url, '_blank');
    });
  }
});
