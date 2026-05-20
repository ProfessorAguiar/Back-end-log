import sqlite3 from 'sqlite3'
import { open } from 'sqlite'

function CadProduto(app) {

    // =========================
    // GET - LISTAR PRODUTOS
    // =========================
    app.get('/produtos', async (req, res) => {

        const db = await open({
            filename: './infra/Banco.db',
            driver: sqlite3.Database
        })

        const result = await db.all('SELECT * FROM Produto')

        await db.close()

        res.send(result)
    })

    // =========================
    // GET - BUSCAR SKU
    // =========================
    app.get('/produtos/:SKU', async (req, res) => {

        const db = await open({
            filename: './infra/Banco.db',
            driver: sqlite3.Database
        })

        const produto = await db.get(
            'SELECT * FROM Produto WHERE SKU = ?',
            req.params.SKU
        )

        await db.close()

        if (produto) {
            return res.status(200).send(produto)
        }

        return res.status(404).send('SKU não encontrado')
    })

    // =========================
    // POST - CADASTRAR
    // =========================
    app.post('/produtos', async (req, res) => {

        const db = await open({
            filename: './infra/Banco.db',
            driver: sqlite3.Database
        })

        try {

            await db.run(
                `INSERT INTO Produto(SKU, pNome, pVolume, pDescricao, Data)
                 VALUES (?, ?, ?, ?, ?)`,
                [
                    req.body.SKU,
                    req.body.pNome,
                    req.body.pVolume,
                    req.body.pDescricao,
                    req.body.Data
                ]
            )

            res.status(201).send({
                message: 'Produto cadastrado com sucesso'
            })

        } catch (error) {

            res.status(500).send({
                error: error.message
            })

        }

        await db.close()
    })

    // =========================
    // DELETE - REMOVER
    // =========================
    app.delete('/produtos/:SKU', async (req, res) => {

        const db = await open({
            filename: './infra/Banco.db',
            driver: sqlite3.Database
        })

        const produto = await db.get(
            'SELECT * FROM Produto WHERE SKU = ?',
            req.params.SKU
        )

        if (!produto) {

            await db.close()

            return res.status(404).send({
                message: 'Produto não encontrado'
            })
        }

        await db.run(
            'DELETE FROM Produto WHERE SKU = ?',
            req.params.SKU
        )

        await db.close()

        res.send({
            message: `Produto ${req.params.SKU} removido`
        })
    })
}

export default CadProduto