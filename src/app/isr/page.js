async function getPosts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    next: { revalidate: 60 }
  });
  return res.json();
}

export default async function ISRPage() {
  const posts = await getPosts();
  
  return (
    <div>
      <h1>🔄 ISR - Incremental Static Regeneration</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
      </p>
      
      {posts.slice(0, 10).map(post => (
        <div key={post.id} style={cardStyle}>
          <h3>{post.title}</h3>
          <p>{post.body.substring(0, 100)}...</p>
        </div>
      ))}
    </div>
  );
}

const cardStyle = {
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '1rem',
  marginBottom: '1rem'
};