const express =require("express");
const cors =require("cors");
const {MongoClient,ObjectId}=require("mongodb");

const app =express();
app.use(cors());
app.use(express.json());

app.post("/st",(req,res)=>{
	const url="mongodb+srv://saur30805_db_user:eY3dQ3r57U60hCrt@todo.psdi1r3.mongodb.net/?retryWrites=true&w=majority&appName=todo";
	const con=new MongoClient(url);
	const db=con.db("todo_5sep25");
	const coll=db.collection("todo");
	const doc={"task":req.body.task,"done":false,"priority":false};
	coll.insertOne(doc)
	.then(result=>res.send(result))
	.catch(error=>res.send(error));

});

app.get("/gt",(req,res)=>{
	const url="mongodb+srv://saur30805_db_user:eY3dQ3r57U60hCrt@todo.psdi1r3.mongodb.net/?retryWrites=true&w=majority&appName=todo";
	const con=new MongoClient(url);
	const db=con.db("todo_5sep25");
	const coll=db.collection("todo");
	coll.find().toArray()
	.then(result=>res.send(result))
	.catch(error=>res.send(error));
});

app.put("/ut",(req,res)=>{
	const url="mongodb+srv://saur30805_db_user:eY3dQ3r57U60hCrt@todo.psdi1r3.mongodb.net/?retryWrites=true&w=majority&appName=todo";
	const con=new MongoClient(url);
	const db=con.db("todo_5sep25");
	const coll=db.collection("todo");
	const filter ={"_id":new ObjectId(req.body.id)};
	coll.updateOne(filter,{$set:{"done":"D"}})
	.then(result=>res.send(result))
	.catch(error=>res.send(error));

});

app.put("/up",(req,res)=>{
	const url="mongodb+srv://saur30805_db_user:eY3dQ3r57U60hCrt@todo.psdi1r3.mongodb.net/?retryWrites=true&w=majority&appName=todo";
	const con=new MongoClient(url);
	const db=con.db("todo_5sep25");
	const coll=db.collection("todo");
	const filter ={"_id":new ObjectId(req.body.id)};
	coll.updateOne(filter,{$set:{"priority":"Low"}})
	.then(result=>res.send(result))
	.catch(error=>res.send(error));

});

app.delete("/dt",(req,res)=>{
	const url="mongodb+srv://saur30805_db_user:eY3dQ3r57U60hCrt@todo.psdi1r3.mongodb.net/?retryWrites=true&w=majority&appName=todo";
	const con=new MongoClient(url);
	const db=con.db("todo_5sep25");
	const coll=db.collection("todo");
	const filter ={"_id":new ObjectId(req.body.id)};
	coll.deleteOne(filter)
	.then(result=>res.send(result))
	.catch(error=>res.send(error));

});
	
app.listen(9000,()=>{console.log("ready @ 9000");});