# Como as páginas internas são geradas

O topo (cabeçalho) e o rodapé de todas as páginas vêm do `index.html`.
O miolo de cada página interna fica em `_fonte/paginas/`.

Depois de mudar o cabeçalho, o rodapé ou uma página em `_fonte/paginas/`, rode na pasta `site`:

    python _fonte/gerar.py . _fonte/paginas

A pasta `_fonte` não aparece no site publicado (o GitHub Pages ignora pastas que começam com `_`).
