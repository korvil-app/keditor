-- K-EDITOR em SQL — memória e registros do foco: imagem, vídeo e edição
CREATE TABLE IF NOT EXISTS registros (
  id INTEGER PRIMARY KEY,
  ia TEXT DEFAULT 'K-EDITOR',
  descricao TEXT,
  criado_em TEXT DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO registros (descricao) VALUES ('primeiro registro do K-EDITOR');
SELECT * FROM registros WHERE ia = 'K-EDITOR';
