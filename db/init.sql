-- Cria a tabela de vendas
CREATE TABLE IF NOT EXISTS vendas (
  id SERIAL PRIMARY KEY,
  cliente VARCHAR(100) NOT NULL,
  categoria VARCHAR(50) NOT NULL,
  valor NUMERIC(10,2) NOT NULL,
  data_venda TIMESTAMP NOT NULL DEFAULT NOW(),
  status VARCHAR(20) NOT NULL
);

-- Popula o banco com 20 registros de exemplo
INSERT INTO vendas (cliente, categoria, valor, data_venda, status) VALUES
('João Silva', 'Eletrônicos', 1299.90, '2025-01-10 10:15:00', 'pago'),
('Maria Souza', 'Vestuário', 199.90, '2025-01-11 14:30:00', 'pago'),
('Carlos Lima', 'Eletrônicos', 299.90, '2025-01-12 09:45:00', 'pago'),
('Ana Paula', 'Casa', 89.90, '2025-01-13 16:20:00', 'pago'),
('Pedro Santos', 'Esportes', 349.90, '2025-01-14 11:10:00', 'pago'),
('Lucas Rocha', 'Eletrônicos', 1999.90, '2025-01-15 13:05:00', 'cancelado'),
('Fernanda Alves', 'Vestuário', 149.90, '2025-01-16 19:40:00', 'pago'),
('Bruno Costa', 'Casa', 59.90, '2025-01-17 08:25:00', 'pago'),
('Rafael Pereira', 'Esportes', 499.90, '2025-01-18 17:55:00', 'pago'),
('Juliana Melo', 'Eletrônicos', 899.90, '2025-01-19 12:35:00', 'pago'),
('Paulo Henrique', 'Vestuário', 89.90, '2025-01-20 15:15:00', 'pago'),
('Mariana Dias', 'Casa', 129.90, '2025-01-21 09:05:00', 'pago'),
('Rodrigo Lopes', 'Esportes', 259.90, '2025-01-22 18:45:00', 'cancelado'),
('Camila Nunes', 'Eletrônicos', 1599.90, '2025-01-23 11:50:00', 'pago'),
('Thiago Moreira', 'Vestuário', 219.90, '2025-01-24 16:10:00', 'pago'),
('Patrícia Gomes', 'Casa', 79.90, '2025-01-25 10:30:00', 'pago'),
('Felipe Andrade', 'Esportes', 329.90, '2025-01-26 13:20:00', 'pago'),
('Larissa Farias', 'Eletrônicos', 749.90, '2025-01-27 19:00:00', 'pago'),
('Gustavo Silva', 'Vestuário', 99.90, '2025-01-28 08:50:00', 'pago'),
('Aline Costa', 'Casa', 189.90, '2025-01-29 17:35:00', 'pago');
