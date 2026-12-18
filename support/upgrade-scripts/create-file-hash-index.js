/* global db */
// Select the field used by the deployed MongoBackend. Older builds use md5.
const field = process.env.DARKROOM_HASH_FIELD
if (field !== 'md5' && field !== 'metadata.md5') {
  throw new Error('Set DARKROOM_HASH_FIELD to md5 or metadata.md5')
}

if (!db.getCollectionNames().includes('fs.files')) {
  throw new Error('Select a Darkroom database with an fs.files collection')
}

db.getCollection('fs.files').createIndex({ [field]: 1 })
