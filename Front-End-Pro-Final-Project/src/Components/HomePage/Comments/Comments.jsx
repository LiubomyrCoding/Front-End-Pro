import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useGetCommentsQuery } from '../../../Store/StoreApi/storeApi.js';
import './Comments.css'

const Comments = () => {
    const { data: comments } = useGetCommentsQuery();

    const card = (
        comments ?  comments.comments.map((comment, index) =>
            <Box key={index} sx={{ minWidth: 275 }}>
                <Card className='card' variant="outlined">
                    <React.Fragment>
                        <CardContent>
                            <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                                Likes: {comment.likes}
                            </Typography>
                            <Typography variant="h5" component="div">
                                {comment.user.fullName}
                            </Typography>
                            <Typography variant="body2">
                                "{comment.body}"
                            </Typography>
                        </CardContent>
                    </React.Fragment>
                </Card>
            </Box>
        ) : null
    )

    return (
        <div className="comments-container">
            <div className="comments-title-container">
                <h1 className='comments-section-title'>OUR HAPPY CUSTOMERS</h1>
                <div className='comments-widgets'>
                    <ArrowBackIcon/>
                    <ArrowForwardIcon/>
                </div>
            </div>
            <Box sx={{ minWidth: 275 }}>
                <Card className='comments-card-container' variant="outlined">{card}</Card>
            </Box>
        </div>
    );
};

export default Comments;