const Signature = require('../schema/signature')

async function findOne(query, projection={}, options={}) {
  return await Signature.findOne(query, projection, options)
}
async function find(query, projection={}, options={}) {
  return await Signature.find(query, projection, options)
}
async function insertOne(query, projection={}, options={}) {
  return await Signature.insertOne(query, projection, options)
}
async function findOneAndUpdate(query, projection={}, options={}) {
  return await Signature.findOneAndUpdate(query, projection, options)
}

module.exports = {
  find,
  findOne,
  insertOne,
  findOneAndUpdate,
}