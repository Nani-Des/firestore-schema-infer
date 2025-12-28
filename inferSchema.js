const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json'); // Update path if needed

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function inferSchema(collectionPath = '') {
  const collections = await db.listCollections();
  const schema = {};

  for (const coll of collections) {
    const snapshot = await coll.limit(50).get(); // Sample up to 50 docs for better coverage
    const fields = {};

    snapshot.docs.forEach(doc => {
      const data = doc.data();
      Object.entries(data).forEach(([key, value]) => {
        if (!fields[key]) {
          fields[key] = new Set();
        }
        fields[key].add(typeof value);
        if (value instanceof admin.firestore.Timestamp) fields[key].add('timestamp');
        if (Array.isArray(value)) fields[key].add('array');
        if (value && typeof value === 'object' && !(value instanceof admin.firestore.Timestamp)) fields[key].add('map/object');
      });
    });

    schema[coll.id] = {
      fields: Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, Array.from(v)])),
      // Add subcollections recursively if needed
    };
  }

  console.log(JSON.stringify(schema, null, 2));
  process.exit();
}

inferSchema().catch(console.error);