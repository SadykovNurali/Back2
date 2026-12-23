// Small in-memory storage shared by all models (data resets on restart)
function createModel(initialItems) {
  const items = [...initialItems];
  let nextId = items.length + 1;

  return {
    findAll: () => items,
    findById: (id) => items.find((item) => item.id === id),
    create(data) {
      const item = { id: nextId++, ...data };
      items.push(item);
      return item;
    },
    update(id, data) {
      const index = items.findIndex((item) => item.id === id);
      if (index === -1) return null;
      items[index] = { id, ...data };
      return items[index];
    },
    remove(id) {
      const index = items.findIndex((item) => item.id === id);
      if (index === -1) return false;
      items.splice(index, 1);
      return true;
    },
  };
}

module.exports = createModel;
