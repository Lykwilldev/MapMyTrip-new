import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import api from "../api";


function LikesComments({ trip}) {



    //Likes
    const [liked, setLiked] = useState(trip.is_liked);
    const [totalLikes, setTotalLikes] = useState(trip.total_likes);

    //Comments
    const [newComment, setNewComment] = useState('');
    const [showComments, setshowComments] = useState(false);
    const [comments, setComments] = useState(trip.comments || []);
    const navigate = useNavigate();

    const toggleLike = async () => {
        try {
            const res = await api.post(`api/trips/${trip.id}/toggle-like/`);
            setLiked(res.data.status === 'liked');
            setTotalLikes(res.data.total_likes);
        } catch (err) {
            console.log("I hear an alert")
            alert("Error toggling like");
            console.error(err);
        }

    }

    const submitComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) {
            console.log("Empty comment alert")
            alert("Comment cannot be empty");
            return;
        }
        try {
            const res = await api.post(`api/trips/${trip.id}/comments/`, { content: newComment });
            setComments([...comments, res.data]);
            setNewComment('');
            

        } catch (err) { console.log("alert3"); alert("Error submitting comment"); console.error(err); }
        
    }
    return (


        <div className="container like-comment-section">

            <div className="row likes-comments-row" style={{ display: 'flex', alignItems: 'center' }} >
                <div className="col-md-5 likes-section">
                    <img src={liked ? ("/images/liked.jpg") : ("/images/not-liked.jpg")} alt={liked ? ("Liked") : ("Not Liked")} className="heart-icon" onClick={toggleLike} style={{ width: '24px', height: '24px', cursor: 'pointer' }} />{' ' + totalLikes}

                </div>
                <div className="col-md-5 comments-section" >
                    <img src="/images/comment.png" alt="comments" className="comment-icon" onClick={() => setshowComments(!showComments)} style={{ width: '24px', height: '24px', cursor: 'pointer', marginLeft: '10px' }}></img>{showComments ? 'Hide' : `(${comments.length})`}
                    {showComments && (
                        <div className="comments-dropdown" >


                            {comments.map((comment) => (
                                <div key={comment.id} className="comment" style={{ border: '1px solid #000000', borderRadius: '5px', padding: '5px', marginBottom: '5px' }}>
                                    <p className="comment-author">
                                        <strong>{comment.author_username} </strong>
                                        {trip.author.username === comment.author_username && (
                                            <span className="author-badge"> (Author)</span>
                                        )}:
                                    </p>
                                    <p className="comment-content" >{comment.content}</p>
                                    <p className="comment-created-at">
                                        {new Date(comment.created_at).toLocaleDateString("en-UK")}
                                    </p>
                                </div>
                            ))}


                            <div className="comment-input-wrapper">
                                <input
                                    type="text"
                                    className="comment-input"
                                    placeholder="Add a comment..."
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                />
                                <button className="submit-comment" type="submit" onClick={submitComment}>
                                    Post
                                </button>
                            </div>

                        </div>
                    )}



                </div>
            </div>
            
        </div>


    )
} export default LikesComments;