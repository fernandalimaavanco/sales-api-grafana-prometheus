const express = require('express')
const db = require('./db')

const router = express.Router()

router.get('/vendas', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM vendas ORDER BY id', [])
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: 'Erro ao listar vendas' })
  }
})

router.get('/vendas/:id', async (req, res) => {
  const { id } = req.params
  try {
    const result = await db.query('SELECT * FROM vendas WHERE id = $1', [id])
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Venda nao encontrada' })
    }
    res.json(result.rows[0])
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar venda' })
  }
})

router.post('/vendas', async (req, res) => {
  const { cliente, categoria, valor, data_venda, status } = req.body

  if (!cliente || !categoria || !valor || !status) {
    return res.status(400).json({ error: 'Campos obrigatorios: cliente, categoria, valor, status' })
  }

  try {
    const result = await db.query(
      'INSERT INTO vendas (cliente, categoria, valor, data_venda, status) VALUES ($1, $2, $3, COALESCE($4, NOW()), $5) RETURNING *',
      [cliente, categoria, valor, data_venda || null, status]
    )

    res.status(201).json(result.rows[0])
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar venda' })
  }
})

router.put('/vendas/:id', async (req, res) => {
  const { id } = req.params
  const { cliente, categoria, valor, data_venda, status } = req.body

  try {
    const result = await db.query(
      'UPDATE vendas SET cliente = $1, categoria = $2, valor = $3, data_venda = $4, status = $5 WHERE id = $6 RETURNING *',
      [cliente, categoria, valor, data_venda, status, id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Venda nao encontrada' })
    }

    res.json(result.rows[0])
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar venda' })
  }
})

router.delete('/vendas/:id', async (req, res) => {
  const { id } = req.params

  try {
    const result = await db.query('DELETE FROM vendas WHERE id = $1 RETURNING *', [id])

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Venda nao encontrada' })
    }

    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar venda' })
  }
})

module.exports = router
