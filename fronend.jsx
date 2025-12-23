useEffect(() => {
  axios.get('/api/articles').then(res => setArticles(res.data));
}, []);
<div className="grid">
  {articles.map(a => (
    <div className="card" key={a.id}>
      <h2>{a.title}</h2>
      <span>{a.type}</span>
      <div dangerouslySetInnerHTML={{ __html: a.content }} />
    </div>
  ))}
</div>
