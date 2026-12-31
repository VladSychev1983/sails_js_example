module.exports = {
  async list(req, res) {
    try {
      const words = await Word.find().sort('id DESC');
      return res.json(words);
    } catch (err) {
      return res.serverError(err);
    }
  },

  async create(req, res) {
    try {
      //const text = (req.body?.text || '').trim();
      const rawText = req.body && typeof req.body.text === 'string' ? req.body.text : '';
      const text = rawText.trim();
      if (!text) {
        return res.badRequest({ error: 'Введите слово' });
      }
      const created = await Word.create({ text }).fetch();
      return res.status(201).json(created);
    } catch (err) {
      return res.serverError(err);
    }
  },

  async remove(req, res) {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id)) {
        return res.badRequest({ error: 'Некорректный id' });
      }
      const deleted = await Word.destroyOne({ id });
      if (!deleted) {
        return res.notFound({ error: 'Слово не найдено' });
      }
      return res.json({ deletedId: deleted.id });
    } catch (err) {
      return res.serverError(err);
    }
  },
};