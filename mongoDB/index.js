const express = require('express')
const port = 3000
const bodyParser = require('body-parser')
var cors = require('cors')
const app = express();
app.use(bodyParser.json())
app.use(bodyParser.urlencoded())
app.use(cors());
const { ObjectId } = require('mongodb');
const password = "LwBJhhWJLevz2ZlL"
const userName = "hridoynew"
const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://hridoynew:LwBJhhWJLevz2ZlL@newcluster.blyinzn.mongodb.net/?retryWrites=true&w=majority&appName=newCluster";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});




async function run() {
    try {
        await client.connect();
        console.log("successfully connected to MongoDB!");
        const db = client.db("organicProduct");
        const coll = db.collection("items");

        //get herer
        app.get('/products', async (req, res) => {
            // res.send('all products here')
            const cursor = await coll.find({}).toArray();
            res.send(cursor)
        });
        //delete here
        app.delete('/delete/:id', (req, res) => {
            const id = req.params.id
            coll.deleteOne({ _id: new ObjectId(id) })
                .then(result => {
                    res.send(result.deletedCount > 0);

                })
        });
        //post here
        app.post('/addProduct', async (req, res) => {
            const product = req.body
            await coll.insertMany([product])
            res.redirect('/')
        });

        // load whoice product is update ..
        app.get('/product/:id', async (req, res) => {
            const collectionItem = await coll.find({ _id: new ObjectId(req.params.id) }).toArray();
            res.send(collectionItem)
            
        });

        //update product here .. 
        app.patch('/update/:id', async (req, res) => {
            const filter = { _id: new ObjectId(req.params.id) };
            const updateDoc = {
                $set: {
                    price: req.body.price,
                    productName: req.body.productName,
                    quantity: req.body.quantity
                },
            };
            await coll.updateOne(filter, updateDoc)
            .then(result => {
                res.send(result.modifiedCount > 0);
            })
        })
        
    } finally {

    }
}
run().catch(console.dir);

app.get('/', (req, res) => {
    res.sendFile(__dirname + "/index.html")
})

app.listen(port, () => console.log(`code runnig in port:${port}`))