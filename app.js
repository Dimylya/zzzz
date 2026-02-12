const express = require('express');
const engine = require('ejs-mate');
const app = express();

app.engine('ejs', engine);
app.set('view engine', 'ejs');
app.use(express.static('public'));

const posts = [
    {id: 1, title: 'Первый пост', content: 'Длинное описание 1 поста.', img: 'https://avatars.mds.yandex.net/i?id=0266ec4a6969b13a724e2d49f3e98c87_l-4421884-images-thumbs&n=13'},
    {id: 2, title: 'Второй пост', content: 'Длинное описание 2 поста.', img: 'https://avatars.mds.yandex.net/i?id=5448cab72f7774671f1d0d06830958466cfb5f8d-16242408-images-thumbs&n=13'},
    {id: 3, title: 'Третий пост', content: 'Длинное описание 3 поста.', img: 'https://avatars.mds.yandex.net/i?id=125d029c5c89e44021d731d5a8d80073507475bb-4666607-images-thumbs&n=13'},
];

app.get('/',(req, res)=>{
    res.render('index', {posts: posts})
});

app.get ('/view/:id', (req, res)=>{
    const postId = req.params.id;
    const post = posts.find(post=> post.id==postId)
    res.render('view',{post});
})

//форма добавления поста
app.get('/add-post', (req, res)=>{
    res.render('form');
})

app.use(express.urlencoded())
app.post('/add-post', (req, res)=>{
    const {title, content, img} = req.body;
    let lastId = posts[posts.length-1].id;
    posts.push({id: lastId+1, title, content, img});
    res.redirect('/')
})

app.listen(3000, ()=>{
    console.log('Сервер запущен. Порт: 3000')
});