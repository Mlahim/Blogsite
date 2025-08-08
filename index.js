const express=require('express');
const mongoose=require('mongoose');
const path=require('path');
const Post=require('./models/posts');
const app=express();
const PORT=3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));




// Route: Home
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Route: Create post
app.get('/create', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/create.html'));
});

// Route: Edit post (e.g., /edit/64eeabc123...)
app.get('/edit/:id', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/edit.html'));
});

// Route: View single post
app.get('/post/:id', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/post.html'));
});



mongoose.connect('mongodb://localhost:27017/bloghim', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));





app.get('/api/posts',async(req,res)=>
{
    try {
        const allPosts= await Post.find().sort({createdAt:-1});
    res.status(200).json(allPosts);

    } catch (error) {
        res.status(500).json({message:"Nothing Found",error:error.message});
    }
    
});
app.get('/api/posts/:id',async(req,res)=>{
    try {
         const postId= req.params.id;
    const post=await Post.findById(postId);
    res.status(200).json(post);
        
    } catch (error) {
         res.status(500).json({message:"Nothing Found",error:error.message});
    }
   
})

app.post('/api/posts',async(req,res)=>{
    try {
        const {title,content}= req.body;
        if(!title||!content){
           return res.status(400).json({ message: "Title and content are required." });
        }
        const newPost=  new Post({
            title,
            content
        });
        await newPost.save();
          res.status(201).json({ message: "Post created successfully", post: newPost });

    } catch (error) {
           res.status(500).json({ message: "Failed to create post", error: error.message });
    }
});
app.delete('/api/posts/delete/:id',async(req,res)=>{
    try {
        const postId= req.params.id;
        const deletedPost= await Post.findByIdAndDelete(postId);
        res.status(200).json({message:"Post deleted successfully"});
           if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }
    } catch (error) {
         res.status(500).json({ message: "Failed to delete post", error: error.message });
    }
})
app.put('/api/posts/update/:id',async(req,res)=>{
    try {
        const postId= req.params.id;
        const {title,content}= req.body;
      const updatedPost=  await Post.findByIdAndUpdate(postId,{title,content},{new:true});
         if (!updatedPost) {
      return res.status(404).json({ message: "Post not found" });
    }
      res.status(200).json({message:"Post updated successfully"});
    } catch (error) {
         res.status(500).json({ message: "Failed to delete post", error: error.message });
    }
});

app.listen(PORT,()=>{
console.log('port is listening on http://localhost:3000');
})