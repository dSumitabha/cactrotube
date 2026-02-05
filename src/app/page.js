import { youtube } from '@/lib/youtube';

export default async function Page() {
  const videoId = process.env.VIDEO_ID;
  
  // 1. Fetch Video Details
  const res = await youtube.videos.list({
    id: [videoId],
    part: 'snippet,statistics',
  });
  const video = res.data.items[0];

  // 2. Fetch Comments (Requirement: Reply to any comment)
  const commentRes = await youtube.commentThreads.list({
    videoId: videoId,
    part: 'snippet,replies',
  });
  const comments = commentRes.data.items || [];

  return (
    <main style={{ padding: '2rem' }}>
      <h1>{video.snippet.title}</h1>
      <p>{video.snippet.description}</p>
      <hr />
      
      {/* Requirement: Update Title Form */}
      <section>
        <h3>Update Video Settings</h3>
        <form action="/api/update-video" method="POST">
          <input name="title" placeholder="New Title" />
          <button type="submit">Update Title</button>
        </form>
      </section>

      {/* Requirement: View/Reply Comments */}
      <section>
        <h3>Comments</h3>
        {comments.map(c => (
          <div key={c.id} style={{ border: '1px solid #ccc', margin: '10px' }}>
            <p>{c.snippet.topLevelComment.snippet.textDisplay}</p>
            {/* Action buttons would call your API routes for reply/delete */}
          </div>
        ))}
      </section>
    </main>
  );
}