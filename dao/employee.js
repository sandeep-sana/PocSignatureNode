const Employee = require('../schema/employee')

async function findOne(query, projection={}, options={}) {
  return await Employee.findOne(query, projection, options)
}
async function find(query, projection={}, options={}) {
  return await Employee.find(query, projection, options)
}
async function insertOne(query, projection={}, options={}) {
  return await Employee.insertOne(query, projection, options)
}
async function findOneAndUpdate(query, projection={}, options={}) {
  return await Employee.findOneAndUpdate(query, projection, options)
}
async function aggregate(query) {
  return await Employee.aggregate(query)
}
async function countDocuments(query) {
  return await Employee.countDocuments(query)
}

module.exports = {
  find,
  findOne,
  aggregate,
  insertOne,
  countDocuments,
  findOneAndUpdate,
}