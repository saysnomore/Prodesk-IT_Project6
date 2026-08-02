const { randomUUID } = require('crypto');

let waitlist = [];

const VALID_STATUSES = ['waiting', 'called', 'seated', 'cancelled'];

function getAll(filterStatus) {
  if (!filterStatus) {
    return waitlist;
  }
  return waitlist.filter((entry) => entry.status === filterStatus);
}

function getById(id) {
  return waitlist.find((entry) => entry.id === id) || null;
}

function create(data) {
  const now = new Date().toISOString();
  const entry = {
    id: randomUUID(),
    gameName: data.gameName,
    playerName: data.playerName,
    partySize: data.partySize,
    contactPhone: data.contactPhone || null,
    status: data.status && VALID_STATUSES.includes(data.status) ? data.status : 'waiting',
    createdAt: now,
    updatedAt: now
  };
  waitlist.push(entry);
  return entry;
}

function update(id, data) {
  const index = waitlist.findIndex((entry) => entry.id === id);
  if (index === -1) {
    return null;
  }
  const existing = waitlist[index];
  const updated = {
    ...existing,
    gameName: data.gameName !== undefined ? data.gameName : existing.gameName,
    playerName: data.playerName !== undefined ? data.playerName : existing.playerName,
    partySize: data.partySize !== undefined ? data.partySize : existing.partySize,
    contactPhone: data.contactPhone !== undefined ? data.contactPhone : existing.contactPhone,
    status: data.status !== undefined && VALID_STATUSES.includes(data.status) ? data.status : existing.status,
    updatedAt: new Date().toISOString()
  };
  waitlist[index] = updated;
  return updated;
}

function remove(id) {
  const index = waitlist.findIndex((entry) => entry.id === id);
  if (index === -1) {
    return false;
  }
  waitlist.splice(index, 1);
  return true;
}

function resetStore() {
  waitlist = [];
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
  resetStore,
  VALID_STATUSES
};
