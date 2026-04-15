let posts = [];
let nextId = 1;

const initialPosts = [
  { id: 1, title: 'First Post', content: 'This is my first post', author: 'John Doe', createdAt: new Date().toISOString() },
  { id: 2, title: 'Second Post', content: 'Learning Next.js is fun!', author: 'Jane Doe', createdAt: new Date().toISOString() }
];

posts = [...initialPosts];
nextId = 3;

export const postStore = {
  getAll: () => [...posts],
  getById: (id) => posts.find(p => p.id === parseInt(id)),
  create: (title, content, author) => {
    const newPost = {
      id: nextId++,
      title,
      content,
      author,
      createdAt: new Date().toISOString()
    };
    posts.push(newPost);
    return newPost;
  },
  update: (id, title, content) => {
    const index = posts.findIndex(p => p.id === parseInt(id));
    if (index !== -1) {
      posts[index] = { ...posts[index], title, content };
      return posts[index];
    }
    return null;
  },
  delete: (id) => {
    posts = posts.filter(p => p.id !== parseInt(id));
    return true;
  }
};