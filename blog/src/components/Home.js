import React, { useState } from "react";
import { Card, CardActions, CardContent, CardMedia, Button, Typography, Container } from "@mui/material";
import myImage from './images/download.jpg'

function App() {
  const [showFullPost, setShowFullPost] = useState(false);

  const post = {
    title: "The Beauty of Nature",
    description: "A quick look into the wonders of nature...",
    content: `Full blog content about nature. Here you can write paragraphs with more details.
              Nature offers us beauty, peace, and inspiration. The mountains, rivers, and forests
              are reminders of the planet's incredible biodiversity and importance of preserving it.`,
    image: myImage
  };

  return (
    <Container sx={{ padding: 3 }}>
      {!showFullPost ? (
        <Card>
          <CardMedia sx={{ height: 200 }} image={post.image} title={post.title} />
          <CardContent>
            <Typography gutterBottom variant="h4">{post.title}</Typography>
            <Typography variant="body2" color="text.secondary">{post.description}</Typography>
          </CardContent>
          <CardActions>
            <Button variant="contained" color="secondary" onClick={() => setShowFullPost(true)}>
              Read More
            </Button>
          </CardActions>
        </Card>
      ) : (
        <div>
          <Typography variant="h3" gutterBottom>{post.title}</Typography>
          <img src={post.image} alt={post.title} style={{ width: "100%", borderRadius: 8 }} />
          <Typography variant="body1" sx={{ marginTop: 2 }}>{post.content}</Typography>
          <Button variant="contained" sx={{ marginTop: 3 }} onClick={() => setShowFullPost(false)}>
            Back
          </Button>
        </div>
      )}
    </Container>
  );
}

export default App;
